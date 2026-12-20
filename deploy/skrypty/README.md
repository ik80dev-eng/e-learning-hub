# Skrypty serwera (malinka)

Wszystkie uruchamiasz z dowolnego katalogu, np. `~/e-learning-hub/deploy/skrypty/aktualizuj.sh`.
Raz po sklonowaniu: `chmod +x ~/e-learning-hub/deploy/skrypty/*.sh` (w repo mają już prawo wykonania).

| Skrypt | Co robi |
|---|---|
| `aktualizuj.sh` | **Aktualizacja jednym poleceniem:** `git pull` → gotowy obraz z GitHuba → kopia bazy → start → sprawdzenie, że serwer odpowiada (i jaka wersja) → sprzątanie starych obrazów |
| `aktualizuj.sh --buduj` | To samo, ale obraz budowany na miejscu z kodu (na Raspberry Pi 2 bardzo długo — zwykle niepotrzebne) |
| `kopia-bazy.sh` | Sama kopia bazy (aplikacja zatrzymana na kilka sekund) |
| `przywroc-baze.sh <plik>` | Przywrócenie bazy z kopii (przedtem jeszcze kopia obecnej) |
| `logi.sh [N]` | Logi aplikacji na bieżąco albo ostatnie N linii |
| `obraz-do-pliku.sh` | Obraz serwera do pliku `nauka-server-<wersja>.tar.gz` (np. do przeniesienia bez internetu) |
| `wczytaj-obraz.sh <plik>` | Wczytanie obrazu z takiego pliku i uruchomienie |

Kopie bazy trafiają do `~/nauka-kopie` (zmienna `KOPIE`), zostaje 10 najnowszych (`ILE_KOPII`).
Port aplikacji na hoście: `PORT` (domyślnie 8090, jak w nginx na malince).

**Gotowy obraz to nie plik.** `docker compose pull` pobiera go z rejestru GitHuba (`ghcr.io/trustcode-dev/nauka-server`)
warstwami, wprost do Dockera. Plikiem staje się dopiero po `docker save` — archiwum `.tar`
(u nas spakowane: `.tar.gz`, skrypt `obraz-do-pliku.sh`).
