#!/usr/bin/env bash
# Logi aplikacji na bieżąco (Ctrl+C kończy):  ./logi.sh   albo ostatnie N linii bez śledzenia:  ./logi.sh 200
source "$(dirname "$0")/wspolne.sh"
if [ -n "${1:-}" ]; then dc logs --tail "$1" app; else dc logs -f --tail 100 app; fi
