#!/usr/bin/env bash
# Aktualizacja serwera na malince jednym poleceniem.
#
#   ./aktualizuj.sh            gotowy obraz z GitHuba (szybko — zalecane)
#   ./aktualizuj.sh --buduj    budowanie obrazu na miejscu z kodu (na Raspberry Pi 2 bardzo długo)
#
# Kolejno: git pull → kopia bazy → nowy obraz → start → sprawdzenie, że serwer odpowiada → sprzątanie starych obrazów.
source "$(dirname "$0")/wspolne.sh"

BUDUJ=0
case "${1:-}" in
  --buduj|-b) BUDUJ=1 ;;
  ""|--pobierz|-p) ;;
  -h|--help) sed -n '2,8p' "$0"; exit 0 ;;
  *) blad "Nieznana opcja: $1 (dostępne: --buduj, --pobierz)" ;;
esac

krok "Kod z GitHuba (git pull)"
git -C "$REPO" pull --ff-only || blad "git pull się nie udał — masz lokalne zmiany? (git -C $REPO status)"

if [ "$BUDUJ" = 0 ]; then
  krok "Pobieram gotowy obraz (docker compose pull)"
  dc pull app
fi

krok "Zatrzymuję aplikację i robię kopię bazy"
dc stop app || true
kopia_bazy

if [ "$BUDUJ" = 1 ]; then
  krok "Buduję obraz z kodu (to potrwa — Maven i Java na Raspberry Pi)"
  dc build app
fi

krok "Uruchamiam nową wersję"
dc up -d --no-build app

czekaj_na_serwer

krok "Sprzątam stare obrazy"
docker image prune -f >/dev/null && ok "Gotowe"
