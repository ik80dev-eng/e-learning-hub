#!/usr/bin/env bash
# Obraz serwera do pliku .tar.gz (np. żeby przenieść go na malinkę bez internetu albo zachować starą wersję):
#   ./obraz-do-pliku.sh                 → nauka-server-<wersja>.tar.gz w bieżącym katalogu
# Wczytanie na innym komputerze:  ./wczytaj-obraz.sh nauka-server-….tar.gz
source "$(dirname "$0")/wspolne.sh"
OBRAZ="ghcr.io/trustcode-dev/nauka-server:latest"
docker image inspect "$OBRAZ" >/dev/null 2>&1 || blad "Brak obrazu $OBRAZ — najpierw ./aktualizuj.sh"
WERSJA="$(curl -fs "http://127.0.0.1:$PORT/api/version" | sed -n 's/.*"version" *: *"\([^"]*\)".*/\1/p' | head -1)"
PLIK="nauka-server-${WERSJA:-$(date +%F)}.tar.gz"
krok "Zapisuję $OBRAZ do $PLIK"
docker save "$OBRAZ" | gzip > "$PLIK"
ok "$(du -h "$PLIK" | cut -f1)  $PLIK"
