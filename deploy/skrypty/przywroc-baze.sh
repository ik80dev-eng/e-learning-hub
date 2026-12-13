#!/usr/bin/env bash
# Przywrócenie bazy z kopii:  ./przywroc-baze.sh ~/nauka-kopie/nauka-2026-12-13-101500.db
# Przed nadpisaniem robi jeszcze kopię obecnej bazy.
source "$(dirname "$0")/wspolne.sh"
PLIK="${1:-}"
[ -n "$PLIK" ] && [ -f "$PLIK" ] || { echo "Kopie w $KOPIE:"; ls -1t "$KOPIE"/nauka-*.db 2>/dev/null | head; blad "Podaj plik kopii, np. ./przywroc-baze.sh $KOPIE/nauka-….db"; }
read -r -p "Nadpisać bazę serwera plikiem $(basename "$PLIK")? [t/N] " odp
[ "$odp" = "t" ] || [ "$odp" = "T" ] || blad "Przerwane"
dc stop app
kopia_bazy
docker run --rm -v "$(wolumen)":/data -v "$(cd "$(dirname "$PLIK")" && pwd)":/in:ro alpine sh -c "cp '/in/$(basename "$PLIK")' /data/nauka.db && rm -f /data/nauka.db-wal /data/nauka.db-shm"
ok "Baza przywrócona"
dc start app
czekaj_na_serwer
