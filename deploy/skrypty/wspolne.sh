# Wspólne ustawienia skryptów (dołączane przez `source`). Nie uruchamiaj bezpośrednio.
set -euo pipefail

SKRYPTY="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO="$(cd "$SKRYPTY/../.." && pwd)"
DOCKER_DIR="$REPO/deploy/docker"
# Kopie bazy: domyślnie ~/nauka-kopie, można zmienić zmienną KOPIE
KOPIE="${KOPIE:-$HOME/nauka-kopie}"
# Port aplikacji na hoście (nginx → 127.0.0.1:8090 na malince); zmienna PORT
PORT="${PORT:-8090}"
ILE_KOPII="${ILE_KOPII:-10}"

# docker compose (v2) albo docker-compose (v1) — na starszym Raspberry Pi OS bywa tylko v1
if docker compose version >/dev/null 2>&1; then DC=(docker compose); else DC=(docker-compose); fi
dc() { (cd "$DOCKER_DIR" && "${DC[@]}" "$@"); }

krok() { printf '\n\033[1;34m▶ %s\033[0m\n' "$*"; }
ok()   { printf '\033[1;32m✔ %s\033[0m\n' "$*"; }
blad() { printf '\033[1;31m✘ %s\033[0m\n' "$*" >&2; exit 1; }

# Wolumen z bazą: projekt compose (zwykle nazwa katalogu „docker”) + „_data”
wolumen() {
  local p
  p="$(dc config 2>/dev/null | sed -n 's/^name: *//p' | head -1)"
  echo "${p:-docker}_data"
}

# Kopia bazy z wolumenu (aplikacja musi być zatrzymana — inaczej kopia może być niespójna)
kopia_bazy() {
  mkdir -p "$KOPIE"
  local plik="nauka-$(date +%F-%H%M%S).db"
  docker run --rm -v "$(wolumen)":/data:ro -v "$KOPIE":/out alpine sh -c "test -f /data/nauka.db && cp /data/nauka.db /out/$plik" \
    || blad "Nie udało się skopiować bazy (czy wolumen $(wolumen) istnieje?)"
  ok "Kopia bazy: $KOPIE/$plik"
  # zostaw tylko najnowsze kopie
  ls -1t "$KOPIE"/nauka-*.db 2>/dev/null | tail -n +"$((ILE_KOPII + 1))" | xargs -r rm -f
}

# Czekanie, aż serwer odpowie (Java na Pi 2 startuje 1–2 minuty)
czekaj_na_serwer() {
  krok "Czekam, aż serwer wystartuje (do 5 minut)…"
  for _ in $(seq 1 60); do
    if curl -fs "http://127.0.0.1:$PORT/api/health" >/dev/null 2>&1; then
      local v
      v="$(curl -fs "http://127.0.0.1:$PORT/api/version" | sed -n 's/.*"version" *: *"\([^"]*\)".*/\1/p' | head -1)"
      ok "Serwer działa — wersja ${v:-?}"
      return 0
    fi
    sleep 5
  done
  dc logs --tail 50 app || true
  blad "Serwer nie odpowiada po 5 minutach — logi powyżej (albo ./logi.sh)"
}
