#!/usr/bin/env bash
# Kopia bazy (aplikacja zatrzymana na kilka sekund). Kopie w ~/nauka-kopie, zostaje 10 najnowszych.
source "$(dirname "$0")/wspolne.sh"
krok "Zatrzymuję aplikację na czas kopii"
dc stop app
kopia_bazy
dc start app
czekaj_na_serwer
