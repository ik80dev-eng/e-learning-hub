#!/usr/bin/env bash
# Wczytanie obrazu z pliku (z obraz-do-pliku.sh) i uruchomienie:  ./wczytaj-obraz.sh nauka-server-1.38.0.tar.gz
source "$(dirname "$0")/wspolne.sh"
PLIK="${1:-}"
[ -f "$PLIK" ] || blad "Podaj plik .tar.gz z obrazem"
krok "Wczytuję obraz z $PLIK"
gunzip -c "$PLIK" | docker load
dc stop app || true
kopia_bazy
dc up -d --no-build app
czekaj_na_serwer
