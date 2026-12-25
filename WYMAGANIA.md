# Wymagania: Aplikacje do nauki dla Sebastiana

Wersja: **0.36** (2026-12-20) · implementacja E1: `apps/angielski/`, `apps/podzielnosc/` · Statusy: `propozycja` / `zatwierdzone` / `w toku` / `zrobione` / `wyłączone` · Priorytety: MUSI / POWINNA / MOŻE · Etapy: E1 (pierwsza wersja), E2, E3

## Zasady prowadzenia rejestru

1. Każde wymaganie ma stały identyfikator `R-nn`. Numer nadany raz nie jest nigdy używany ponownie.
2. Nowe wymaganie dostaje kolejny wolny numer.
3. Wymagań się nie usuwa. Rezygnacja = status `wyłączone` z powodem w historii.
4. Zmiana treści = edycja na miejscu + wpis w historii wymagania (data, co zmieniono). Pełna historia jest też w commitach Gita.
5. Aplikację buduje się z wymagań o statusie `zatwierdzone` dla danego etapu.

## Podsumowanie

| ID | Obszar | Wymaganie | Priorytet | Etap | Status |
|---|---|---|---|---|---|
| [R-01](#r-01) | Materiał | Import zestawu przez wklejenie tekstu | MUSI | E1 | zrobione |
| [R-02](#r-02) | Materiał | Rozszerzony format linijki | MUSI | E1 | zrobione |
| [R-03](#r-03) | Materiał | Podgląd przed zapisem | MUSI | E1 | zrobione |
| [R-04](#r-04) | Materiał | Wiele zestawów | MUSI | E1 | zrobione |
| [R-05](#r-05) | Materiał | Zestaw ze zdjęcia podręcznika | POWINNA | E2 | zatwierdzone |
| [R-06](#r-06) | Nauka | Zaliczenie po N poprawnych z rzędu | MUSI | E1 | zrobione |
| [R-07](#r-07) | Nauka | Błąd zeruje serię | MUSI | E1 | zrobione |
| [R-08](#r-08) | Nauka | Poprawienie po błędzie | MUSI | E1 | zrobione |
| [R-09](#r-09) | Nauka | Runda do skutku | MUSI | E1 | zrobione |
| [R-10](#r-10) | Zadania | Wybór i wpisywanie | MUSI | E1 | zrobione |
| [R-11](#r-11) | Zadania | Dyktando i układanie zdań | MOŻE | E3 | zatwierdzone |
| [R-12](#r-12) | Motywacja | Widoczny postęp | MUSI | E1 | zrobione |
| [R-13](#r-13) | Motywacja | Przerwa bez utraty postępu | MUSI | E1 | zrobione |
| [R-14](#r-14) | Motywacja | Podsumowanie rundy | POWINNA | E2 | zrobione |
| [R-15](#r-15) | Dźwięk | Czytanie odpowiedzi | POWINNA | E1 | zrobione |
| [R-16](#r-16) | Technika | Działa na Windowsie offline | MUSI | E1 | zrobione |
| [R-17](#r-17) | Nauka | Powtórka następnego dnia | POWINNA | E2 | zrobione |
| [R-18](#r-18) | Rodzic | Raport dla rodzica | MOŻE | E3 | zrobione |
| [R-19](#r-19) | Nauka | Poziom opanowania 0–5 | MUSI | E1 | zrobione |
| [R-20](#r-20) | Nauka | Słabe pytania częściej | MUSI | E1 | zrobione |
| [R-21](#r-21) | Nauka | Tryb „tylko moje błędy” | MUSI | E1 | zrobione |
| [R-22](#r-22) | Motywacja | Ekran postępów | MUSI | E1 | zrobione |
| [R-23](#r-23) | Platforma | Wiele modułów | MUSI | E2 | zrobione |
| [R-24](#r-24) | Platforma | Hosting w kontenerze Docker (laptop, potem malinka) | MUSI | E2 | zrobione |
| [R-25](#r-25) | Platforma | Wspólny postęp | MUSI | E2 | zrobione |
| [R-26](#r-26) | Platforma | Panel rodzica | POWINNA | E2 | zrobione |
| [R-27](#r-27) | Wymowa | Sprawdzanie wymowy (rozpoznawanie mowy) | POWINNA | E2 | zrobione |
| [R-28](#r-28) | Wymowa | Punktowa ocena wymowy | MOŻE | E3 | zatwierdzone |
| [R-29](#r-29) | Matematyka | Moduł: cechy podzielności | MUSI | E1 | zrobione |
| [R-30](#r-30) | Matematyka | Wyjaśnienie błędu | MUSI | E1 | zrobione |
| [R-31](#r-31) | Matematyka | Tryb nauki | MUSI | E1 | zrobione |
| [R-32](#r-32) | Matematyka | Tryb testu | MUSI | E1 | zrobione |
| [R-33](#r-33) | Matematyka | Opanowanie materiału | MUSI | E1 | zrobione |
| [R-34](#r-34) | Rodzic | Logowanie administratora i ustawienia ucznia | MUSI | E2 | w toku |
| [R-35](#r-35) | Rodzic | Tymczasowy tryb rodzica z PIN-em (bez serwera) | POWINNA | E1 | wyłączone |
| [R-36](#r-36) | Platforma | Praca bez serwera i synchronizacja | MUSI | E2 | zrobione |
| [R-37](#r-37) | Rodzic | Cel nauki i wskaźniki | MUSI | E2 | zrobione |
| [R-38](#r-38) | Uczeń | Ekran startowy tylko z bieżącym celem | MUSI | E2 | zrobione |
| [R-39](#r-39) | Uczeń | Najpierw cały materiał w trybie nauki, potem test | MUSI | E2 | zrobione |
| [R-40](#r-40) | Matematyka | Zamiana jednostek | POWINNA | E2 | zrobione |
| [R-41](#r-41) | Matematyka | Data i czas: zegar, upływ czasu, kalendarz | POWINNA | E2 | zrobione |
| [R-42](#r-42) | Przyroda | Kierunki świata | POWINNA | E2 | zrobione |
| [R-43](#r-43) | Rodzic | Obrazki i rysunki w pytaniach | POWINNA | E2 | zrobione |
| [R-44](#r-44) | Przyroda | Europa: kraj na mapie i flagi | POWINNA | E2 | zrobione |
| [R-45](#r-45) | Angielski | Słówka z obrazków: przedmioty, czynności, kolory, pory roku | POWINNA | E2 | zrobione |
| [R-46](#r-46) | Angielski | Rozumienie ze słuchu | POWINNA | E2 | zrobione |
| [R-47](#r-47) | Rodzic | Wyszukiwarka celów | POWINNA | E2 | zrobione |
| [R-48](#r-48) | Platforma | Wersja, „Co nowego” i lista funkcji | POWINNA | E2 | zrobione |
| [R-49](#r-49) | Uczeń | Imię ucznia | POWINNA | E2 | zrobione |
| [R-50](#r-50) | Rodzic | Statystyki ucznia dla całego materiału | MUSI | E2 | zrobione |
| [R-51](#r-51) | Platforma | Kilku uczniów | MUSI | E2 | zrobione |
| [R-52](#r-52) | Logika | Zadania logiczne jak w testach Mensa | POWINNA | E2 | zrobione |
| [R-53](#r-53) | Nauka | Przerwana runda wraca w tym samym miejscu | MUSI | E2 | zrobione |
| [R-54](#r-54) | Rodzic | Cel ustawiany suwakami; próg opanowania i wymóg nauki przed testem w celu | MUSI | E2 | zrobione |
| [R-55](#r-55) | Rodzic | Kolejność pytań i długość rundy oraz testu w celu | MUSI | E2 | zrobione |
| [R-56](#r-56) | Rodzic | Sposób odpowiadania i zasady sprawdzania wpisanej odpowiedzi w celu | MUSI | E2 | zrobione |
| [R-57](#r-57) | Technika | Testy end-to-end w prawdziwej przeglądarce | MUSI | E2 | zrobione |
| [R-58](#r-58) | Technika | Wspólne moduły frontendu i sprawdzanie typów bez kompilacji | POWINNA | E2 | zrobione |
| [R-59](#r-59) | Technika | Panel rodzica na komponentach (Preact + htm, bez budowania) | POWINNA | E2 | w toku |
| [R-60](#r-60) | Technika | Jedno źródło zasad celu: zakresy i wartości domyślne z serwera | POWINNA | E2 | zatwierdzone |
| [R-61](#r-61) | Scratch | Samouczki: kategorie i wgrywanie (rodzic) | MUSI | E2 | zrobione |
| [R-62](#r-62) | Scratch | Samouczki: przeglądanie i pobieranie (uczeń) | MUSI | E2 | zrobione |
| [R-63](#r-63) | Scratch | Kolejność samouczków i „zrobione” | MUSI | E2 | zatwierdzone |
| [R-64](#r-64) | Scratch | Projekty ucznia do sprawdzenia przez rodzica | MUSI | E2 | zatwierdzone |
| [R-65](#r-65) | Scratch | Pliki samouczków na malince: typy, limity, kopia zapasowa | MUSI | E2 | zrobione |
| [R-66](#r-66) | Nauka | Dokończenie przerwanego testu i rundy na innym urządzeniu | MUSI | E2 | zrobione |
| [R-67](#r-67) | Matematyka | Data i czas: uczeń ustawia wskazówki zegara (godzina, za ile, ile temu) | POWINNA | E2 | zrobione |
| [R-68](#r-68) | Rodzic | Nazwa celu układa się z zaznaczonych zestawów i terminu | MOŻE | E2 | zrobione |
| [R-69](#r-69) | Rodzic | Efekty dźwiękowe przy dobrej i złej odpowiedzi, włączane w celu | MOŻE | E2 | zrobione |
| [R-70](#r-70) | Rodzic | Cel z pytań wg trudności 1–100 z wybranych tematów obszaru | POWINNA | E2 | zrobione |
| [R-71](#r-71) | System | Cała funkcjonalność przez REST API: nauka i test liczone na serwerze, OpenAPI | POWINNA | E2 | w toku |
| [R-72](#r-72) | Uczeń | Wygląd „klocki i bloki”: niebo z kanciastymi chmurami, ziemia z bloków, karty i przyciski jak klocki | MOŻE | E2 | zrobione |
| [R-73](#r-73) | System | Tokeny JWT (JWS ES256) dla skryptów, JWKS z rotacją i laboratorium tokenów w panelu | MOŻE | E2 | zrobione |
| [R-74](#r-74) | Materiał | Moduły „IT dla taty”: Docker, Spring, JWT/JWS/JWE i SD-JWT, OAuth i OpenID, AI — po 3 poziomy | MOŻE | E2 | zrobione |
| [R-75](#r-75) | Materiał | Diagramy w wyjaśnieniach pytań IT i przykłady konfiguracji (Dockerfile, compose, Spring) z kodem na obrazku | MOŻE | E2 | zrobione |
| [R-76](#r-76) | Materiał | Moduł IT „Sieci”: DNS, proxy i reverse proxy, VIP, terminacja HTTPS, mTLS, WAF — 4 zestawy z diagramami i konfiguracją | MOŻE | E2 | zrobione |
| [R-77](#r-77) | Materiał | Moduł IT „Kryptografia, PKI i postkwantowa”: podstawy, PKI i PKCS, ML-KEM/ML-DSA i podpis elektroniczny, przykłady OpenSSL i Java | MOŻE | E2 | zrobione |
| [R-78](#r-78) | Materiał | Moduł IT „HTTP: protokół i nagłówki”: metody, kody, nagłówki, ciasteczka, cache, CORS, nagłówki bezpieczeństwa, HTTP/2 i HTTP/3 | MOŻE | E2 | zrobione |
| [R-79](#r-79) | Aplikacja | Motyw „klocki i bloki” osobno dla każdego ucznia (domyślnie tylko Sebastian); przełącznik w panelu rodzica | POWINNA | E2 | zrobione |
| [R-80](#r-80) | Materiał | Moduł IT „REST API”: zasoby i metody, kody, stronicowanie, Problem Details, idempotentność, blokada optymistyczna, wersjonowanie, HATEOAS, bezpieczeństwo API | MOŻE | E2 | zrobione |
| [R-81](#r-81) | Aplikacja | Rozwinięcia skrótów (VIP, WAF, JWT…) pod pytaniem w modułach IT | POWINNA | E2 | zrobione |
| [R-82](#r-82) | Panel rodzica | Zmiana sposobu odpowiadania (wybór / wpisywanie) w istniejącym celu, bez utraty postępu | POWINNA | E2 | zrobione |
| [R-83](#r-83) | Panel rodzica | Zmiana pozostałych ustawień istniejącego celu (powtórki, runda, test, sprawdzanie, wskaźniki, termin) bez utraty postępu | POWINNA | E2 | zrobione |
| [R-85](#r-85) | Aplikacja | Odświeżenie strony po końcu rundy lub testu nie zaczyna nowej — zostaje ekran końca | POWINNA | E2 | zrobione |
| [R-84](#r-84) | Panel rodzica | Pobranie bazy do apki na Androida (nauka bez internetu) | POWINNA | E2 | zrobione |
| [R-86](#r-86) | Materiał | Moduł IT „TLS”: od podstaw po seniora (logi OpenSSL, tshark, Java, nginx, mTLS, incydenty) — uzgadnianie 1.3, ECDHE i PFS, klucze, wznowienie i 0-RTT, SNI i ECH, OCSP i CT, ataki, postkwantowe uzgadnianie, konfiguracje | MOŻE | E2 | zrobione |
| [R-87](#r-87) | Materiał | Moduł IT „Spring: 5 najważniejszych modułów”: Core, Boot, Web MVC, Data JPA, Security — od podstaw po eksperta | MOŻE | E2 | zrobione |
| [R-88](#r-88) | Materiał | Moduł IT „Kryptografia dla praktyka (senior)”: szyfry blokowe i strumieniowe, tryby, OTP, skróty, MAC/HMAC/Poly1305, DH, RSA, krzywe, postkwantowe, HOTP/TOTP, hasła, wydajność, kod Java i Python, logi błędów — z wektorami testowymi, historią i animacjami | MOŻE | E2 | zrobione |
| [R-89](#r-89) | Materiał | Pogłębienie wszystkich tematów „IT dla taty” do ok. 150 pytań na temat — od podstaw po seniora, z zadaniami: scenariusze i incydenty, czytanie kodu i konfiguracji, projektowanie i kompromisy | MOŻE | E2 | w trakcie |
| [R-90](#r-90) | Dane | Migracje schematu Flywayem i stały identyfikator pytania: poprawka treści w zestawie nie zeruje postępu | POWINNA | E2 | zrobione |
| [R-91](#r-91) | Konta | PIN ucznia (web i Android) i tablet przypisany do jednego ucznia — dziecko nie wejdzie na innego ucznia | MUSI | E2 | zrobione |
| [R-92](#r-92) | Materiał | „Inżynieria oprogramowania” (dawniej „IT dla taty”), tematy w grupach; nowe tematy: wzorce projektowe, SOLID, DDD, CQRS, złożoność i notacja O, struktury danych, algorytmy | MOŻE | E2 | zrobione |
| [R-93](#r-93) | Materiał | Nowy temat „Bezpieczeństwo · Kryptografia postkwantowa” (ok. 150 pytań): podpis kwalifikowany i CUZ, Java, TLS, migracja | MOŻE | E2 | zrobione |
| [R-94](#r-94) | Materiał | Nowa grupa i temat „Obliczenia kwantowe · Komputery kwantowe” (ok. 150 pytań), od podstaw do eksperta | MOŻE | E2 | zrobione |
| [R-95](#r-95) | Dane | Format kanoniczny materiału: jeden plik JSON na zestaw, stałe `id` pytań w pliku, skrót treści | MUSI | E2 | zrobione |
| [R-96](#r-96) | Rodzic | Import paczki materiału z podglądem zmian (na sucho) i przyrostowo po skrócie | MUSI | E2 | zrobione |
| [R-97](#r-97) | Dane | Magazyn obrazków po skrócie SHA-256, serwowany przez nginx | MUSI | E2 | w toku |
| [R-98](#r-98) | Jakość | Kontrole jakości materiału w CI | MUSI | E2 | zrobione |
| [R-99](#r-99) | Rodzic | Raport braków materiału | POWINNA | E2 | zrobione |
| [R-100](#r-100) | Platforma | Synchronizacja apki na Androida przez API i dziennik zdarzeń | MUSI | E2 | zatwierdzone |
| [R-101](#r-101) | Platforma | Web jako PWA działająca bez internetu | POWINNA | E2 | w toku |
| [R-102](#r-102) | Platforma | Dostęp spoza domu bez wystawiania malinki do internetu | POWINNA | E2 | zatwierdzone |
| [R-103](#r-103) | Jakość | Zgłaszanie pytania z aplikacji | POWINNA | E2 | w toku |
| [R-104](#r-104) | Rodzic | Wyszukiwanie i filtry materiału w panelu | POWINNA | E2 | zatwierdzone |
| [R-105](#r-105) | Platforma | Progi sprzętowe w monitoringu | MOŻE | E2 | zatwierdzone |
| [R-106](#r-106) | Rodzic | Wygodny wybór zestawów przy ustawianiu celu | POWINNA | E2 | zrobione |
| [R-107](#r-107) | Rodzic | Cel wg trudności z pytań z paczek | MUSI | E2 | zrobione |
| [R-108](#r-108) | Materiał | Nowa grupa „Tożsamość i podpis” (7 tematów, 672 pytania): eIDAS 2.0 i ARF, OpenID4VCI/VP i HAIP, mdoc/SD-JWT VC/BBS, formaty ETSI, walidacja i listy zaufania, podpis zdalny, PKI i ASN.1 | MOŻE | E2 | zrobione |
| [R-109](#r-109) | Rodzic | Panel rodzica czytelny na co dzień: „Przegląd” na start, zwięzła karta celu, wyszukiwarka zestawów, zakładka w adresie | POWINNO | E2 | zrobione |
| [R-110](#r-110) | Rodzic | Panel rodzica, część 2: zakładka „Uczniowie”, PIN w okienku, komunikaty „Zapisano”, podgląd zestawu, podpowiedzi dotykiem | POWINNO | E2 | zrobione |
| [R-111](#r-111) | Rodzic, Uczeń | Ścieżka nauki: materiał etapami, porcja dnia (nowe + powtórki), samoczynne przejście do kolejnego etapu, obok zwykłego celu | POWINNO | E2 | zrobione |
| [R-112](#r-112) | Matematyka | Dodawanie sposobami (do 100): trzy sposoby z książki, krok po kroku | POWINNA | E2 | zrobione |

## Szczegóły

### R-01

**Import zestawu przez wklejenie tekstu**

- Obszar: Materiał
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Rodzic dodaje zestaw, wklejając tekst; jedna linijka to jedno pytanie w formacie `pytanie = odpowiedź`.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-02

**Rozszerzony format linijki**

- Obszar: Materiał
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Format obsługuje: zdanie z luką `___`, błędne odpowiedzi do przycisków po `|`, podpowiedź po polsku po `;`, kilka poprawnych odpowiedzi rozdzielonych `/`.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-03

**Podgląd przed zapisem**

- Obszar: Materiał
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Przed zapisem aplikacja pokazuje liczbę wczytanych pytań i wskazuje linijki z błędami.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-04

**Wiele zestawów**

- Obszar: Materiał
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Aplikacja przechowuje wiele zestawów; każdy można edytować i usunąć.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-05

**Zestaw ze zdjęcia podręcznika**

- Obszar: Materiał
- Priorytet: POWINNA
- Etap: E2
- Status: zatwierdzone

Zdjęcie strony z podręcznika można zamienić na zestaw w formacie R-01/R-02 (wykonuje Claude, poza aplikacją).

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2) — proces poza aplikacją: rodzic wysyła zdjęcie, Claude zwraca listę w formacie R-02

### R-06

**Zaliczenie po N poprawnych z rzędu**

- Obszar: Nauka
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Pytanie jest zaliczone dopiero po N poprawnych odpowiedziach z rzędu (domyślnie 3, rodzic ustawia 2–5).

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-07

**Błąd zeruje serię**

- Obszar: Nauka
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Błędna odpowiedź zeruje serię dla pytania, a pytanie wraca po 2–3 innych.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-08

**Poprawienie po błędzie**

- Obszar: Nauka
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Po błędzie dziecko musi samo podać poprawną odpowiedź, zanim przejdzie dalej.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-09

**Runda do skutku**

- Obszar: Nauka
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Runda kończy się dopiero, gdy wszystkie pytania zestawu są zaliczone.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-10

**Wybór i wpisywanie**

- Obszar: Zadania
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Dostępne są zadania z wyborem z przycisków i z wpisywaniem z klawiatury; tryb mieszany: najpierw wybór, potem wpisywanie.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`
- 2026-12-07: w aplikacji „Ćwicz” sposób odpowiadania i zasady porównania ustawia rodzic w celu (R-56)

### R-11

**Dyktando i układanie zdań**

- Obszar: Zadania
- Priorytet: MOŻE
- Etap: E3
- Status: zatwierdzone

Zadania typu dyktando (słuchasz i wpisujesz) oraz układanie zdania z rozsypanych słów.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)

### R-12

**Widoczny postęp**

- Obszar: Motywacja
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

W trakcie rundy widać „opanowane X z Y” i rosnącą wieżę z klocków.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-13

**Przerwa bez utraty postępu**

- Obszar: Motywacja
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Dziecko może w każdej chwili zrobić przerwę i wrócić bez utraty postępu.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-14

**Podsumowanie rundy**

- Obszar: Motywacja
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Po rundzie: czas, liczba pomyłek, najtrudniejsze pytania, rekord zestawu.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-15

**Czytanie odpowiedzi**

- Obszar: Dźwięk
- Priorytet: POWINNA
- Etap: E1
- Status: zrobione

Poprawna odpowiedź jest czytana na głos po angielsku; rodzic wybiera głos (najlepsze oznaczone).

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-16

**Działa na Windowsie offline**

- Obszar: Technika
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Aplikacja działa na komputerze Sebastiana (Windows), także bez internetu; postęp zapisany lokalnie.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski` — aplikacja offline w jednym pliku HTML; instalator: deploy/windows (Edge w trybie aplikacji)

### R-17

**Powtórka następnego dnia**

- Obszar: Nauka
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Następnego dnia aplikacja proponuje powtórkę najtrudniejszych pytań.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski` — karta „Powtórka dnia” na ekranie startowym: do 20 pytań z pomyłkami (poziom ≤ 3) ćwiczonych przed dzisiaj

### R-18

**Raport dla rodzica**

- Obszar: Rodzic
- Priorytet: MOŻE
- Etap: E3
- Status: zrobione

Raport: ile dziecko ćwiczyło i co sprawia mu trudność.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-10: status uporządkowany: zrobione — raport realizują statystyki w panelu rodzica (R-50): aktywność dzień po dniu, opanowanie, pytania sprawiające trudność, testy

### R-19

**Poziom opanowania 0–5**

- Obszar: Nauka
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Każde pytanie ma poziom opanowania 0–5; dobra odpowiedź podnosi poziom, błąd obniża.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski` — poziom: dobra odpowiedź +1, błąd −2; „opanowane” = poziom 3–5

### R-20

**Słabe pytania częściej**

- Obszar: Nauka
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Pytania na niskim poziomie pojawiają się częściej niż opanowane.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski` — losowanie z wagą 6 − poziom (+2, jeśli dziś był błąd)

### R-21

**Tryb „tylko moje błędy”**

- Obszar: Nauka
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Osobny tryb treningu wyłącznie słabych pytań (niski poziom lub ostatnie błędy).

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski` — przycisk „Błędy (n)”: pytania z pomyłkami i poziomem ≤ 3

### R-22

**Ekran postępów**

- Obszar: Motywacja
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Ekran postępów: procent opanowanego materiału, poziomy pytań, lista do przećwiczenia.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zrobione w `apps/angielski`

### R-23

**Wiele modułów**

- Obszar: Platforma
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Platforma z wieloma modułami (angielski, tabliczka mnożenia, podzielność liczb…); dziecko wybiera moduł z menu.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-10: status uporządkowany: zrobione — moduły angielski, matematyka (tabliczka, podzielność), he/she/it; na serwerze uczeń widzi karty aktywnych obszarów (R-38), bez serwera lista aplikacji

### R-24

**Hosting w kontenerze Docker (laptop, potem malinka)**

- Obszar: Platforma
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Serwer i aplikacje działają w kontenerze Docker w sieci domowej i są dostępne z komputera, tabletu i telefonu bez instalacji. Etap 1: kontener na laptopie rodzica. Docelowo: ten sam obraz na Raspberry Pi (obraz wieloarchitekturowy amd64 + arm64, uruchamiany przez docker compose).

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zmiana: hosting najpierw na laptopie rodzica w kontenerze Docker, docelowo na malince
- 2026-12-05: w toku — szkielet: `server/` (Spring Boot), `deploy/docker/compose.yml` (Traefik + DuckDNS), instrukcja `deploy/docker/SERWER.md`
- 2026-12-07: malinka: Raspberry Pi 2 (32-bit, 1 GB RAM), system przeniesiony na SSD przez USB. Obraz `linux/arm/v7` buduje GitHub Actions i wystawia jako `ghcr.io/ik80dev-eng/nauka-server`; malinka tylko go pobiera. Limit pamięci Javy w `.env` (`JAVA_TOOL_OPTIONS`). Instrukcja: `SERWER.md`, punkt 6
- 2026-12-10: status uporządkowany: zrobione — serwer działa w Dockerze na malince (obraz z GitHub Actions, HTTPS przez nginx i DuckDNS)

### R-25

**Wspólny postęp**

- Obszar: Platforma
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Postęp zapisuje się na serwerze (kontener Docker, R-24), więc jest wspólny dla wszystkich urządzeń. Baza w wolumenie Dockera, żeby przetrwała aktualizację kontenera.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zmiana: hosting najpierw na laptopie rodzica w kontenerze Docker, docelowo na malince
- 2026-12-05: w toku — baza SQLite: postęp uczeń × pytanie, zdarzenia odpowiedzi, sesje; API `POST /api/events`, `POST /api/sessions`, `GET /api/progress`; aplikacje jeszcze nie wysyłają postępu
- 2026-12-05: `apps/cwicz/` i `apps/podzielnosc/` (w trybie celu) wysyłają odpowiedzi i sesje na serwer (`apps/wspolne/sync.js`)
- 2026-12-10: status uporządkowany: zrobione — postęp, sesje, poznanie i przerwane rundy na serwerze, wspólne dla urządzeń; baza w wolumenie Dockera

### R-26

**Panel rodzica**

- Obszar: Platforma
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Prosty panel rodzica na serwerze (R-24) do wgrywania nowych wersji modułów i materiałów.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zmiana: hosting najpierw na laptopie rodzica w kontenerze Docker, docelowo na malince
- 2026-12-10: status uporządkowany: zrobione — panel `/admin`: cele, materiał (zestawy, obrazki), samouczki, statystyki, uczniowie; nowe wersje aplikacji wgrywa obraz Dockera (R-24), nie panel

### R-27

**Sprawdzanie wymowy (rozpoznawanie mowy)**

- Obszar: Wymowa
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Dziecko mówi zdanie do mikrofonu, aplikacja sprawdza, czy zostało rozpoznane poprawnie (rozpoznawanie mowy w przeglądarce). Wymaga HTTPS na serwerze (R-24).

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)
- 2026-12-05: zmiana: hosting najpierw na laptopie rodzica w kontenerze Docker, docelowo na malince
- 2026-12-06: w toku — `apps/cwicz/`: zdanie czytane na głos (etap „Poznaj” i po odpowiedzi, przycisk 🔊) oraz przycisk 🎤 „Powiedz” (rozpoznawanie mowy w przeglądarce, porównanie z poprawnym zdaniem; nie wpływa na postęp). Mikrofon działa tylko przez HTTPS albo na `localhost`, w przeglądarkach z rozpoznawaniem mowy (Chrome, Edge); do sprawdzenia na tablecie po uruchomieniu HTTPS
- 2026-12-06: na prośbę rodzica: **wymóg wymowy** — ustawienie celu „Wymagaj wymowy” z najwyższą liczbą prób (`sayTries`, 1–10, domyślnie 5; 0 = bez wymogu, jak dotąd tylko dobrowolny przycisk 🎤). Panel rodzica: przy tworzeniu celu i przy istniejącym celu. W trybie nauki wymóg działa tam, gdzie najwięcej daje: (1) etap „Poznaj” — najpierw lektor, potem uczeń powtarza; (2) po poprawieniu błędu i (3) gdy pytanie zostaje zaliczone (ostatnia z `need` dobrych odpowiedzi) — uczeń mówi najpierw sam, lektor czyta wzór dopiero po próbie (przywołanie z pamięci zamiast echa). Po pozostałych dobrych odpowiedziach 🎤 jest dobrowolne. Do rozpoznania „Dalej” jest zablokowane; licznik „próba X z N”; po nieudanej próbie lektor czyta wzór i mikrofon włącza się znowu. Próbą jest każde zakończone słuchanie (źle rozpoznane albo cisza). Po N nieudanych próbach „Dalej” się odblokowuje („Nie udało się rozpoznać w N próbach — możesz iść dalej”), bo rozpoznawanie bywa zawodne. Zdanie jest rozpoznane, gdy któraś wersja z rozpoznawania zawiera całe zdanie. Bez mikrofonu (brak HTTPS, przeglądarka bez rozpoznawania mowy, odmowa dostępu) wymóg jest pomijany z komunikatem. W teście wymogu nie ma. Koniec rundy: „Wymowa: rozpoznane X z Y zdań”
- 2026-12-10: status uporządkowany: zrobione — lektor, przycisk 🎤 i wymóg wymowy z limitem prób; test end-to-end z mową na niby

### R-28

**Punktowa ocena wymowy**

- Obszar: Wymowa
- Priorytet: MOŻE
- Etap: E3
- Status: zatwierdzone

Ocena wymowy z punktami za dokładność i płynność (np. Azure Pronunciation Assessment).

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.2)

### R-29

**Moduł: cechy podzielności**

- Obszar: Matematyka
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Moduł do nauki cech podzielności przez 2, 3, 4, 5, 6, 9, 10, 25 i 100; trzy rodzaje zadań: „czy dzieli się?” (tak/nie), „która liczba dzieli się?”, „wstaw brakującą cyfrę”.

Historia:
- 2026-12-05: utworzone i zatwierdzone (v0.3)
- 2026-12-05: zrobione w `apps/podzielnosc` — zadania generowane losowo; poprawność sprawdzona automatycznie na 39 000 pytań i wszystkich liczbach 10–2999

### R-30

**Wyjaśnienie błędu**

- Obszar: Matematyka
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Po błędzie aplikacja wyjaśnia na konkretnej liczbie, dlaczego jest tak, a nie inaczej (np. suma cyfr, dwie ostatnie cyfry), a dziecko musi potwierdzić przeczytanie („Rozumiem, dalej”).

Historia:
- 2026-12-05: utworzone i zatwierdzone (v0.3)
- 2026-12-05: zrobione w `apps/podzielnosc`

### R-31

**Tryb nauki**

- Obszar: Matematyka
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Tryb nauki: przy pierwszym spotkaniu cechy pokazuje regułę z przykładem, ma przycisk „Przypomnij regułę”, natychmiastową informację zwrotną i trwa do skutku (każda wybrana cecha 3 razy z rzędu).

Historia:
- 2026-12-05: utworzone i zatwierdzone (v0.3)
- 2026-12-05: zrobione w `apps/podzielnosc` — „do skutku” = 3 dobre odpowiedzi z rzędu dla każdej wybranej cechy

### R-32

**Tryb testu**

- Obszar: Matematyka
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Tryb testu: 10/20/30 pytań z wybranych cech, bez podpowiedzi i bez informacji w trakcie; na końcu wynik w %, wynik dla każdej cechy i omówienie każdego błędu.

Historia:
- 2026-12-05: utworzone i zatwierdzone (v0.3)
- 2026-12-05: zrobione w `apps/podzielnosc`

### R-33

**Opanowanie materiału**

- Obszar: Matematyka
- Priorytet: MUSI
- Etap: E1
- Status: zrobione

Ekran startowy pokazuje, jaka część materiału jest opanowana: procent ogółem, poziom 0–5 każdej cechy i historię ostatnich testów.

Historia:
- 2026-12-05: utworzone i zatwierdzone (v0.3)
- 2026-12-05: zrobione w `apps/podzielnosc` — opanowanie ogółem = suma poziomów / (9 cech × 5); cecha opanowana przy poziomie ≥ 3

### R-34

**Logowanie administratora i ustawienia ucznia**

- Obszar: Rodzic
- Priorytet: MUSI
- Etap: E2
- Status: w toku

Rodzic (administrator) loguje się hasłem i ustawia dla ucznia: materiał (zestawy angielskiego, cechy podzielności), zakres aktywnych zestawów/cech, liczbę powtórek do zaliczenia, rodzaj zadań, długość testu i opcjonalnie termin sprawdzianu. Uczeń widzi tylko ustawiony materiał i nie może zmieniać ustawień. Ustawienia obowiązują na wszystkich urządzeniach ucznia. Rozszerza R-26; zależy od R-24 i R-25. Analiza: A-01.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.7)
- 2026-12-05: w toku — szkielet: logowanie admina (Spring Security, BCrypt, CSRF), `GET/PUT /api/settings`, panel `/admin` (edycja JSON); brakuje: formularza ustawień, limitu prób logowania, użycia ustawień w aplikacjach
- 2026-12-05: panel `/admin`: zakładki Cele (formularz celu, lista ze wskaźnikami, zmiana statusu) i Materiał (lista zestawów, edycja i dodawanie w formacie importu z listą pominiętych linijek)
- 2026-12-08: poprawka po zgłoszeniu rodzica („nie działa wyloguj”): przy przenoszeniu panelu na moduły (R-58) zgubiła się funkcja tokenu CSRF, przez co nie działały „Wyloguj” i wgrywanie obrazków; CI sprawdza teraz nieznane nazwy w skryptach stron (`e2e/nazwy.js`), a test end-to-end — wylogowanie
- 2026-12-10: status uporządkowany: w toku — logowanie, ustawienia ucznia przez cele (R-37) i uczniów (R-51) działają; brakuje limitu prób logowania

### R-35

**Tymczasowy tryb rodzica z PIN-em (bez serwera)**

- Obszar: Rodzic
- Priorytet: POWINNA
- Etap: E1
- Status: wyłączone

Do czasu uruchomienia malinki: edycja zestawów i ustawienia (powtórki, tryb, zakres) są ukryte za 4-cyfrowym PIN-em rodzica na danym urządzeniu. Zabezpieczenie tylko przed przypadkową zmianą przez dziecko, nie przed kimś, kto zna przeglądarkę. Analiza: A-01.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.7)
- 2026-12-10: wyłączone — nieaktualne: serwer na malince działa (R-24), ustawienia są w panelu rodzica z logowaniem (R-34)

### R-36

**Praca bez serwera i synchronizacja**

- Obszar: Platforma
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Gdy serwer jest niedostępny (laptop wyłączony lub uśpiony), aplikacje działają dalej na ostatnio pobranym materiale i ustawieniach, a postęp zapisują lokalnie. Po ponownym połączeniu postęp jest wysyłany na serwer i scalany (bez utraty odpowiedzi z żadnego urządzenia).

Historia:
- 2026-12-05: utworzone (wynika z hostingu na laptopie, R-24)
- 2026-12-05: zatwierdzone (v0.7)
- 2026-12-05: w toku — kolejka odpowiedzi w przeglądarce, wysyłanie po powrocie serwera (ponowienie co 30 s), ostatnio pobrany cel i pytania z pamięci przeglądarki
- 2026-12-07: poprawka po zgłoszeniu rodzica („zrobiłem test, nie ma o tym info”): ekran startowy i przycisk powrotu z ćwiczenia najpierw wysyłają kolejkę (najwyżej 3 s), dopiero potem pokazują postęp; dane odrzucone przez serwer jako błędne (400) są usuwane z kolejki, żeby nie blokowały reszty
- 2026-12-10: status uporządkowany: zrobione — kolejka odpowiedzi i sesji w przeglądarce, ponowne wysyłanie, ostatnio pobrany cel i pytania; test end-to-end

### R-37

**Cel nauki i wskaźniki**

- Obszar: Rodzic
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Rodzic ustawia dla bieżącego zakresu materiału **cel** i sprawdza, jak daleko do niego jest uczeń. Cel ma:
- zakres: wybrane zestawy / cechy (bieżący materiał, z R-34),
- ilość: ile pytań z zakresu ma być w puli (np. wszystkie albo 30 losowych),
- wymagane przećwiczenie: ile razy każde pytanie ma być poprawnie powtórzone,
- wskaźniki do osiągnięcia, np. odsetek pytań opanowanych (poziom ≥ 3), wynik testu (np. ≥ 90%), liczba dni ćwiczeń przed terminem, maksymalny odsetek błędów w ostatnim tygodniu,
- termin (opcjonalnie, np. data sprawdzianu).

Uczeń widzi pasek postępu do celu; rodzic w panelu widzi stan każdego wskaźnika (osiągnięty / brakuje X) i trend dzień po dniu. Po osiągnięciu celu aplikacja to pokazuje, a rodzic może ustawić następny. Rozszerza R-34 i R-18; zależy od R-25. Struktura danych: A-02.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.10)
- 2026-12-05: w toku — baza i API celów ze wskaźnikami (`/api/goals`); brakuje formularza w panelu rodzica
- 2026-12-05: formularz celu w panelu rodzica (zakres, liczba pytań, powtórki, termin, 5 wskaźników z progami); nowy cel zastępuje poprzedni w obszarze
- 2026-12-07: próg „opanowane” (poziom ≥ N) ustawiany w celu zamiast stałego 3; wartości formularza ustawiane suwakami (R-54)
- 2026-12-10: status uporządkowany: zrobione — cel z zakresem, pulą, powtórkami, terminem i 5 wskaźnikami; pasek postępu u ucznia, wskaźniki i trend (R-50) w panelu

### R-38

**Ekran startowy tylko z bieżącym celem**

- Obszar: Uczeń
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Po wejściu do aplikacji uczeń od razu widzi **tylko to, co rodzic ustawił jako bieżące**, bez szukania i wybierania:
- widoczne są wyłącznie aktywne obszary (np. angielski i matematyka; zwykle 1–2), pozostałe obszary, tematy i zestawy są ukryte,
- każdy aktywny obszar to jedna duża karta: nazwa bieżącego celu, pasek postępu do celu (R-37) i jeden przycisk „Ćwicz”, który od razu uruchamia sesję w ustawionym zakresie i trybie,
- przy jednym aktywnym obszarze sesję można zacząć jednym kliknięciem,
- uczeń nie wybiera zestawów, trybu ani liczby powtórek (to ustawia rodzic, R-34); edytor i import materiału są tylko w panelu rodzica.
Bez ustawionego celu aplikacja pokazuje komunikat „Poproś rodzica o ustawienie materiału”. Zależy od R-34, R-37; przy braku serwera działa na ostatnio pobranych ustawieniach (R-36).

Historia:
- 2026-12-05: utworzone
- 2026-12-05: zatwierdzone (v0.10)
- 2026-12-05: w toku — API `GET /api/home` (karty aktywnych obszarów z postępem) i `GET /api/goals/{id}/items`; brakuje ekranu ucznia
- 2026-12-05: strona startowa z serwera pokazuje tylko karty bieżących celów (postęp, wskaźniki, „Ćwicz”, „Zrób test”); bez celu: „Poproś rodzica o ustawienie materiału”; na GitHub Pages bez zmian (lista aplikacji). Ćwiczenie celu: `apps/cwicz/` (angielski, tabliczka, he/she/it), podzielność w `apps/podzielnosc/?goal=`
- 2026-12-06: „Zrób test” zależy od R-39 (zablokowany, dopóki cały materiał nie jest poznany w trybie nauki)
- 2026-12-10: status uporządkowany: zrobione

### R-39

**Najpierw cały materiał w trybie nauki, potem test**

- Obszar: Uczeń
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Kolejność pracy z celem: **nauka → sprawdzenie pokrycia → test**.
- Tryb nauki prowadzi przez cały materiał celu: najpierw pytania jeszcze niepoznane, po kolei, w rundach po 8.
- Każde nowe pytanie jest najpierw pokazane w etapie „Poznaj” (pytanie z poprawną odpowiedzią, podpowiedź; w angielskim zdanie czytane na głos i przycisk 🎤, R-27), potem ćwiczone do skutku.
- Pytanie jest **poznane**, gdy w trybie nauki zostało zaliczone `need` razy pod rząd (ustawienie celu, domyślnie 3). Poznanie zapisuje się na serwerze i nie cofa się po późniejszych błędach.
- Aplikacja pokazuje pokrycie: „Poznane w trybie nauki: X z Y” (ekran ucznia, ćwiczenie, panel rodzica).
- Test celu jest zablokowany, dopóki wszystkie pytania z puli celu nie są poznane; potem odblokowuje się automatycznie.
- Podzielność: pytaniem jest cecha; cecha poznana = zaliczona w trybie nauki 3 razy z rzędu (R-31).

Zależy od R-37, R-38. Dane: tabela `learned` (A-02).

Historia:
- 2026-12-06: utworzone na prośbę rodzica: „najpierw tryb nauki całości, potem ocena, czy cały materiał jest pokryty, dopiero potem test”
- 2026-12-06: zrobione w `apps/cwicz/` i `apps/podzielnosc/`; serwer: zdarzenie odpowiedzi z polem `learned`, `GET /api/progress` zwraca `learned`, cel zwraca `learned` i `testUnlocked`
- 2026-12-07: wymóg „najpierw nauka, potem test” rodzic włącza lub wyłącza przy ustawianiu celu (domyślnie włączony); wyłączony = test dostępny od razu (R-54)

### R-40

**Zamiana jednostek**

- Obszar: Matematyka
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Temat „Zamiana jednostek” (ćwiczenie w `apps/cwicz/`), zestawy: długość (mm, cm, dm, m, km), masa (g, dag, kg, t), czas (s, min, h, doba), mieszane i pieniądze (np. 2 m 35 cm, 3 zł 50 gr). Pytanie „1 m to ___ cm”, podpowiedź z zależnością między jednostkami, błędne odpowiedzi typowe dla pomyłki o zero (×10, :10). Odpowiedź liczbowa może być wpisana ze spacją lub kropką (2 500 = 2500, 1.5 = 1,5).

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica

### R-41

**Data i czas: zegar, upływ czasu, kalendarz**

- Obszar: Matematyka
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Temat „Data i czas”, zestawy:
- Zegar — tarcza zegara rysowana w pytaniu (`[zegar 3:15]` w tekście pytania), „Która godzina?”; dobra odpowiedź w zapisie 12- i 24-godzinnym, błędne: pomylona mała wskazówka, odwrócone minuty, zamienione wskazówki.
- Godziny — „wpół do”, „kwadrans po”, „za pięć”, zegar 24-godzinny, północ i południe.
- Upływ czasu — ile minut od–do, o której się skończy / zaczęło, przez północ; typowy błąd „odejmowania jak liczb” (9:40 − 8:15 = 125) jako błędna odpowiedź.
- Kalendarz — jutro, pojutrze, wczoraj, przedwczoraj, za tydzień; daty na przełomie miesięcy, liczba dni w miesiącu, ile dni od–do.
Godzina może być wpisana jako 3:15, 03:15 albo 3.15.

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica
- 2026-12-09: nowy wariant — uczeń sam ustawia wskazówki zegara (R-67)

### R-42

**Kierunki świata**

- Obszar: Przyroda (nowy obszar — cel z kierunków może być bieżący równolegle z celem z matematyki, R-38)
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Temat „Kierunki świata”, zestawy:
- Podstawy — północ na mapie u góry, Słońce (wschód, zachód, południe), kompas, kierunki przeciwne, skróty N/S/E/W i pośrednie (NE, NW, SE, SW), co mam po prawej / lewej / za plecami, skręty w prawo i w lewo.
- Na mapie: X jest na ___ od Y — mapka 3×3 z obiektami (dom, szkoła, park, …) i różą kierunków (`[mapa …]` w tekście pytania), 8 kierunków; można wpisać nazwę albo skrót.
- Na mapie: co jest na ___ od Y?

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica: „rozwiń dla Sebastiana tak, żeby mógł opanować dobrze kierunki świata, co gdzie jest”

### R-43

**Obrazki i rysunki w pytaniach**

- Obszar: Rodzic (materiał), Uczeń (ćwiczenie)
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Pytanie może zawierać znacznik, który ćwiczenie zamienia na obrazek lub rysunek:
- `[obraz nazwa.png]` — obrazek wgrany przez rodzica albo dołączony do aplikacji (`flagi/pl.svg`, `ang/1f4d6.svg`, katalog `apps/obrazy/`);
- `[europa pl]` — mapa Europy z zaznaczonym krajem (małe kraje dodatkowo w kółku);
- `[zegar 3:15]` — tarcza zegara, `[zegary 8:15 9:40]` — dwa zegary ze strzałką;
- `[ustaw]`, `[ustaw 8:20]` — zegar, na którym uczeń ustawia wskazówki (R-67);
- `[kolor #e53935]` — kolorowy prostokąt;
- `[mapa …]` — plan 3×3 z kierunkami świata (R-42).

Rodzic wgrywa obrazki w zakładce Materiał → Obrazki (PNG, JPG, GIF, WEBP, do 3 MB; serwer sprawdza zawartość pliku, nie przyjmuje SVG) i kopiuje znacznik do pytania. Obrazki leżą w `IMAGES_DIR` (w Dockerze `/data/obrazy`, razem z bazą — przetrwają aktualizację). Uczeń widzi obrazki bez logowania (`/obrazy/…`). Znaczniki nie są czytane na głos. Odpowiedź wpisana bez polskich znaków („Wlochy”) jest zaliczana, ćwiczenie pokazuje pisownię.

Do zadań z czasem dodano zestaw „Zegary: ile minęło, która będzie” (dwa zegary, zegar + ile minut później).

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica: „niektóre pytania będą wymagały obrazka”, „do zadań z czasem będzie można dodać obrazy zegara”
- 2026-12-10: po zgłoszeniu rodzica „tu i w wielu innych brak obrazka”: pytanie, którego obrazka nie ma (znacznik bez wgranego pliku), pokazuje się uczniowi bez ikonki zepsutego obrazka; panel (Obrazki) wypisuje wszystkie brakujące znaczniki z nazwą zestawu (`GET /api/obrazy/brakujace`)

### R-44

**Europa: kraj na mapie i flagi**

- Obszar: Przyroda
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Temat „Europa: kraje na mapie i flagi”, 46 krajów w dwóch grupach (Zachodnia i Północna; Środkowa, Wschodnia i Bałkany):
- Mapa — zaznaczony kontur kraju, pytanie „Jaki kraj jest zaznaczony na mapie?”, błędne odpowiedzi to sąsiedzi, podpowiedź — stolica.
- Flagi — „Czyja to flaga?”, błędne odpowiedzi to podobne flagi (Polska/Monako, Rumunia/Mołdawia, Irlandia/Włochy, krzyże skandynawskie …), podpowiedź — opis flagi.

Mapa: Natural Earth 1:50m (domena publiczna) przez world-atlas, rzut azymutalny równopolowy; Krym zaznaczony jako Ukraina. Flagi: flag-icons (MIT). Licencje: `apps/obrazy/LICENCJE.md`.

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica: „na mapie Europy będzie zaznaczony kontur danego kraju i Seba musi odpowiedzieć, jaki to kraj, dodatkowo test z flagami Europy”

### R-45

**Słówka z obrazków: przedmioty, czynności, kolory, pory roku**

- Obszar: Angielski
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Temat „Słówka z obrazków”, zestawy: Things (What is it? It's a book.), Activities (What are you doing? I'm swimming.), Colours (prostokąt koloru i owoce/zwierzęta), Seasons (obrazki i opisy). Uczeń odpowiada słowem; „a book” i „book” są dobre, „grey/gray”, „autumn/fall”. Zdanie z odpowiedzią można odsłuchać i powiedzieć (R-27). Obrazki: Twemoji (CC-BY 4.0).

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica: „test z angielskiego, ale na podstawie obrazków: przedmioty, aktywności, kolory, pory roku”

### R-46

**Rozumienie ze słuchu**

- Obszar: Angielski
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Aplikacja czyta tekst po angielsku (lektor przeglądarki), uczeń zaznacza odpowiedź: słowo, zdanie albo obrazek. Znacznik w pytaniu: `[słuchaj tekst]`; odpowiedź-obrazek: `[ang kod]` lub `[flaga kod]`.
- Tekst czytany od razu po pokazaniu pytania; przyciski „🔊 Posłuchaj” i „🐢 Wolniej” — można słuchać dowolnie wiele razy.
- Tekst nagrania jest ukryty do odpowiedzi; pokazuje się po odpowiedzi (dobrej lub złej) i w etapie „Poznaj”.
- Zawsze wybór z 4 odpowiedzi (także w teście); bez wymogu wymowy.
- Dłuższe teksty czytane zdanie po zdaniu. Gdy przeglądarka nie ma lektora, tekst jest widoczny od razu.

Temat „Rozumienie ze słuchu”, zestawy od najkrótszych: słowa → obrazek (30), krótkie zdania (20), dialogi (12), dłuższe teksty z kilkoma pytaniami do każdego (5 tekstów, 23 pytania).

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica: „rozumienie ze słuchu, czyli apka wypowiada tekst po ang, a dziecko musi zaznaczyć odpowiedź w postaci zdania, obrazka lub konkretnego słowa; teksty dłuższe i krótsze”
- 2026-12-10: po zgłoszeniu rodzica „nie działa Posłuchaj” (brak dźwięku na telefonie): czytanie odporne na Chrome na Androidzie — odstęp po przerwaniu, wybudzenie syntezy, druga próba bez wybranego (często sieciowego) głosu, gdy pierwsza zawiedzie albo milczy; gdy dalej cisza — podpowiedź (głośność multimediów, głos angielski w ustawieniach) i tekst nagrania na ekranie

### R-47

**Wyszukiwarka celów**

- Obszar: Rodzic
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Nad listą celów: pole wyszukiwania (nazwa celu, obszar, nazwy i identyfikatory zestawów; bez rozróżniania polskich znaków, kilka słów naraz), filtr stanu (domyślnie „Bieżące”) i obszaru. Licznik „Pokazano X z Y celów”, trafienia podświetlone. Bieżące cele na górze, dalej od najnowszych.

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica: „dodaj wyszukiwarkę aktywnych celów, bo robi się ich sporo”
- 2026-12-10: poprawka (1.16.2) znaleziona testem end-to-end: podświetlanie trafień nie działało dla słów z polskimi literami; test: `panel-rodzica.spec.js`

### R-48

**Wersja, „Co nowego” i lista funkcji**

- Obszar: Platforma
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

- Jedno źródło: `server/src/main/resources/wersje.json` — wersje (numer, data, tytuł, zmiany; najnowsza pierwsza) i funkcje aplikacji w grupach. `GET /api/version` (publiczne).
- Numer wersji w `pom.xml` musi być taki sam jak pierwszy wpis w `wersje.json` (pilnuje test). Nowa wersja = nowy wpis na początku listy + zmiana w `pom.xml`.
- Ekran startowy: „Wersja X · co nowego?” w stopce. Po aktualizacji jednorazowo karta „🎁 Nowa wersja” ze zmianami od wersji ostatnio widzianej na tym urządzeniu (pamiętana w przeglądarce); przy pierwszym uruchomieniu nie pokazuje się.
- Strona „O aplikacji” (`apps/info/`): aktualna wersja i zmiany względem poprzedniej, historia wszystkich wersji, co potrafi aplikacja, materiał do nauki (obszary, tematy, liczba pytań — z bazy).
- Panel rodzica: numer wersji w nagłówku.

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica: „wyświetlać aktualną wersję i zmiany w stosunku do wersji poprzedniej, wyświetlić ficzery, jakie ma aplikacja”

### R-49

**Imię ucznia**

- Obszar: Uczeń
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Przed rozpoczęciem nauki ekran startowy pyta „Jak masz na imię?” (dopóki imię nie jest ustawione). Imię zapisuje się na serwerze (`student.name`, `GET /api/student`, `POST /api/student/name`; same litery, spacja, kropka, apostrof i myślnik, do 30 znaków, pierwsza litera wielka). Aplikacja wita ucznia („Cześć, Seba! Co dziś ćwiczymy?”) i chwali po imieniu na koniec rundy. Uczeń może zmienić imię linkiem „Zmień imię”, rodzic — w panelu (sekcja Uczeń). Kilku uczniów — R-51.

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica: „uczeń przed rozpoczęciem nauki mógłby podawać swoje imię”

### R-50

**Statystyki ucznia dla całego materiału**

- Obszar: Rodzic
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Każda odpowiedź ucznia jest zapisywana na serwerze (zdarzenie z czasem, poziom pytania 0–5, poznanie w trybie nauki, sesje i testy — R-36, R-39). Panel rodzica, zakładka „Statystyki” (`GET /api/stats?student=N`, tylko rodzic; wybór ucznia, gdy jest ich kilku):
- Kafelki: opanowane i przećwiczone pytania z całego materiału, odpowiedzi i skuteczność w 7 dni, dni z nauką w 30 dni, ostatnia nauka; liczba zestawów w każdym stanie (kliknięcie filtruje tabelę).
- Wykres „Aktywność — ostatnie 30 dni”: słupki dobrych i błędnych odpowiedzi dzień po dniu (czas polski), szczegóły po najechaniu.
- Tabela „Opanowanie materiału”: obszar → temat → zestaw, pasek (opanowane / w trakcie / nie ćwiczone), skuteczność, błędy w 7 dni, ostatnia nauka, stan zestawu. Filtr: ćwiczone (domyślnie), wszystko, do powtórki, odświeżyć, opanowane, nie ćwiczone.
- Stan zestawu: **opanowany** — ≥ 80% pytań na poziomie ≥ 3 i ≤ 20% błędów w ostatnim tygodniu; **warto odświeżyć** — opanowany, ale nie ćwiczony od 21 dni; **do powtórki** — ćwiczony, ale nie spełnia progu; **nie ćwiczony**. Obszar i temat pokazują, ile zestawów jest w każdym stanie.
- „Pytania do powtórki”: do 40 pytań z błędami poniżej poziomu 3, najsłabsze na górze (pytanie z miniaturą obrazka, dobra odpowiedź, zestaw, błędy/dobre, poziom).
- „Testy”: ostatnie 15 testów z wynikiem.
Liczone są tylko pytania, które są teraz w materiale (po edycji zestawu stare pytania nie zaniżają wyniku). Kolory stanu zawsze z ikoną i podpisem.

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica: „rejestrowanie statystyk dla każdego ucznia per cały materiał, wyraźne tabele/wykresy w panelu rodzica, który materiał już jest dobrze opanowany, a który należy jeszcze powtarzać”

### R-51

**Kilku uczniów**

- Obszar: Platforma (uczeń, rodzic, serwer)
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Każdy uczeń ma osobne cele (jeden bieżący cel na obszar — dla każdego ucznia osobno), postęp, odpowiedzi, poznane pytania, testy i statystyki.
- **Ekran startowy:** urządzenie pamięta wybranego ucznia. Gdy uczniów jest kilku i urządzenie nikogo nie pamięta — „Kto się dziś uczy?” z kafelkami uczniów i „➕ Jestem tu nowy / nowa” (podaje imię, powstaje nowy uczeń). Link „To nie ja — zmień ucznia”. Pierwsze uruchomienie po instalacji — jak w R-49 (imię dla ucznia z instalacji); gdy uczeń jest jeden — wybrany od razu.
- **Imiona:** same litery, do 30 znaków, bez powtórzeń (bez względu na wielkość liter) — przy powtórce aplikacja prosi o wybór z listy. Najwyżej 20 uczniów.
- **Panel rodzica:** wybór ucznia w nagłówku — dotyczy zakładek Cele i Statystyki („Nowy cel dla: Ola”, „Cele: Ola”); domyślnie pierwszy uczeń, panel pamięta ostatni wybór. Sekcja „Uczniowie”: dodaj, zmień imię, usuń (z potwierdzeniem; usuwa też cele, postęp, odpowiedzi i testy ucznia; jedynego ucznia nie można usunąć).
- **Serwer:** uczeń w nagłówku `X-Student` (bez nagłówka — uczeń 1, zgodność ze starszą wersją). `GET/POST /api/students`, `PUT /api/students/{id}` (publiczne), `DELETE /api/students/{id}` (rodzic), `GET /api/goals?student=N`, `POST /api/goals` z `studentId`. Nieznany uczeń → 404, aplikacja pokazuje wybór ucznia.
- **Offline:** pamięć podręczna osobno dla każdego ucznia; odpowiedź w kolejce zapamiętuje ucznia i jest wysyłana w jego imieniu, nawet jeśli w międzyczasie na urządzeniu wybrano innego. Odpowiedzi usuniętego ucznia są przyjmowane i pomijane (kolejka się nie zatyka). Ustawienia aplikacji „Cechy podzielności” osobno dla każdego ucznia.

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica: „zmieniłem imię na innego ucznia i nie ma podziału na różnych uczniów w aplikacji, należy to dorobić”

### R-52

**Zadania logiczne jak w testach Mensa**

- Obszar: Logika (nowy obszar materiału)
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Obszar „Logika” z czterema tematami (aplikacja „Ćwicz”) i 7 zestawami, razem 139 zadań:
- **Figury:** matryce 3×3 (23 zadania: liczba figur, kształt, wypełnienie, obroty strzałek) i ciągi figur „co dalej?” (12). Każda błędna odpowiedź różni się od dobrej jedną cechą.
- **Liczby i litery:** ciągi liczbowe (24: arytmetyczne, mnożenie, kwadraty, sześciany, Fibonacci, liczby pierwsze, ciągi przeplatane) oraz ciągi liter i szyfry (14).
- **Słowa:** analogie „A ma się do B tak jak C do …” (22) i „Co nie pasuje?” (20).
- **Zagadki logiczne** (24): kolejność, wnioskowanie, „kto kłamie”, zadania z haczykiem (ślimak, skarpetki, maszyny).

Każde zadanie ma podpowiedź z rozumowaniem, którą uczeń widzi po błędzie.

Znaczniki rysowane w przeglądarce (bez plików obrazków):
- `[matryca a b c / d e f / g h ?]` — matryca 3×3;
- `[ciag a b c ?]` — ciąg figur;
- `[figura kod]` — figura jako odpowiedź, wyświetlana w siatce 2×2.

Kod figury to kształt, liczba i wypełnienie:
- kształt: `o` koło, `s` kwadrat, `t` trójkąt, `d` romb, `x` gwiazdka;
- liczba: od 1 do 4;
- wypełnienie: `f` pełne, `e` puste, `h` szare.

Na przykład `t3e` to trzy puste trójkąty, a `aNf` to pełna strzałka w górę (kierunki strzałek: `aN`, `aE`, `aS`, `aW`).

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica: „Dorzuć do apki materiał pozwalający ćwiczyć testy na inteligencję, logiczne itp., tematyka Mensa”

### R-53

**Przerwana runda wraca w tym samym miejscu**

- Obszar: Nauka (aplikacja „Ćwicz”)
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Postęp pojedynczych pytań (poziom, „poznane”) od początku zapisuje się na serwerze po każdej odpowiedzi, a bez internetu czeka w kolejce. Dodatkowo urządzenie pamięta stan bieżącej rundy w trybie nauki, osobno dla każdego ucznia i celu:
- które pytania są w rundzie;
- ile razy pod rząd każde z nich zostało zaliczone;
- miejsce w etapie „Poznaj”;
- liczniki odpowiedzi i pomyłek.

Stan zapisuje się po każdej odpowiedzi i każdym kroku „Poznaj”. Po zamknięciu aplikacji, odświeżeniu strony albo wyjściu na start uczeń wraca do tej samej rundy i widzi komunikat „↩️ Wracasz do przerwanej rundy: zaliczone X z 8 pytań”.

Zapamiętana runda jest pomijana i usuwana, gdy:
- runda została ukończona;
- minęło 14 dni;
- materiał celu się zmienił (pytania zniknęły z zestawów).

Test (tryb sprawdzania) nie jest wznawiany (zmienione w R-66).

Historia:
- 2026-12-06: utworzone i zrobione na prośbę rodzica: „przy wielu zdaniach i powtórzeniach dobrze byłoby zachować postęp”
- 2026-12-09: stan rundy zapisywany też na serwerze, więc runda wraca również na innym urządzeniu (R-66)

### R-54

**Cel ustawiany suwakami; próg opanowania i wymóg nauki przed testem w celu**

- Obszar: Rodzic (panel `/admin`, formularz celu)
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Wszystkie wartości liczbowe celu rodzic ustawia **suwakami** z widoczną bieżącą wartością (bez wpisywania liczb):
- **Ile pytań** — od 1 do liczby pytań w zaznaczonych zestawach; suwak do końca = wszystkie;
- **Zaliczenie pytania: ile razy pod rząd** (`need`) — 1–10, domyślnie 3;
- **Opanowane od poziomu** — 1–5, domyślnie 3: od którego poziomu (R-19) pytanie liczy się jako opanowane we wskaźniku celu; nazwa wskaźnika pokazuje wybrany poziom;
- **Najwięcej prób wymowy** (R-27) — 1–10, gdy wymowa jest wymagana; także na liście celów;
- **progi wskaźników** (R-37) — opanowane, przećwiczone, wynik testu, odsetek błędów: 0–100% co 5; dni ćwiczeń: 1–30. Wyłączony wskaźnik ma wyszarzony suwak.

Przy ustawianiu celu rodzic decyduje też o **wymogu nauki przed testem** (R-39): pole „Najpierw cały materiał w trybie nauki, potem test”, domyślnie włączone. Wyłączone: „Zrób test” jest dostępny od razu.

Formularz jest podzielony na „Jak uczeń ćwiczy” i „Kiedy cel jest osiągnięty”. Każda funkcja i każdy wskaźnik ma osobną ramkę:
- tytuł w formie prostego pytania (np. „Kiedy pytanie jest opanowane”),
- suwak z wartością,
- zdanie pod suwakiem, które na bieżąco mówi, co znaczy ustawienie, na liczbach z zaznaczonego materiału (np. „Co najmniej 80% pytań (10 z 12) ma 4 gwiazdki lub więcej”),
- ramkę **„Jak to działa”** w innym kolorze (żółtym), z krótkim wyjaśnieniem i przykładem.
Poziom opanowania jest pokazywany jako gwiazdki ★★★★☆ (dobra odpowiedź +1 ★, błąd −2 ★) — w formularzu, na liście celów, we wskaźniku na ekranie ucznia i w statystykach.

Serwer sprawdza zakresy (poziom 1–5, progi procentowe 0–100, dni 1–60). Statystyki ucznia (R-50) nadal liczą „opanowane” od poziomu 3. Dane: kolumny `goal.mastered_level` i `goal.learn_first` (A-02), w istniejącej bazie dodawane przy starcie serwera.

Historia:
- 2026-12-07: utworzone i zrobione na prośbę rodzica: „to musi być ustawiane suwakami, ilość prób 3/5 jest aktualnie na sztywno, wymóg nauki przed testem też ustawiany w trakcie ustawiania celu, ilość powtórzeń itp. również”
- 2026-12-07: przeprojektowane na prośbę rodzica: „poziom ≥4 z 5 co najmniej, potem suwak — to jest zaciemnione, trzeba to przeprojektować, żeby dziecko zrozumiało; w ramce innym kolorem opis, jak działa każdy ficzer” — ramki funkcji, zdania „co to znaczy”, ramki „Jak to działa”, gwiazdki zamiast „poziomu”
- 2026-12-10: nazwa celu układa się z zaznaczenia (R-68)

### R-55

**Kolejność pytań i długość rundy oraz testu w celu**

- Obszar: Rodzic (formularz celu) / Nauka (aplikacja „Ćwicz”)
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Rodzic ustawia w celu (wcześniej było to na stałe w aplikacji):
- **kolejność w nauce:**
  - „po kolei” — nowe pytania jak w materiale, w rundzie na zmianę 1, 2, 3… i od nowa;
  - „nowe po kolei, w rundzie losowo” — domyślnie, dotychczasowe zachowanie;
  - „losowo” — nowe pytania losowane, w rundzie losowo;
- **ile pytań w rundzie nauki:** suwak 2–30, domyślnie 8;
- **ile pytań w teście:** suwak od 1 do liczby pytań celu, do końca = wszystkie; domyślnie 10;
- **kolejność w teście:** losowo (domyślnie) albo po kolei jak w materiale.

Każda opcja ma ramkę z opisem „co to znaczy” i „Jak to działa” (jak w R-54). Dotyczy aplikacji „Ćwicz”; podzielność ma własne zasady (R-31, R-32). Dane: `goal.options` (JSON, A-02).

Historia:
- 2026-12-07: utworzone i zrobione na prośbę rodzica: „a gdzie jest ustawiana kolejność podczas nauki i testu”
- 2026-12-10: suwak rundy do 30 (był do 20), po zgłoszeniu rodzica, że celu z 24 pytaniami nie da się przerobić w jednej rundzie

### R-56

**Sposób odpowiadania i zasady sprawdzania wpisanej odpowiedzi w celu**

- Obszar: Rodzic (formularz celu) / Zadania (aplikacja „Ćwicz”)
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Rodzic ustawia w celu, jak uczeń odpowiada (rozszerza R-10):
- **w nauce:** „najpierw wybór z listy, potem wpisywanie” (domyślnie; wpisywanie od N gwiazdek, suwak 1–5, domyślnie 2), „zawsze wybór”, „zawsze wpisywanie”;
- **w teście:** „na zmianę, losowo” (domyślnie), „zawsze wybór”, „zawsze wpisywanie”.

Pytania ze słuchaniem i z obrazkami jako odpowiedziami zawsze mają wybór. Pytania bez błędnych odpowiedzi w materiale dostają do wyboru odpowiedzi innych pytań z tego samego zestawu (wpisywanie tylko, gdy nie ma z czego wybrać).

Zasady sprawdzania wpisanej odpowiedzi, każda do włączenia lub wyłączenia:
- wielkie i małe litery bez znaczenia (domyślnie tak);
- kropka, znak zapytania itp. na końcu bez znaczenia (domyślnie tak);
- bez polskich liter też dobrze (domyślnie tak, z pokazaniem poprawnej pisowni);
- jedna literówka dozwolona w słowach od 4 liter (domyślnie nie, z pokazaniem poprawnej pisowni).

Zawsze bez znaczenia: dodatkowe odstępy, rodzaj apostrofu, zapis liczb (2 500 = 2500, 1,5 = 1.5) i godzin (3:15 = 3.15). Gdy odpowiedź odrzuciła tylko wyłączona zasada, uczeń dostaje podpowiedź, np. „Prawie! Zwróć uwagę na wielkie i małe litery”. Dane: `goal.options` (JSON, A-02).

Historia:
- 2026-12-07: utworzone i zrobione na prośbę rodzica: „wpisywanie odpowiedzi powinno być konfigurowalną opcją (+kryteria porównawcze, duża litera itp.)”
- 2026-12-11: poprawka po zgłoszeniu rodzica „zaznaczam wybór, a nadal jest wpisywanie”: pytanie bez błędnych odpowiedzi w materiale (słówka, pytania odwrotne) dostaje do wyboru odpowiedzi innych pytań z tego samego zestawu w tę samą stronę (bez tych, które też byłyby dobre; gdy zestaw ma jedno pytanie — z całego celu). Tak samo serwer, „Ćwicz” i apka na Androida

### R-57

**Testy end-to-end w prawdziwej przeglądarce**

- Obszar: Technika
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Po każdej zmianie GitHub Actions uruchamia serwer w Dockerze i przechodzi najważniejsze scenariusze w przeglądarce telefonu (Playwright, Chromium), tak jak rodzic i uczeń:
1. rodzic loguje się i ustawia cel suwakami → uczeń podaje imię i widzi cel na starcie, test zablokowany;
2. uczeń przechodzi cały materiał w nauce → test się odblokowuje → wynik testu widać od razu na starcie i w statystykach rodzica;
3. rodzic wyłącza „wielkie litery bez znaczenia” → odpowiedź wielkimi literami jest odrzucona z podpowiedzią „Prawie!”, poprawka przechodzi.

Test zakończony błędem blokuje scalenie zmian. Testy leżą w `e2e/`; lokalnie: `npm install`, `npx playwright install chromium`, `npm test` (serwer na `localhost:8080`). Aplikacja „Ćwicz” oznacza pytanie na ekranie atrybutem `data-item`, żeby test wiedział, jaka jest dobra odpowiedź.

Historia:
- 2026-12-07: utworzone, zatwierdzone i zrobione (krok 1 planu frontendu z rozmowy z rodzicem: „Czy to już czas pomyśleć o frameworku na frontendzie?”)

### R-58

**Wspólne moduły frontendu i sprawdzanie typów bez kompilacji**

- Obszar: Technika
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Powtarzana logika trafia do modułów ES w `apps/wspolne/`, wczytywanych przez przeglądarkę bez budowania:
- `ui.js` — `esc`, gwiazdki, odmiana (pytanie/pytania/pytań), formaty;
- `api.js` — wywołania serwera z typami w JSDoc.

Pliki JS mają `// @ts-check`, a CI uruchamia `tsc --noEmit`. Aplikacje Sebastiana zostają w czystym JS i działają offline (R-16).

Historia:
- 2026-12-07: utworzone i zatwierdzone (krok 2 planu frontendu)
- 2026-12-07: zrobione — `apps/wspolne/ui.js` (`$`, `esc`, gwiazdki, `odmiana`/`ile` z poprawną odmianą: 2 pytania, 5 pytań, 22 pytania; `czesc`), `apps/wspolne/api.js` (typy danych z serwera w JSDoc, domyślne ustawienia celu, `adminApi` z CSRF); `sync.js` z typami. Ekran startowy, „Ćwicz” i panel rodzica wczytują je jako moduły ES (`<script type="module">`). CI: `tsc -p jsconfig.json` przed testami R-57. Aplikacje offline (angielski, podzielność, tabliczka, he-she-it) bez zmian — z pliku moduły się nie wczytują

### R-59

**Panel rodzica na komponentach (Preact + htm, bez budowania)**

- Obszar: Technika / Rodzic
- Priorytet: POWINNA
- Etap: E2
- Status: zatwierdzone

Panel rodzica przechodzi na komponenty Preact + htm. Biblioteka (ok. 10 KB) leży w repozytorium, bez npm i bez kroku budowania; malinka dalej serwuje zwykłe pliki. Komponenty: `Suwak`, `Ramka` (tytuł, kontrolka, zdanie „co to znaczy”, „Jak to działa”, R-54), `FormularzCelu`, `ListaCelow`, `Statystyki`, `Materiał`. Stan formularza jest w jednym obiekcie, a opisy liczą się z niego same.

Przenoszenie stopniowo, po jednej zakładce. Każda zakładka musi przejść testy R-57. Aplikacje Sebastiana zostają bez zmian.

Wybór (zamiast Thymeleaf + htmx): formularz celu zmienia opisy przy każdym ruchu suwaka; z htmx byłoby to zapytanie do Raspberry Pi 2 przy każdym ruchu.

Historia:
- 2026-12-07: utworzone i zatwierdzone (krok 3 planu frontendu)
- 2026-12-07: w toku — biblioteka `apps/wspolne/vendor/preact-htm.js` (htm 3.1.1 „standalone”: Preact + hooks + htm, 13 KB, licencje obok); zakładka 1/4: formularz celu → `admin/formularz-celu.js` (komponenty `Ramka`, `Suwak`, `Wybor`, `Pole`, `FormularzCelu`), te same identyfikatory pól, testy R-57 bez zmian. Dalej: lista celów, statystyki, materiał

### R-60

**Jedno źródło zasad celu: zakresy i wartości domyślne z serwera**

- Obszar: Technika
- Priorytet: POWINNA
- Etap: E2
- Status: zatwierdzone

Zakresy i wartości domyślne ustawień celu (suwaki, gwiazdki, opcje R-54–R-56) są zdefiniowane raz, w Javie, i udostępniane pod `GET /api/goal-schema`. Panel rodzica buduje z nich formularz; walidacja zostaje na serwerze. Znika druga kopia tych samych liczb w JS.

Historia:
- 2026-12-07: utworzone i zatwierdzone (krok 4 planu frontendu)

### R-61

**Samouczki: kategorie i wgrywanie (rodzic)**

- Obszar: Scratch / Rodzic
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

W panelu rodzica jest zakładka „Samouczki”. Kategorie (np. Pętle, Listy, Gra w duszki) mają ikonkę (emoji) i kolejność ustawianą strzałkami ↑↓. Każdy samouczek ma:
- tytuł, opis dla ucznia, poziom ★–★★★ i miejsce w kolejności w kategorii;
- instrukcję: PDF, obrazki (PNG, JPG, WEBP, GIF) albo film MP4 — jeden lub kilka plików;
- projekt startowy `.sb3` (opcjonalnie);
- rozwiązanie `.sb3` (opcjonalnie) — uczeń go nie widzi (po „zrobione”: R-63);
- przełącznik „ukryty” (szkic widzi tylko rodzic); nowy samouczek jest domyślnie ukryty, przycisk „Pokaż Sebastianowi” go odkrywa;
- przełącznik „wymaga projektu do sprawdzenia” (działa z R-64).

Pliki wgrywane z paskiem postępu; usunięcie samouczka usuwa jego pliki; kategorię z samouczkami trzeba najpierw opróżnić. API: `/api/samouczki/**` (zapis tylko rodzic).

Historia:
- 2026-12-08: utworzone, zatwierdzone i zrobione na prośbę rodzica: „przygotowujemy Sebastianowi samouczki do nauki programowania w Scratchu… coś na wzór portalu, gdzie będę mógł mu te samouczki wgrywać, a on będzie mógł z danej kategorii pobrać samouczek, np. nauka pętli, list, gra w duszki”

### R-62

**Samouczki: przeglądanie i pobieranie (uczeń)**

- Obszar: Scratch / Uczeń
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Na ekranie startowym jest kafelek „Scratch — samouczki” (widać go, gdy rodzic pokazał choć jeden samouczek). Aplikacja `apps/scratch/`:
- kategorie jako kafelki z ikonką i liczbą samouczków;
- w kategorii lista samouczków po kolei, z numerem, poziomem ★ i początkiem opisu;
- w samouczku: opis, instrukcja (PDF otwierany w nowej karcie, obrazki i film na stronie), przycisk „Pobierz” projektu startowego i podpowiedź, jak otworzyć plik w Scratchu na komputerze („Plik → Wczytaj z komputera”) i w aplikacji na tablecie („Plik → Wczytaj z urządzenia”).

Uczeń nie widzi ukrytych samouczków ani rozwiązań (serwer zwraca 404). Bez serwera (GitHub Pages, plik) aplikacja mówi, że samouczki są na domowym serwerze. Sprawdzane testem end-to-end (R-57).

Historia:
- 2026-12-08: utworzone, zatwierdzone i zrobione (jak R-61); Sebastian programuje w Scratchu na komputerze i w aplikacji na tablecie

### R-63

**Kolejność samouczków i „zrobione”**

- Obszar: Scratch
- Priorytet: MUSI
- Etap: E2
- Status: zatwierdzone

Samouczki w kategorii idą po kolei: następny odblokowuje się 🔓 po zrobieniu poprzedniego. Rodzic może wyłączyć kolejność dla kategorii (pole „Po kolei” już jest w panelu). Samouczek bez wymogu projektu uczeń oznacza jako zrobiony sam; po zrobieniu widzi rozwiązanie. Rodzic widzi w panelu postęp każdej kategorii i datę zrobienia. Postęp jest osobny dla każdego ucznia (R-51).

Historia:
- 2026-12-08: utworzone i zatwierdzone (jak R-61)

### R-64

**Projekty ucznia do sprawdzenia przez rodzica**

- Obszar: Scratch
- Priorytet: MUSI
- Etap: E2
- Status: zatwierdzone

Przy samouczku z wymogiem projektu uczeń wgrywa swój `.sb3`. Stany: „wysłany” → rodzic pobiera i sprawdza → „zaliczony” (samouczek zrobiony, odblokowuje następny) albo „do poprawy” z komentarzem. Uczeń widzi komentarz i wysyła poprawioną wersję; poprzednie wersje zostają na serwerze.

Historia:
- 2026-12-08: utworzone i zatwierdzone (jak R-61)

### R-65

**Pliki samouczków na malince: typy, limity, kopia zapasowa**

- Obszar: Scratch / Technika
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Pliki leżą na SSD w wolumenie Dockera (`/data/samouczki`, zmienna `TUTORIALS_DIR`) pod losową nazwą; oryginalna nazwa wraca przy pobieraniu. Dozwolone typy i limity: PDF i `.sb3` do 50 MB, PNG/JPG/WEBP/GIF do 10 MB, MP4 do 300 MB. Serwer sprawdza początek pliku (np. „%PDF”, ZIP dla `.sb3`), więc pod zmienioną nazwą nie przejdzie inny plik. PDF, obrazki i filmy otwierają się w przeglądarce (z przewijaniem filmu), `.sb3` się pobiera. Nginx na malince: `client_max_body_size 300m;`. Kopia zapasowa bazy razem z plikami: `SERWER.md`, punkt 6.4.

Historia:
- 2026-12-08: utworzone, zatwierdzone i zrobione (jak R-61)

### R-66

**Dokończenie przerwanego testu i rundy na innym urządzeniu**

- Obszar: Nauka (aplikacja „Ćwicz”)
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Stan przerwanej rundy nauki (R-53) i przerwanego testu zapisuje serwer, osobno dla każdego ucznia i celu (`/api/wznowienie`); przeglądarka trzyma kopię na wypadek braku sieci. Dzięki temu np. test zaczęty na tablecie można dokończyć na komputerze.

Zasady wznowienia testu (żeby wynik nadal mówił, co uczeń umie):
- tylko w tym samym dniu, w którym test był przerwany (do północy);
- przerwany test **przepada**, gdy uczeń w międzyczasie otworzy tryb nauki tego celu na dowolnym urządzeniu, bo nauka pokazuje odpowiedzi;
- te same pytania w tej samej kolejności; pytania już odpowiedziane nie wracają;
- przy wznowieniu uczeń widzi postęp, nie wynik: „↩️ Dokończ test: 6 z 10 pytań za tobą…”; wynik dopiero na końcu, jak dotąd; informacja „dobrze/źle” po każdym pytaniu zostaje;
- ekran startowy zamiast „Zrób test” pokazuje „↩️ Dokończ test (6 z 10)”.

Po wygaśnięciu albo nauce uczeń zaczyna nowy test; postęp pytań (gwiazdki) jest i tak zapisany na serwerze. Rodzic widzi w statystykach tylko zakończone testy. Runda nauki wraca na każdym urządzeniu bez dodatkowych ograniczeń (14 dni, jak w R-53). Z siecią o teście decyduje serwer, bez sieci — kopia z danego urządzenia.

Historia:
- 2026-12-09: utworzone i zrobione na prośbę rodzica: „czy przerwanie testu na tablecie i kontynuacja na kompie jest możliwa”; zasady (tylko ten sam dzień, nauka kasuje test, postęp zamiast wyniku) zaproponowane jako dobra praktyka i zatwierdzone
- 2026-12-10: poprawka (1.16.1) po zgłoszeniu „zrobił 2 rundy, zaliczyła się jedna”: po dokończeniu wznowionej rundy „Następna runda” wczytywała tę samą rundę z nieaktualnej kopii stanu z serwera; test end-to-end w wznowienie.spec.js
- 2026-12-10: poprawka (1.16.1) znaleziona przez test end-to-end: zapisy stanu rundy szły na serwer równolegle, więc „wyczyść” albo starszy zapis mógł dojść po nowszym i runda nie wracała na innym urządzeniu; teraz zapisy idą po kolei, a pusty stan nie jest kasowany

### R-67

**Data i czas: uczeń ustawia wskazówki zegara**

- Obszar: Matematyka (aplikacja „Ćwicz”, temat „Data i czas”)
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Odwrotność „Która godzina?” (R-41): uczeń dostaje godzinę i sam ustawia ją wskazówkami na tarczy.
- Znacznik w pytaniu: `[ustaw]` — zegar startuje od 12:00; `[ustaw 8:20]` — w pytaniu jest zegar „jest teraz” (8:20) i od tej godziny startuje zegar do ustawiania.
- Ustawianie: przeciąganie wskazówek palcem lub myszą (duża co 5 min, mała co godzinę; duża przesunięta przez 12 przesuwa małą o godzinę, jak w prawdziwym zegarze) albo przyciski „−1 h”, „+1 h”, „−5 min”, „+5 min”, potem „Sprawdź ✓”. Gdy odpowiedź lub start nie jest pełnymi 5 minutami, krok dużej wskazówki to 1 min.
- Na tarczy nie ma zapisu cyfrowego — uczeń musi odczytać wskazówki sam.
- Sprawdzanie: tarcza jest 12-godzinna, więc 4:20 = 16:20, a 12:35 = 0:35.
- Pytania tego typu zawsze odpowiada się zegarem, niezależnie od sposobu odpowiadania ustawionego w celu (R-56).
- „Poznaj” (R-39) pokazuje poprawną godzinę na tarczy. Po błędzie w nauce: poprawna godzina, mały zegar z poprawnym ustawieniem, godzina, którą ustawił uczeń, i podpowiedź; uczeń poprawia wskazówki, aż będzie dobrze (R-08). W teście — „Źle”, poprawny zegar i dalej.

Zestaw „Ustaw zegar: godzina i za ile” (`cz-ustaw`, 24 pytania):
- ustaw podaną godzinę (3:00, 7:45, 10:35 …),
- ustaw słownie i z zapisu 24-godzinnego („wpół do piątej”, „za kwadrans siódmą”, 16:20, 21:40),
- różnica czasu: „Jest godzina jak na zegarze. Ustaw wskazówki na godzinę za 2 h 30 min” oraz „… która była 45 min temu”, także przez pełną godzinę i przez 12.

Rodzic może pisać własne pytania tym znacznikiem (opis w panelu: Materiał → Obrazki i rysunki w pytaniach), np. `[ustaw 9:15] Lekcja trwa 45 min. Ustaw, o której się skończy. = 10:00`.

Historia:
- 2026-12-09: utworzone i zrobione na prośbę rodzica: „dodaj wariant testu data czas, gdzie uczeń musi ustawić wskazówki na zegarze na konkretny czas lub na różnicę, np. za 2 h i 30 min”
- 2026-12-10: poprawka po zgłoszeniu rodzica „po poprawnej odpowiedzi tu się nic nie zmienia”: na telefonie wynik i „Dalej →” były pod dużym zegarem, poza ekranem — teraz strona sama do nich przewija (dotyczy wszystkich pytań w „Ćwicz”)

### R-68

**Nazwa celu układa się z zaznaczenia**

- Obszar: Rodzic (panel `/admin`, formularz celu, R-54)
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

Pole „Nazwa celu” wypełnia się samo z tego, co rodzic zaznaczy:
- jeden zestaw → nazwa zestawu, np. „Ustaw zegar: godzina i za ile”;
- wszystkie zestawy tematu (co najmniej 2) → nazwa tematu, np. „Data i czas”;
- kilka → nazwy po przecinku; gdy wyjdzie dłużej niż 70 znaków → pierwsza część i „+ 4 zestawy”;
- z terminem (data sprawdzianu) → na końcu „ (do 15.12)”.

Gdy rodzic zacznie pisać, jego nazwa zostaje i nie zmienia się przy dalszym zaznaczaniu; link „Ułóż z zaznaczenia” wraca do nazwy automatycznej. Puste pole przy zapisie = nazwa z zaznaczenia. Pod polem krótka informacja, skąd jest nazwa.

Historia:
- 2026-12-10: utworzone i zrobione na prośbę rodzica: „nazwa celu może być jakoś inicjalnie składana z tego, co zaznaczę”

### R-69

**Efekty dźwiękowe przy dobrej i złej odpowiedzi**

- Obszar: Rodzic (panel `/admin`, formularz celu, R-54) i Uczeń („Ćwicz”, „Cechy podzielności” w celu)
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

W ustawieniach celu rodzic włącza lub wyłącza krótkie efekty dźwiękowe po odpowiedzi ucznia: przy dobrej dwa jasne tony w górę, przy złej dwa niskie w dół. **Domyślnie włączone** — także w celach ustawionych wcześniej. Dźwięk gra w nauce i w teście, również przy poprawce po błędzie. W „Cechach podzielności” otwartych z celu wyłączone dźwięki wyłączają też przycisk „🔊 Dźwięk” (napis „Bez dźwięków (ustawienie rodzica)”); gdy rodzic je zostawi, uczeń nadal może wyciszyć urządzenie przyciskiem. Ustawienie zapisuje serwer w opcjach celu (`options.sounds`).

Historia:
- 2026-12-10: utworzone i zrobione na prośbę rodzica: „admin w konfiguracji testu może włączyć efekty dźwiękowe dla dobrej i złej odpowiedzi. Domyślnie włączone”

### R-70

**Cel z pytań wg trudności 1–100 z wybranych tematów obszaru**

- Obszar: Rodzic (panel `/admin`, formularz celu, R-54) i materiał w bazie (A-02)
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Każde pytanie w bazie ma trudność od 1 (bardzo łatwe) do 100 (bardzo trudne). Słownie: 1–10 bardzo łatwe, 11–25 łatwe, 26–45 średnie, 46–65 trudniejsze, 66–85 trudne, 86–100 bardzo trudne.

1. **Skąd trudność.** Na start to ocena Claude dla każdej linijki materiału startowego (`seed/trudnosc.json`; tabliczka mnożenia wg reguły: trudniejsze czynniki 6–9, kwadraty łatwiejsze). Pytanie odwrotne (np. „cat → kot”) jest o 10 łatwiejsze, najmniej 1. Ocena leży w osobnej tabeli `item_difficulty`, więc zostaje po edycji zestawu; nowe pytania rodzica bez oceny liczą się jako 50. Ocenę można zmienić przez `PUT /api/sets/{id}/trudnosc` (tylko rodzic).
2. **Korekta wynikami.** Trudność = średnia ważona oceny (waga jak 10 odpowiedzi) i odsetka błędów wszystkich uczniów (0% błędów = 1, 100% = 100, waga = liczba odpowiedzi). Przykład: ocena 8 i 10 złych odpowiedzi → (8·10 + 100·10) / 20 = 54.
3. **Formularz celu.** Przy obszarze z pytaniami rodzic wybiera „Zaznaczam zestawy” albo „Pytania wg trudności”. W drugim trybie: dwa suwaki „od” i „do” (domyślnie 1–10, „do” nie mniejsze niż „od”), tematy obszaru — **domyślnie wszystkie**, można odznaczyć — z liczbą pasujących pytań przy każdym, podgląd „Pasuje N pytań…” i do 6 przykładowych pytań z przedziału. Nazwa celu układa się sama, np. „Angielski: bardzo łatwe (1–10)” (R-68). Podzielność (reguły zamiast pytań) nie bierze udziału.
4. **Cel.** Lista pytań jest ustalana przy zapisie i potem się nie zmienia (zmiana trudności nie przesuwa pytań między celami); kolejność od najłatwiejszych. Suwak „Ile pytań” losuje z tej listy podzbiór i zachowuje kolejność. Pozostałe ustawienia celu bez zmian. Lista celów pokazuje „trudność X–Y (od najłatwiejszych)”.
5. **Błędy.** Przedział spoza 1–100 albo „od” > „do”, temat spoza obszaru i brak pasujących pytań → komunikat, cel nie powstaje.

Historia:
- 2026-12-10: utworzone i zrobione na prośbę rodzica: „czy mogę automatycznie poprosić o ułożenie celu z pytań na poziomie trudności 1 (bardzo łatwe) w skali od 1 do 100 z kategorii domyślnie wszystkich lub wrzucam kategorie do zbioru tych, które będą wzięte pod uwagę”; rodzic wybrał: ocena Claude + korekta wynikami, tematy w jednym obszarze, przedział od–do

### R-71

**Cała funkcjonalność przez REST API**

- Obszar: System (serwer, `/api`), wszystkie aplikacje
- Priorytet: POWINNA
- Etap: E2
- Status: w toku (etap 1 zrobiony)

Wszystko, co robią aplikacje i panel rodzica, ma być dostępne przez REST API, żeby mógł z niego korzystać inny klient (np. aplikacja na telefon, konsola) i automatyzacja (skrypty, Claude). Logikę nauki liczy serwer.

1. **Nauka i test na serwerze** (`/api/nauka/{cel}`): `POST …/start?tryb=nauka|test`, `GET …` (bieżący ekran), `POST …/odpowiedz` z `{"odpowiedz": "…"}`, `POST …/dalej`, `DELETE …` (przerwij). Ekrany: `poznaj`, `pytanie`, `wynik`, `koniec`, `brak`. Zasady jak w „Ćwicz”: runda z niepoznanych (najpierw „Poznaj”), potem najsłabsze; zaliczenie po `need` dobrych z rzędu; błąd → poprawka od razu (nie liczy się) i powrót pytania po kilku innych; sposób odpowiadania z celu (wybór z opcjami, wpisywanie, zegar); sprawdzanie odpowiedzi z opcjami celu (R-56); test zablokowany do poznania puli (R-39), bez poprawki, wynik w %; zapis zdarzeń, „poznane”, gwiazdek i sesji jak z przeglądarki. Stan rundy i testu w tym samym formacie co w przeglądarce (R-53, R-66) — można zacząć w API i dokończyć w aplikacji. Wymowy (R-27) API nie sprawdza.
2. **Brakujące operacje na danych**: zmiana celu (`PUT /api/goals/{id}`, te same zasady co tworzenie, przerwana runda przepada), usunięcie celu (`DELETE /api/goals/{id}`, postęp zostaje), usunięcie zestawu (`DELETE /api/sets/{id}`; nie generowanego i nie z aktywnego celu; zestaw startowy wraca przy starcie serwera).
3. **Dostęp**: rodzic — HTTP Basic (login i hasło administratora, bez CSRF) albo sesja z panelu; uczeń — bez logowania, nagłówek `X-Student`.
4. **Opis API**: OpenAPI pod `/api/docs/openapi.json`, Swagger UI pod `/api/docs`.
5. **Etap 2** (do zrobienia): aplikacja „Ćwicz” w przeglądarce korzysta z silnika na serwerze; tryb bez sieci (R-36) do ustalenia z rodzicem.

Historia:
- 2026-12-10: utworzone na prośbę rodzica: „cała funkcjonalność apki powinna być dostępna przez restowe api”; rodzic wybrał: inny klient, automatyzacja i dokumentacja OpenAPI, logikę liczy serwer. Etap 1 zrobiony (punkty 1–4).

### R-72

**Wygląd „klocki i bloki” w aplikacjach ucznia**

- Obszar: Uczeń (ekran startowy i wszystkie aplikacje; panel rodzica bez zmian)
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

Tło i wygląd w klimacie gier z klockami i budowania z bloków, które lubi Sebastian: niebo z kanciastymi, pikselowymi chmurami (w nocy — granatowe niebo z gwiazdami), na dole ekranu pas trawy i ziemi z pikselowych bloków, karty jak płaskie klocki z rzędem wypustek u góry, zielone przyciski z wypustkami i kanciastymi rogami. Wszystkie grafiki są własne (SVG w kodzie) — bez logo, nazw i postaci z gier ani zestawów klocków. Jeden wspólny arkusz `apps/wspolne/motyw.css`, dołączany do każdej aplikacji ucznia (także w instalacji na Windows). Treść przewija się nad ziemią, nic nie zasłania przycisków.

Historia:
- 2026-12-10: utworzone i zrobione na prośbę rodzica: „tło, warstwa wizualna u Sebka powinna mieć tematykę LEGO i Minecraft”
- 2026-12-11: motyw tylko u ucznia, który go ma — zob. R-79

### R-73

**Tokeny JWT dla skryptów, JWKS i laboratorium tokenów**

- Obszar: System (`/api/token`, `/.well-known/jwks.json`) i panel rodzica (🔐 Tokeny)
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

Cel praktyczny i edukacyjny (rodzic uczy się JOSE: JWS, JWT, JWKS — ćwiczenie 1 i 3 z planu nauki; JWE, SD-JWT i token ucznia później).

1. **Token**: `POST /api/token` (rodzic: HTTP Basic albo sesja panelu) → JWT podpisany ES256 (ECDSA P-256), ważny 15 min. Nagłówek `alg`, `typ=JWT`, `kid`; claimy `iss=nauka`, `aud=nauka-api`, `sub`, `role=ADMIN`, `iat`, `nbf`, `exp`, `jti`. Użycie: `Authorization: Bearer …` — bez sesji i CSRF.
2. **Weryfikacja** (Spring Security Resource Server + Nimbus): algorytm przypięty do ES256 (obrona przed `alg=none` i HS256 z kluczem publicznym), klucz tylko z naszego JWKS po `kid`, `typ` = JWT, dokładne `iss` i `aud`, wymagane `sub`, `exp`, `iat`, `jti`, `role`, czasy z tolerancją 60 s. Zły token → 401. Tokenem nie da się wziąć nowego tokena ani obrócić kluczy.
3. **Klucze**: EC P-256 w pliku JWK Set w wolumenie `/data/klucze` (nie w repozytorium, prawa tylko dla właściciela), `kid` = odcisk klucza (RFC 7638). `GET /.well-known/jwks.json` — same klucze publiczne. Rotacja (`POST /api/token/rotacja`): nowy klucz podpisuje, poprzedni jeszcze weryfikuje; po drugiej rotacji najstarszy znika.
4. **Laboratorium** (panel → 🔐 Tokeny, `/admin/tokeny.html`): token w trzech kolorach (nagłówek, ładunek, podpis), rozparsowany nagłówek i claimy z opisem każdego pola i czasami po ludzku, opis podpisu (64 bajty r‖s), weryfikacja krok po kroku z wyjaśnieniem każdego kroku i werdyktem dekodera Spring Security, gotowe ataki (podmieniona treść, `alg=none`, HS256 kluczem publicznym, obcy klucz, wygasły, zły `aud`) — widać, który krok je zatrzymuje, oraz JWKS z opisem pól i rotacją.

Historia:
- 2026-12-10: utworzone i zrobione na prośbę rodzica: „jak w ramach tego projektu mogę poćwiczyć z tokenami JWE, JWS, JWT”; „cel jest edukacyjny, więc dobrze, żeby w apce można było wszystko zobaczyć od środka i np. rozparsowane z opisami”

### R-74

**Moduły „IT dla taty”**

- Obszar: Materiał (nowy obszar „IT dla taty” w materiale startowym), „Ćwicz”
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

Materiał do nauki dla rodzica, ćwiczony tak samo jak materiał Sebastiana (cele, rundy, test, gwiazdki, statystyki). Obszar `it`, 5 tematów, w każdym 3 zestawy po 12 pytań — od podstaw do zaawansowanych (180 pytań):

1. **Docker** — obraz i kontener, polecenia, porty, wolumeny, compose; warstwy i cache, multi-stage, sieć, użytkownik nie-root; namespaces, cgroups, OverlayFS, obrazy wieloarchitekturowe, JVM a limity pamięci, PID 1, sekrety, digest.
2. **Spring i Spring Boot** — beany, DI, adnotacje web, ustawienia; transakcje i proxy, JdbcTemplate, auto-konfiguracja, profile, testy MockMvc; Spring Security: łańcuchy filtrów, CSRF, BCrypt, sesje, AOP, wątki wirtualne.
3. **JWT, JWS, JWE i SD-JWT** — budowa tokena i claimy; algorytmy, kid, alg=none, rotacja kluczy, Base64URL; JWE (alg/enc, ECDH-ES), nested JWT, SD-JWT (_sd, disclosure, sól, KB-JWT, cnf).
4. **OAuth 2.0 i OpenID Connect** — role, tokeny, scope, przepływy; PKCE, state, nonce, introspekcja, ID token; DPoP, PAR, rotacja refresh tokenów, OpenID4VCI i OpenID4VP, mTLS, FAPI 2.0, private_key_jwt, Token Exchange, acr.
5. **Technologie AI** — LLM, tokeny, kontekst, halucynacje, temperatura; embeddingi, RAG, bazy wektorowe, fine-tuning, kwantyzacja, tool calling, MCP; attention, Transformer, KV cache, MoE, RLHF, BPE, prompt injection, dekodowanie spekulatywne, LoRA, ewaluacja, agenci.

Każde pytanie ma 3 błędne odpowiedzi (do trybu „wybór”) i krótkie wyjaśnienie, często z przykładem z tej aplikacji; każde ma ocenę trudności (R-70: podstawy ok. 15–40, średni i przykłady konfiguracji ok. 42–70, zaawansowany ok. 70–95), więc cel można ułożyć wg trudności. Obszar widzi tylko uczeń z celem w tym obszarze (R-38) — rodzic dodaje siebie jako ucznia (R-51).

Historia:
- 2026-12-10: utworzone i zrobione na prośbę rodzica: „do nauki dla mnie dorzuć moduły o: 1. Docker, 2. Spring, 3. JWT, JWE, JWS itp., 4. OAuth i OpenID, 5. technologie AI”

### R-75

**Diagramy i przykłady konfiguracji w modułach IT**

- Obszar: Materiał (R-74), „Ćwicz”, aktualizacja materiału startowego
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

1. **Diagramy** (33 własne SVG w `apps/obrazy/it/`): obraz i kontenery, porty, wolumen, kontener a VM, warstwy i cache, multi-stage, sieć compose, namespaces i cgroups, OverlayFS; DI, droga żądania w Spring MVC, proxy i @Transactional, łańcuchy filtrów, CSRF; części JWS i JWE, czasy w tokenie, JWKS i kid, alg=none, rotacja kluczy, nested JWT, SD-JWT; role OAuth, Authorization Code z PKCE, ID a access token, wystawca–portfel–weryfikator; następny token, RAG, embeddingi, kwantyzacja, tool calling, attention, pętla agenta.
2. Diagram jest w **wyjaśnieniu** pytania (znacznik `[obraz …]` po średniku), więc widać go w „Poznaj” i po błędzie, ale nie zdradza odpowiedzi w pytaniu ani w teście. „Ćwicz” pokazuje obrazki w wyjaśnieniach.
3. **Przykłady konfiguracji**: nowe zestawy „Docker — przykłady konfiguracji” i „Spring — przykłady konfiguracji” (po 12 pytań) — w pytaniu obrazek z kodem (Dockerfile, compose.yaml, .dockerignore, docker run, application.properties, kod Javy), pytanie o to, co zrobi ta konfiguracja albo co jest w niej nie tak.
4. **Aktualizacja materiału startowego**: zestaw startowy, którego rodzic nie zmieniał (kolumna `item_set.seed_text` = treść z materiału startowego), dostaje przy starcie nową treść z nowej wersji aplikacji; zestawy zmienione przez rodzica zostają. Klucze pytań się nie zmieniają, więc postęp zostaje.

Historia:
- 2026-12-11: utworzone i zrobione na prośbę rodzica: „do tych testów dla taty dodaj obrazki, diagramy, grafiki tam, gdzie się da” oraz „przykłady konfiguracji Dockerfile, compose.yaml czy Spring”
- 2026-12-11: przegląd obrazków na prośbę rodzica: w 21 pytaniach IT (zestawy sn-podstawy, sn-sredni, sn-konfig, ht-podstawy, ht-zaawans, ht-konfig, rs-konfig, kt-podstawy, kt-pki, kt-zaawans, kt-konfig) diagram był dopisany bez „;” i trafiał do ostatniej błędnej odpowiedzi — przeniesiony do wyjaśnienia. Test `SeedImagesTest` pilnuje, że każdy obrazek z materiału istnieje (pliki, kraje na mapie Europy, kody figur, miejsca na planie) i że diagram nie trafia do odpowiedzi

### R-76

**Moduł IT „Sieci: DNS, proxy, TLS, WAF”**

- Obszar: Materiał (R-74), temat `it-sieci`
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

Cztery zestawy po 12 pytań (48): podstawy (DNS i rekordy A, AAAA, CNAME, TTL; forward i reverse proxy; HTTPS i TLS; WAF; load balancer; terminacja HTTPS), średni (VIP i VRRP, X-Forwarded-For i X-Forwarded-Proto, SNI, mTLS, ACME i Let's Encrypt, wildcard, L4 a L7, WAF w trybie detekcji, MX), zaawansowany (re-encryption, TLS passthrough, mTLS za proxy, zaufanie do X-Forwarded-For, anycast, DNSSEC, DoH, HSTS, TTL przy migracji, OCSP stapling, OWASP CRS, health check) oraz przykłady konfiguracji z kodem na obrazku (nginx: reverse proxy, mTLS, HSTS; etykiety Traefika; strefa DNS; curl z certyfikatem klienta; keepalived; ModSecurity; Spring za proxy; openssl z SNI). Sześć diagramów w wyjaśnieniach: DNS, forward a reverse proxy, terminacja / re-encryption / passthrough, mTLS, VIP, WAF.

Historia:
- 2026-12-11: utworzone i zrobione na prośbę rodzica: „dodaj moduł obszar sieci, w tym WAF, DNS, proxy, VIP, odwrócone proxy, terminacja HTTPS, mTLS”

### R-77

**Moduł IT „Kryptografia, PKI i postkwantowa”**

- Obszar: Materiał (R-74), temat `it-krypto`
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

Cztery zestawy po 12 pytań (48, identyfikatory `kt-…`): podstawy (symetryczne i asymetryczne, skrót, podpis, certyfikat, CA, HMAC, hasła, kryptografia postkwantowa, algorytm Shora), PKI i PKCS (łańcuch, CSR — PKCS #10, CRL, OCSP, PKCS #12, #11, #7/CMS, #8, #1, HSM i QSCD, znacznik czasu RFC 3161, Basic Constraints), postkwantowa i podpis elektroniczny (ML-KEM — FIPS 203, ML-DSA — FIPS 204, SLH-DSA — FIPS 205, kraty, „harvest now, decrypt later”, hybryda X25519MLKEM768, crypto-agility, rozmiary podpisów, Grover, AES-GCM, PAdES/CAdES/XAdES/JAdES, poziomy B-B…B-LTA) oraz przykłady z kodem na obrazku (OpenSSL: klucz EC i CSR, x509, verify, pkcs12, ML-KEM, ML-DSA, hybrydowe TLS; keytool; Java: Signature i AES-GCM; SHA-256). Siedem diagramów: symetryczne a asymetryczne, podpis, łańcuch certyfikatów, mapa PKCS, „harvest now, decrypt later”, hybrydowa wymiana klucza, poziomy podpisu.

Historia:
- 2026-12-11: utworzone i zrobione na prośbę rodzica: „dodaj moduł z krypto, PKI, PKCS, kryptografii postkwantowej, z przykładami i…” (wiadomość urwana — dołożono diagramy i przykłady kodu jak w R-75)

### R-78

**Moduł IT „HTTP: protokół i nagłówki”**

- Obszar: Materiał (R-74), temat `it-http`
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

Cztery zestawy po 12 pytań (48): podstawy (budowa żądania i odpowiedzi, metody, grupy kodów, Content-Type, Host, ciasteczka, HTTPS, bezstanowość), średni (PUT a PATCH, idempotentność, 401 a 403, 409, 429, 301 a 302, Authorization, Accept, Cache-Control, ETag i 304, HttpOnly, SameSite), zaawansowany (HTTP/2, HTTP/3 i QUIC, CORS i preflight, Access-Control-Allow-Origin, Content-Security-Policy, nosniff, frame-ancestors, WebSocket, chunked, 503 z Retry-After, Vary) oraz przykłady żądań i odpowiedzi na obrazkach (Bearer i 401, 201 z Location, Set-Cookie, 304, preflight CORS, CSP, curl -i, 301, 429, @CrossOrigin w Springu, 206). Sześć diagramów: budowa wiadomości, grupy kodów, ETag i 304, CORS, wersje HTTP, ciasteczka.

Historia:
- 2026-12-11: utworzone i zrobione na prośbę rodzica: „dorzuć test całościowo obejmujący protokół HTTP, nagłówki i to, co wokół tego tematu jest ważne”

### R-79

**Motyw „klocki i bloki” tylko u wybranego ucznia**

- Obszar: Aplikacja (R-72, R-51)
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Każdy uczeń ma ustawienie wyglądu: `klocki` (motyw z R-72) albo `zwykly`. Nowy uczeń dostaje zwykły wygląd. Przy aktualizacji bazy motyw dostaje uczeń o imieniu zaczynającym się od „Seb” (Seba, Sebek, Sebastian), pozostali — zwykły. Rodzic przełącza motyw w panelu, na liście uczniów („🧱 motyw klocki”); API: `PUT /api/students/{id}/motyw` z `{"theme": "klocki" | "zwykly"}` (tylko rodzic), motyw widać w `GET /api/students` i `GET /api/student`. Aplikacje ucznia zapamiętują motyw razem z wybranym uczniem; mały skrypt `apps/wspolne/motyw.js` w nagłówku strony ustawia klasę `klocki` na `<html>` przed narysowaniem (bez mignięcia), a `motyw.css` działa tylko z tą klasą. Ekran startowy pobiera ucznia z serwera, więc zmiana z panelu działa po wejściu na stronę startową. Panel rodzica zostaje bez motywu.

Historia:
- 2026-12-11: utworzone i zrobione na prośbę rodzica: „tło Minecraft tylko u Seby”

### R-80

**Moduł IT „REST API”**

- Obszar: Materiał (R-74), temat `it-rest`
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

Cztery zestawy po 12 pytań (48):
- **podstawy:** zasoby, kolekcja i element, nazwy w adresach, metody dla CRUD, 201 z Location, 404, 400, 204, JSON, bezstanowość;
- **średni:** stronicowanie numerem strony i kursorem, filtrowanie, Problem Details (RFC 9457), idempotentność, Idempotency-Key, If-Match i 412, czynności spoza CRUD, wersjonowanie, zmiany łamiące zgodność, OpenAPI;
- **zaawansowany:** HATEOAS, model Richardsona, BOLA, mass assignment, 202 dla długich operacji, Deprecation i Sunset, JSON Merge Patch i JSON Patch, limity żądań, negocjacja treści, GraphQL i gRPC, pole type w błędach;
- **przykłady na obrazkach:** kontroler Springa, odpowiedź Problem Details, walidacja @Valid, strona z kursorem, 412, Idempotency-Key, fragment OpenAPI, 202, HAL, źle zaprojektowane API, luka BOLA, nagłówki Deprecation.

Sześć diagramów: zasoby i metody, Problem Details, stronicowanie, Idempotency-Key, blokada optymistyczna, wersjonowanie.

Historia:
- 2026-12-11: utworzone i zrobione na prośbę rodzica: „dodaj temat REST”

### R-81

**Rozwinięcia skrótów w modułach IT**

- Obszar: Aplikacja (R-74)
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

W „Ćwicz”, w celach z obszaru IT, pod pytaniem jest lista skrótów z rozwinięciem i krótkim wyjaśnieniem po polsku, np. „VIP — Virtual IP (wirtualny adres IP — przechodzi między serwerami)”. Słownik jest w `apps/wspolne/skroty.js`. Zasady:
- przed odpowiedzią lista obejmuje skróty z pytania i z odpowiedzi do wyboru, po odpowiedzi także z dobrej odpowiedzi i wyjaśnienia; w „Poznaj” od razu wszystkie;
- skrót, o który pytanie pyta wprost („Co oznacza skrót JWS?”), pokazuje się dopiero po odpowiedzi;
- odmiany i warianty są rozpoznawane: „AES-256” → AES, „PIN-u” → PIN;
- skróty na obrazkach (diagramy, kod) nie są rozwijane;
- w innych obszarach nic się nie zmienia (np. „Henryk IV” w historii).

Historia:
- 2026-12-11: utworzone i zrobione na prośbę rodzica: „jak używasz skrótu typu VIP, WAF, to ja muszę wiedzieć, jakie jest rozwinięcie”

### R-82

**Zmiana sposobu odpowiadania w istniejącym celu**

- Obszar: Panel rodzica (R-56)
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Na liście celów każdy cel ma dwa pola „✍️ Odpowiadanie”: osobno dla nauki i dla testu. Do wyboru: najpierw wybór, potem wpisywanie (w teście: losowo), zawsze wybór z listy albo zawsze wpisywanie. Zmiana dotyczy tylko sposobu odpowiadania. Pula pytań, postęp i pozostałe ustawienia celu zostają. Uczeń widzi zmianę przy następnym otwarciu ćwiczenia. API: `PUT /api/goals/{id}/odpowiadanie` z `{"answerLearn": …, "answerTest": …}` (każde pole opcjonalne, tylko rodzic).

Historia:
- 2026-12-11: utworzone i zrobione na prośbę rodzica: „czasami wpisywanie pełnych zdań nie ma sensu i tylko to chciałbym w celu zmienić”

### R-83

**Zmiana ustawień istniejącego celu**

- Obszar: Panel rodzica (R-82, R-55, R-56, R-37)
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Każdy cel na liście w panelu ma rozwijaną sekcję „⚙️ Zmień ustawienia celu”. Można tam zmienić:
- nazwę;
- naukę: ile razy dobrze z rzędu, żeby pytanie było zaliczone (1–20), liczbę pytań w rundzie (2–30) i kolejność;
- test: liczbę pytań, kolejność i to, czy test jest dostępny dopiero po poznaniu całego materiału;
- sprawdzanie wpisanej odpowiedzi (wielkie litery, znak na końcu, polskie litery, literówka) i dźwięki;
- wskaźniki osiągnięcia celu i termin.

Sposób odpowiadania zostaje w osobnym wierszu (R-82). Materiał (zestawy, pula pytań) się nie zmienia — do tego jest nowy cel. Postęp ucznia zostaje. Gdy zmienia się liczba powtórek, rozmiar rundy, kolejność albo test, zaczęta runda zaczyna się od nowa. API: `PUT /api/goals/{id}/ustawienia` (tylko rodzic; pola pominięte zostają bez zmian, pusty termin go usuwa).

Historia:
- 2026-12-11: utworzone i zrobione na prośbę rodzica: „chcę mieć możliwość zmiany także innych parametrów celu: ile pytań w rundzie, ile razy dobrze, żeby zaliczyć itp.”

### R-85

**Odświeżenie po końcu rundy nie zaczyna nowej**

- Obszar: Aplikacja „Ćwicz”
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Po skończonej rundzie albo teście „Ćwicz” pokazuje ekran końca z przyciskiem „Następna runda”. Odświeżenie strony pokazuje ten sam ekran końca: tytuł, wynik, pomyłki do powtórki i przycisk testu. Nowa runda zaczyna się dopiero po kliknięciu. Ekran końca leży w pamięci karty przeglądarki, więc nowe wejście z ekranu startowego dalej zaczyna rundę od razu.

Historia:
- 2026-12-11: utworzone i zrobione na zgłoszenie rodzica: „skończyłem rundę, pojawiło się okno z przyciskiem start nowej, nie wcisnąłem, a odświeżyłem stronę — runda sama wystartowała”

### R-84

**Pobranie bazy do apki na Androida**

- Obszar: Panel rodzica
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Apka „Nauka” na Androida (repo `android-training-app`) ćwiczy bez internetu na kopii bazy z serwera. W panelu rodzica jest karta „📱 Apka na telefon” z przyciskiem „⬇️ Pobierz bazę do telefonu”. Plik to `nauka-RRRR-MM-DD.db`: cała baza (uczniowie, cele, materiał, postęp) w jednym pliku SQLite. Kopię robi `VACUUM INTO`, więc jest spójna, także gdy serwer w tym czasie zapisuje. API: `GET /api/baza` (tylko rodzic).

Historia:
- 2026-12-11: utworzone i zrobione na prośbę rodzica: „apka działa na Androidzie nawet bez netu; import bazy, eksport bazy”
- 2026-12-11: na prośbę rodzica „zweryfikuj, czy wszędzie, gdzie jest używany obraz, jest dostępny; jeśli nie — uzupełnij”: kopia bazy zawiera obrazki wgrane przez rodzica (tabela `obraz_plik(sciezka, dane)`, pliki do 3 MB), apka pokazuje je zamiast „brak rysunku w telefonie”

### R-93

**Moduł IT „Kryptografia postkwantowa”**

- Obszar: Materiał (R-74, R-89), nowy temat `it-pqc` w grupie *Bezpieczeństwo*
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione
- Zależy od: A-03 — materiał dostarczony jako pierwsza paczka w formacie kanonicznym, po wdrożeniu formatu i importu

Ok. 150 pytań (12–13 zestawów po 12), od podstaw do eksperta, bez matematyki — na prostych liczbach i przykładach z życia. Istniejące pytania o ML-KEM i ML-DSA w tematach Kryptografia i TLS zostają; nowy temat ich nie powtarza, tylko pogłębia.

Planowane zestawy:
- **podstawy:** dlaczego komputer kwantowy zagraża RSA i krzywym eliptycznym, a w mniejszym stopniu AES i skrótom; „zbierz teraz, odszyfruj później”; standaryzacja NIST i nazwy standardów;
- **ML-KEM:** KEM a Diffie-Hellman i szyfrowanie, warianty, intuicja kraty i „uczenia z błędami” na małych liczbach, odrzucenie niejawne;
- **podpisy:** ML-DSA, SLH-DSA, FN-DSA, podpisy stanowe LMS i XMSS (zarządzanie stanem, HSM, podpis firmware’u);
- **rozmiary i wydajność:** klucze, szyfrogramy i podpisy w porównaniu z RSA i ECDSA, pomiary w Javie;
- **Java i kod:** ML-KEM i ML-DSA w JDK, Bouncy Castle, wektory testowe, czytanie kodu i błędy;
- **TLS i protokoły:** hybrydowa wymiana kluczy (X25519MLKEM768), większy ClientHello i problemy z urządzeniami pośrednimi, wsparcie w bibliotekach i przeglądarkach;
- **PKI i certyfikaty:** X.509 z algorytmami postkwantowymi, certyfikaty kompozytowe i hybrydowe, rozmiary łańcuchów, CRL i OCSP;
- **podpis kwalifikowany i CUZ:** eIDAS i normy ETSI, QSCD i HSM, formaty AdES (PAdES, XAdES, JAdES), walidacja długoterminowa i znaczniki archiwalne, DSS, portfel EUDI, harmonogram migracji w UE;
- **migracja i ryzyka:** inwentaryzacja kryptografii (CBOM), crypto-agility, harmonogramy NIST, NSA i UE, priorytety (długo żyjące sekrety, korzenie zaufania);
- **ataki i lekcje:** kanały boczne w implementacjach, złamane kandydatury (SIKE, Rainbow) i po co hybrydy;
- **incydenty z logami (scenariusze):** objaw → przyczyna → pierwszy krok;
- **projektowanie i kompromisy:** wybór algorytmu i trybu hybrydowego z uzasadnieniem.

Fakty, daty i stan standardów sprawdzane przy generowaniu (z datą stanu wiedzy w wyjaśnieniu); wektory, rozmiary, pomiary i logi liczone prawdziwym kodem (jak R-88). Diagramy: zagrożenie kwantowe dla algorytmów, KEM krok po kroku, hybrydowy handshake TLS, łańcuch certyfikatów hybrydowych, oś czasu migracji, podpis kwalifikowany z walidacją długoterminową.

Historia:
- 2026-12-20: utworzone i zatwierdzone na prośbę rodzica: „chciałbym wprowadzić nowy materiał do nauki: kryptografia postkwantowa”. Ustalenia: ok. 150 pytań, osobny temat, nacisk na podpis kwalifikowany i CUZ, Javę i kod, TLS i protokoły, migrację i ryzyka; dostarczenie po wdrożeniu formatu z A-03.
- 2026-12-21: zrobione — temat `it-pqc` w `material/`: 12 zestawów, 144 pytania (trudność 6–85), 16 z kodem lub logami, 8 diagramów. Rozmiary i zachowanie ML-KEM/ML-DSA sprawdzone na implementacji FIPS 203/204; fakty i daty ze stanem na grudzień 2026 (NIST IR 8547 final, JEP 527 w JDK 27, OpenSSL 3.5, ETSI TS 119 312 v2.1.1, mapa drogowa UE).

### R-94

**Moduł IT „Komputery kwantowe”**

- Obszar: Materiał (R-74, R-89), nowa grupa *Obliczenia kwantowe*, temat `it-kwantowe`
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione
- Zależy od: A-03 — jak R-93

Ok. 150 pytań (12–13 zestawów po 12), od podstaw do eksperta, bez matematyki — na monecie, prostych liczbach i obrazkach.

Planowane zestawy:
- **podstawy:** bit a kubit, superpozycja, pomiar, splątanie, dlaczego komputer kwantowy nie „liczy wszystkiego naraz”;
- **bramki i obwody:** X, H, Z, CNOT, faza, sfera Blocha, interferencja — na amplitudach i prawdopodobieństwach;
- **algorytmy:** Deutsch-Jozsa, Grover (ile kroków dla N), Shor (szukanie okresu), kwantowa transformata Fouriera; gdzie przyspieszenie jest, a gdzie go nie ma;
- **sprzęt:** kubity nadprzewodzące, jony, atomy neutralne, fotony, spiny; chłodzenie, czas koherencji;
- **błędy i korekcja:** szum, dekoherencja, kody powierzchniowe, kubity fizyczne a logiczne, próg błędu, era NISQ;
- **programowanie:** Qiskit i Cirq, symulator, czytanie obwodu i histogramu wyników;
- **zastosowania:** chemia i materiały, optymalizacja, kryptografia; QKD a kryptografia postkwantowa (R-93), kwantowe generatory liczb losowych;
- **stan dziedziny:** najważniejsze firmy i ich drogi rozwoju, ile kubitów potrzeba do złamania RSA-2048 według aktualnych szacunków — z datą stanu wiedzy;
- **mity i szum medialny:** jak czytać ogłoszenia o „przewadze kwantowej”;
- **na liczbach:** amplitudy, prawdopodobieństwa, liczba kroków Grovera, skala kubitów;
- **senior i ekspert:** wpływ na bezpieczeństwo i architekturę, ocena komunikatów, kompromisy.

Fakty i szacunki sprawdzane przy generowaniu, z datą stanu wiedzy w wyjaśnieniu; kod obwodów uruchamiany na symulatorze, histogramy liczone. Diagramy: kubit a bit, sfera Blocha, obwody, interferencja, Grover krok po kroku, splątanie, kubity fizyczne a logiczne, typy sprzętu.

Historia:
- 2026-12-20: utworzone i zatwierdzone na prośbę rodzica: „chciałbym wprowadzić nowy materiał do nauki: komputery kwantowe”. Ustalenia: ok. 150 pytań, nowa grupa *Obliczenia kwantowe*; dostarczenie po wdrożeniu formatu z A-03.
- 2026-12-21: zrobione — temat `it-kwantowe` w `material/`: 12 zestawów, 144 pytania (trudność 5–90), 6 z kodem Qiskit, 9 diagramów. Wszystkie obwody i histogramy policzone na symulatorze Qiskit 2.6 (StatevectorSampler, seed 7); liczby iteracji Grovera ze wzoru; stan dziedziny i szacunki (Gidney 2025, Google 2026) z datą.

### R-95

**Format kanoniczny materiału: jeden plik JSON na zestaw, stałe `id` pytań w pliku, skrót treści**

- Obszar: Dane (A-03)
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Materiał powstaje i jest przechowywany w plikach: jeden plik JSON na zestaw (`material/<obszar>/<temat>/<zestaw>.json`), z jawnym, stałym `id` każdego pytania (np. `it-pqc-podstawy-07`), skrótem treści zestawu i wersją formatu. Pole pytania: treść, odpowiedź, błędne odpowiedzi, wyjaśnienie, trudność, obrazki (po skrócie) i kod jako tekst z językiem. W plikach nigdy nie ma wyników ani postępu. Istniejący `seed/materials.json` zostaje do czasu konwersji; konwerter tworzy pliki kanoniczne z obecnego materiału z zachowaniem istniejących `item_key` jako `id`.

Historia:
- 2026-12-20: utworzone i zatwierdzone z rozpisania analizy A-03 na prośbę rodzica („rozpocznij realizować”)
- 2026-12-20: zrobione (serwer 1.40.0): format w `pl.nauka.paczka.Format`, opis z przykładem w `material/README.md`; konwerter = eksport `GET /api/material/paczka` (cały materiał z bazy, identyfikatory pytań = obecne `item_key`, więc postęp zostaje). Pole `kod` zapisywane w nowej kolumnie `item.kod` (migracja V6) i w eksporcie — pokazywanie kodu w „Ćwicz” i w apce to kolejny krok. Materiał startowy nadal wczytywany z `seed/materials.json`.
- 2026-12-20: (serwer 1.43.0) kod przy pytaniu widać w „Ćwicz”: blok kodu pod treścią w „Poznaj”, w nauce i w teście (z nazwą języka, przewijany w poziomie na telefonie); `GET /api/goals/{id}/items` i zestawy zwracają pole `kod`. Pierwszy materiał w `material/`: temat „AI · Sieci neuronowe” (`it-nn`) — 8 zestawów, 152 pytania od podstaw do eksperta, 12 rysunków SVG, kod Python/PyTorch/NumPy/Java. Test e2e: ten materiał przechodzi podgląd importu bez błędów i ostrzeżeń. Do zrobienia: kod w apce na Androida.

### R-96

**Import paczki materiału z podglądem zmian (na sucho) i przyrostowo po skrócie**

- Obszar: Rodzic (A-03)
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Paczka `.zip` (pliki zestawów + obrazki) wgrywana w panelu rodzica albo przez API (`POST /api/material/paczka?proba=true`). Najpierw podgląd: nowe, zmienione, usunięte pytania, brakujące obrazki, błędy walidacji; dopiero „Zastosuj” zapisuje. Zestaw o niezmienionym skrócie jest pomijany. Pytanie dopasowywane wyłącznie po `id` — poprawka treści, kodu czy obrazka nie zeruje postępu. Te same pliki ładowane są przy starcie serwera z materiału dołączonego do aplikacji.

Historia:
- 2026-12-20: utworzone i zatwierdzone z rozpisania analizy A-03 na prośbę rodzica („rozpocznij realizować”)
- 2026-12-20: w toku (serwer 1.40.0): API `POST /api/material/paczka?proba=true|false` — podgląd zmian, zapis w transakcji, pomijanie zestawów o niezmienionym skrócie (kolumna `item_set.content_hash`, V6), dopasowanie tylko po `id`, usunięte pytania znikają razem z trudnością (postęp zostaje), limity paczki (50 000 plików, 300 MB, obrazek 3 MB, JSON 10 MB, bez ścieżek z „..”). Zestaw z paczki nie ma tekstu źródłowego, więc materiał startowy go nie nadpisze. Do zrobienia: karta importu w panelu rodzica.
- 2026-12-20: zrobione (serwer 1.41.0): karta „📦 Import paczki materiału” w zakładce „Materiał” panelu rodzica (`admin/paczki.js`): wybór `.zip` z paskiem wysyłania, podgląd (nowe/zmienione/pominięte zestawy, nowe/zmienione/usunięte pytania, obrazki, błędy i ostrzeżenia, tabela zestawów z identyfikatorami pytań), „Zastosuj” zablokowane przy błędach albo gdy paczka nic nie zmienia, potwierdzenie przy usuwaniu pytań, po zapisie odświeżona lista zestawów; link „Pobierz cały materiał jako paczkę”. Test e2e `paczki.spec.js`.

### R-97

**Magazyn obrazków po skrócie SHA-256, serwowany przez nginx**

- Obszar: Dane (A-03)
- Priorytet: MUSI
- Etap: E2
- Status: w toku

Obrazki z paczek trafiają do jednego magazynu na serwerze (`/data/obrazy/sha256/ab/abcd….svg`), nazwa = skrót treści, więc identyczny plik jest zapisany raz. Pytanie odwołuje się do obrazka skrótem. nginx serwuje magazyn bezpośrednio z nagłówkiem `Cache-Control: immutable`. SVG z paczek przechodzi przez kontrolę (bez skryptów i odwołań zewnętrznych). Nowe rysunki materiału nie wymagają już wydania serwera ani apki.

Historia:
- 2026-12-20: utworzone i zatwierdzone z rozpisania analizy A-03 na prośbę rodzica („rozpocznij realizować”)
- 2026-12-20: w toku (serwer 1.40.0): magazyn `IMAGES_DIR/sha256/ab/<skrót>.<ext>`, zapis bez nadpisywania, kontrola sygnatury plików i SVG (bez skryptów, zdarzeń, foreignObject i odwołań na zewnątrz; wszystkie 480 rysunków z `apps/obrazy` przechodzi); serwowanie `/obrazy/sha256/**` z `Cache-Control: public, max-age=31536000, immutable`; kopia bazy dla telefonu (R-84) zawiera też podkatalogi, więc obrazki z paczek trafiają do apki. Do zrobienia: serwowanie magazynu bezpośrednio przez nginx.

### R-98

**Kontrole jakości materiału w CI**

- Obszar: Jakość (A-03)
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Każdy plik zestawu sprawdzany w GitHub Actions: zgodność ze schematem, unikalne `id` w całym materiale, istniejące obrazki, obecne wyjaśnienie, brak powtórzonych błędnych odpowiedzi, zbliżona długość odpowiedzi (poprawna nie może się wyróżniać długością), kod z pytań oznaczony do kompilacji się kompiluje. Błąd blokuje scalenie PR.

Historia:
- 2026-12-20: utworzone i zatwierdzone z rozpisania analizy A-03 na prośbę rodzica („rozpocznij realizować”)
- 2026-12-20: zrobione (serwer 1.40.0): `Walidator` (te same reguły przy imporcie i w CI) i test `MaterialKanonTest` sprawdzający katalog `material/` w repozytorium; kod Javy z `kompiluj: true` kompilowany kompilatorem z JDK. Czerwony test blokuje PR.

### R-99

**Raport braków materiału**

- Obszar: Rodzic (A-03)
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Panel i API (`GET /api/material/braki`): brakujące obrazki, tematy poniżej celu (ok. 150 pytań, R-89), pytania bez wyjaśnienia, pytania bez trudności. Rozszerza `/api/obrazy/brakujace`. Raport jest listą zadań do wygenerowania kolejnych paczek.

Historia:
- 2026-12-20: utworzone i zatwierdzone z rozpisania analizy A-03 na prośbę rodzica („rozpocznij realizować”)
- 2026-12-20: w toku (serwer 1.40.0): API `GET /api/material/braki?cel=150&obszar=it` — tematy poniżej celu (ile brakuje), pytania bez wyjaśnienia i bez trudności (liczba i pierwsze 200), brakujące obrazki (także w zestawach z paczek). Do zrobienia: widok w panelu rodzica.
- 2026-12-20: zrobione (serwer 1.41.0): karta „🔎 Braki materiału” w zakładce „Materiał”: wybór obszaru i celu na temat, kafelki z liczbami, tabela tematów poniżej celu z paskiem postępu, listy pytań bez wyjaśnienia i bez trudności, brakujące obrazki. Test e2e `paczki.spec.js`.

### R-100

**Synchronizacja apki na Androida przez API i dziennik zdarzeń**

- Obszar: Platforma (A-03)
- Priorytet: MUSI
- Etap: E2
- Status: zatwierdzone

Apka przestaje przenosić całą bazę: pobiera materiał aktywnych celów przyrostowo (wersja zestawu), obrazki po skrócie tylko brakujące, a odpowiedzi wysyła jako zdarzenia z UUID (serwer przyjmuje je idempotentnie). Postęp liczony z dziennika zdarzeń, więc dwa urządzenia offline nie nadpisują sobie wyników. Kopia `.db` (R-84) zostaje jako kopia zapasowa i pierwsze uruchomienie.

Historia:
- 2026-12-20: utworzone i zatwierdzone z rozpisania analizy A-03 na prośbę rodzica („rozpocznij realizować”)

### R-101

**Web jako PWA działająca bez internetu**

- Obszar: Platforma (A-03)
- Priorytet: POWINNA
- Etap: E2
- Status: w toku

Service Worker zapisuje stronę, materiał aktywnego celu i obrazki w urządzeniu; odpowiedzi czekają w kolejce (R-36) do powrotu sieci. Aplikacja uruchamia się z ekranu głównego także bez połączenia.

Historia:
- 2026-12-20: utworzone i zatwierdzone z rozpisania analizy A-03 na prośbę rodzica („rozpocznij realizować”)
- 2026-12-25: w toku — manifest (`manifest.webmanifest`, ikony w `apps/wspolne/ikony/`) i Service Worker (`sw.js`): strona startowa, wszystkie aplikacje ucznia i wspólne moduły w pamięci urządzenia; strony i skrypty najpierw z sieci (limit 3 s), obrazki najpierw z pamięci; `/api/` i `/admin` bez Service Workera (offline: kolejka i kopia odpowiedzi z R-36). Instalacja z Chrome („Zainstaluj aplikację”). Testy end-to-end: instalowalność i otwieranie bez sieci. Zostaje: pobranie z góry obrazków aktywnego celu (teraz obrazek trafia do pamięci przy pierwszym wyświetleniu)

### R-102

**Dostęp spoza domu bez wystawiania malinki do internetu**

- Obszar: Platforma (A-03)
- Priorytet: POWINNA
- Etap: E2
- Status: zatwierdzone

Tailscale (VPN) na malince i urządzeniach rodziny; adres i certyfikat bez zmian. Alternatywa (Cloudflare Tunnel) tylko po osobnej decyzji, bo wystawia aplikację publicznie.

Historia:
- 2026-12-20: utworzone i zatwierdzone z rozpisania analizy A-03 na prośbę rodzica („rozpocznij realizować”)

### R-103

**Zgłaszanie pytania z aplikacji**

- Obszar: Jakość (A-03)
- Priorytet: POWINNA
- Etap: E2
- Status: w toku

Przycisk „🚩 Zgłoś pytanie” (web i apka) z krótkim powodem (błąd w odpowiedzi, niejasne, zły obrazek, inne). Zgłoszenia w panelu rodzica i przez API — kolejka poprawek do kolejnych paczek.

Historia:
- 2026-12-20: utworzone i zatwierdzone z rozpisania analizy A-03 na prośbę rodzica („rozpocznij realizować”)
- 2026-12-20: w toku (serwer 1.42.0): web i panel gotowe. „Ćwicz”: przycisk „🚩 Zgłoś pytanie” w „Poznaj” i pod pytaniem (nauka i test), okienko z powodem (zła odpowiedź, niejasne pytanie, zły obrazek, coś innego — wtedy opis obowiązkowy) i komentarzem do 500 znaków. Serwer: tabela `question_report` (V7) z treścią pytania z chwili zgłoszenia, API `POST /api/zgloszenia` (uczeń, z PIN-em potrzebny token), `GET /api/zgloszenia?stan=nowe|poprawione|odrzucone|wszystkie`, `GET /api/zgloszenia/licznik`, `PUT /api/zgloszenia/{id}` (rodzic); to samo otwarte zgłoszenie nie jest dublowane. Panel: karta „🚩 Zgłoszenia pytań” w zakładce „Materiał” (`admin/zgloszenia.js`) i znaczek z liczbą nowych przy zakładce. Do zrobienia: przycisk w apce na Androida (repo android-training-app).

### R-104

**Wyszukiwanie i filtry materiału w panelu**

- Obszar: Rodzic (A-03)
- Priorytet: POWINNA
- Etap: E2
- Status: zatwierdzone

Wyszukiwanie po `id`, temacie i treści (SQLite FTS5) oraz filtry: bez obrazka, zgłoszone, z niską skutecznością, bez wyjaśnienia.

Historia:
- 2026-12-20: utworzone i zatwierdzone z rozpisania analizy A-03 na prośbę rodzica („rozpocznij realizować”)

### R-105

**Progi sprzętowe w monitoringu**

- Obszar: Platforma (A-03)
- Priorytet: MOŻE
- Etap: E2
- Status: zatwierdzone

Alerty w Beszel i Uptime Kuma według progów z A-03 (punkt 8): RAM, czas pełnego importu, czas odpowiedzi API, rozmiar bazy, wolne miejsce. Przekroczenie = sygnał do wymiany malinki.

Historia:
- 2026-12-20: utworzone i zatwierdzone z rozpisania analizy A-03 na prośbę rodzica („rozpocznij realizować”)

### R-106

**Wygodny wybór zestawów przy ustawianiu celu**

- Obszar: Rodzic
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

W formularzu celu lista zestawów jest pogrupowana: grupa z nazwy tematu (część przed „ · ”, np. „Infrastruktura”) → temat → zestawy. Grupa i temat mają pole „zaznacz wszystko” z trzema stanami (nic, część, całość) i licznik „zaznaczone/wszystkie”. Obszar z ponad 30 zestawami startuje zwinięty, mniejszy — rozwinięty. Nad listą (gdy zestawów jest więcej niż 8) jest wyszukiwarka po nazwie grupy, tematu, zestawu i identyfikatorze, bez rozróżniania wielkości liter i polskich znaków; pasujące tematy same się rozwijają. Na dole ekranu przyklejony pasek: „Zaznaczono: N zestawów, M pytań”, po dotknięciu lista zaznaczonych z ✕ do odznaczenia, oraz przycisk „Ustaw cel”.

Kryteria:
- obszar „Inżynieria oprogramowania” (ok. 160 zestawów) mieści się na ekranie telefonu jako kilka grup;
- zaznaczenie całego tematu to jedno dotknięcie; nazwa celu układa się jak dotąd (R-68);
- zapis celu i jego treść bez zmian; test e2e `[R-106]`.

Historia:
- 2026-12-21: utworzone na prośbę rodzica („jest już tego tyle w inżynierii oprogramowania, że niewygodnie ustawia się cel”), wybrane punkty 1–3 (grupy z trójstanem, wyszukiwarka, pasek); zrobione w wersji 1.44.0.
- 2026-12-21: poprawka po zrzucie rodzica (1.45.1): pod koniec formularza były dwa przyciski „Ustaw cel”, a po zapisie pasek dalej zachęcał do zapisu. Pasek chowa się, gdy widać przycisk pod formularzem, a po zapisie pokazuje „✓ Cel ustawiony” do następnej zmiany zaznaczenia.

### R-107

**Cel wg trudności z pytań z paczek**

- Obszar: Rodzic (A-03)
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Zestaw z paczki materiału (R-96) nie ma tekstu w panelu, ale nie jest zestawem generowanym: ma zwykłe pytania z oceną trudności. Serwer odróżnia oba przypadki (`generated` — pytania tworzy aplikacja; `paczka` — zestaw z paczki), więc tematy z paczek biorą udział w celu wg trudności (R-70), a w panelu zestaw z paczki opisany jest „z paczki” (zmienia się kolejną paczką, można go usunąć jak zwykły zestaw). Formularz celu wraca do zaznaczania zestawów, gdy obszar nie ma tematów z pytaniami — nie da się w nim utknąć w trybie trudności.

Historia:
- 2026-12-21: utworzone po zrzucie ekranu rodzica: w „Inżynierii oprogramowania” tryb wg trudności nie pokazywał żadnego tematu i „Żadne pytanie nie pasuje”. Przyczyna: zestawy z paczek (source_text = NULL) traktowane jak generowane. Zrobione w wersji 1.45.0; test e2e `[R-107]`.

### R-108

**Grupa IT „Tożsamość i podpis”**

- Obszar: Materiał (R-74, R-89), nowa grupa *Tożsamość i podpis* w „Inżynierii oprogramowania”
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione
- Zależy od: A-03 (format kanoniczny i import paczek)

Samokształcenie rodzica w jego obszarze zawodowym (portfel EUDI, podpis kwalifikowany od strony CUZ). Siedem tematów po 8 zestawów i 96 pytań, od podstaw do eksperta, z diagramami i kodem:

- `it-eudi-arf` — eIDAS 2.0 i ARF: role, PID/QEAA/PuB-EAA/EAA, WSCD i atestacje, prywatność, podpis w portfelu, akty wykonawcze;
- `it-openid4vc` — OpenID4VCI, OpenID4VP, DCQL, DC API, HAIP 1.0, ataki;
- `it-mdoc-sdjwt` — SD-JWT (RFC 9901) i SD-JWT VC, mdoc (CBOR, MSO, prezentacja z bliska), porównanie, BBS i ZKP;
- `it-etsi-ades` — CAdES, PAdES, XAdES, JAdES, poziomy B-B…B-LTA, DSS w Javie, ASiC, akt 2026/248;
- `it-walidacja` — CRL, OCSP, RFC 3161, LOTL/TL, status kwalifikowany, EN 319 102-1, POE;
- `it-podpis-zdalny` — QSCD, HSM, SAM/SAD/SCAL2, CSC API v2.2, PKCS#11, SunPKCS11 i DSS;
- `it-pki-asn1` — ASN.1/DER bajt po bajcie, pola i rozszerzenia X.509, walidacja ścieżki RFC 5280, ograniczenia, PKIX w Javie.

Fakty ze stanem na grudzień 2026 sprawdzone w źródłach (OpenID4VP/VCI 1.0 final, HAIP 1.0, RFC 9901, SD-JWT VC i Token Status List jako szkice, akty 2024/2977, 2025/848 z 2026/1730, 2025/1567, 2025/1945, 2026/248, CSC API v2.2, JAdES v1.2.1 z iat). Przykłady liczone prawdziwym kodem: disclosures SD-JWT i skróty mdoc (Python, cbor2), CAdES i PAdES (OpenSSL, pyHanko), CRL/OCSP/znacznik czasu z testowego CA (OpenSSL), PKCS#11 (SoftHSM 2, pkcs11-tool, OpenJDK 25), walidacja ścieżek (openssl verify, Java PKIX).

Historia:
- 2026-12-21: utworzone i zrobione na prośbę rodzica („Dodaj” do listy proponowanych obszarów samokształcenia). 33 diagramy, 0 flag długości odpowiedzi.

### R-109

**Panel rodzica czytelny na co dzień**

- Obszar: Rodzic (R-37, R-50, R-51)
- Priorytet: POWINNO
- Etap: E2
- Status: zrobione

Rodzic zagląda do panelu głównie po to, żeby zobaczyć, jak idzie nauka; konfiguracja jest rzadziej. Dlatego:

- panel startuje od zakładki **Przegląd** wybranego ucznia: dziś, ostatnie 7 dni, ostatnia nauka, opanowanie, słupki 14 dni z podpisami (czytelne także na telefonie), lista **Do zrobienia** (nowe zgłoszenia pytań, osiągnięty cel, bliski termin, przerwa w nauce, zestawy do powtórki i do odświeżenia — każdy wiersz z przyciskiem prowadzącym tam, gdzie się to załatwia), bieżące cele z paskiem postępu i najczęstsze błędy;
- **karta celu** pokazuje na wierzchu nazwę, stan, obszar, liczbę zestawów i pytań, termin, pasek postępu i przyciski stanu; parametry, lista zestawów, wskaźniki, wymowa i sposób odpowiadania są w zwijanych „Szczegółach” — rozwinięcie zostaje po przerysowaniu listy; „Szczegóły celu →” z Przeglądu otwiera i podświetla ten cel;
- **lista zestawów** w „Materiale” ma wyszukiwarkę (nazwa, temat, obszar, identyfikator, bez polskich znaków) i zwinięte obszary z liczbą tematów i zestawów; rozwinięcie jest zapamiętane, a obszar właśnie zapisanego zestawu rozwija się sam;
- **zakładka jest w adresie** (`#przeglad`, `#cele`, `#statystyki`, `#material`, `#samouczki`) — odświeżenie strony i link prowadzą do tej samej zakładki; na wąskim ekranie pasek zakładek przewija się w poziomie zamiast łamać na kilka wierszy.

Historia:
- 2026-12-22: utworzone po przeglądzie UX panelu (część 1 z 2: Przegląd, karta celu, lista zestawów, zakładka w adresie). Zrobione w wersji 1.46.0; testy e2e `[R-109]`. Dalej: zakładka „Uczniowie” (uczniowie, PIN we własnym okienku, apka), podpowiedzi wykresów dotykiem, zapis zmian w celu bez przerysowania listy, podgląd pytań w edytorze zestawu.

### R-110

**Panel rodzica, część 2: uczniowie, PIN, zapis bez przeskoku**

- Obszar: Rodzic (R-51, R-91, R-73, R-84, R-01)
- Priorytet: POWINNO
- Etap: E2
- Status: zrobione
- Zależy od: R-109

- **Zakładka „Uczniowie”** (`#uczniowie`): lista uczniów, apka na telefon i narzędzia (🔐 Tokeny) — poza codziennymi „Celami” i poza głównym menu. Karta ucznia: imię na górze, w drugim wierszu PIN, motyw i wybór w panelu; usuwanie schowane pod „Usuń ucznia…” z opisem skutków.
- **PIN we własnym okienku**: pole ukryte (z „Pokaż cyfry”), klawiatura numeryczna, tylko cyfry, sprawdzenie 4–8 cyfr przed wysłaniem; usunięcie PIN-u w dwóch kliknięciach w tym samym okienku.
- **Zmiany w celu** (stan, odpowiadanie, wymowa, ustawienia): krótki komunikat na dole ekranu („Zapisano ✓ — postęp zostaje”), a karta celu zostaje w tym samym miejscu ekranu po odświeżeniu listy; błąd także jako komunikat.
- **Podgląd zestawu na żywo** w edytorze: te same reguły co parser na serwerze (R-02), liczba pytań i linijki, które zostaną pominięte, na górze.
- **Podpowiedzi na wykresie aktywności i w tabeli opanowania** pokazują się także po dotknięciu (telefon); dotknięcie obok je chowa.

Historia:
- 2026-12-22: utworzone jako część 2 przeglądu UX panelu (po R-109). Zrobione w wersji 1.47.0; testy e2e `[R-110]`.

### R-111

**Ścieżka nauki — sukcesywne przerabianie dużego materiału**

- Obszar: Rodzic, Uczeń (R-37, R-38, R-54, R-55)
- Priorytet: POWINNO
- Etap: E2
- Status: zrobione
- Zależy od: R-109

- **Cel typu „ścieżka”**: rodzic w zakładce „Cele” (karta „🧭 Nowa ścieżka nauki”) wybiera obszar i tematy; każdy zestaw z pytaniami staje się etapem, w kolejności z materiału (od podstaw do zaawansowanego). Formularz pokazuje prognozę: liczba etapów i pytań, ile dni przy danym tempie, a z terminem — ile nowych pytań dziennie potrzeba.
- **Porcja dnia**: N nowych pytań z bieżącego etapu (domyślnie 10, 1–50) plus powtórki **ponad porcją** (domyślnie najwyżej 20, 0–200): pytania poznane wcześniej, które mają mniej gwiazdek niż próg opanowania, dawno (21 dni) nie były ćwiczone albo już były ćwiczone dziś. Poznane dziś pytania zostają w porcji do końca dnia (dzień wg strefy Europe/Warsaw), więc porcja się nie przesuwa w trakcie nauki. Gdy na dziś nic nie zostało — dodatkowe utrwalanie najdawniej ćwiczonych.
- **Przejście etapu**: etap jest przerobiony, gdy próg % jego pytań (domyślnie 80%, 50–100) ma tyle gwiazdek, ile wymaga cel; wtedy bieżącym staje się następny — bez udziału rodzica.
- **Równolegle**: ścieżka nie kończy zwykłego celu w obszarze i zwykły cel nie kończy ścieżki. Uczeń widzi osobną kartę: etap X z Y, dziś nowe a/b i powtórki, „do końca ok. N dni”; przycisk „Dzisiejsza porcja”, test z porcji po jej poznaniu (tryb „najpierw nauka”).
- Panel (lista celów, Przegląd) pokazuje znaczek „ścieżka” i ten sam opis postępu.
- Ograniczenie: aplikacja na telefon z kopią bazy (R-84) traktuje ścieżkę jak zwykły cel ze wszystkimi zestawami.

Historia:
- 2026-12-22: utworzone na prośbę o mechanizm celu do sukcesywnej nauki dużych tematów (architekt, PQC, kwantowe). Zrobione w wersji 1.48.0; testy `[R-111]` (SciezkaTest, e2e sciezka.spec.js).

### R-112

**Dodawanie sposobami (do 100)**

- Obszar: Matematyka (aplikacja „Ćwicz”)
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione
- Zależy od: R-40, R-70

Temat „Dodawanie sposobami (do 100)” w matematyce — trzy sposoby dodawania liczb dwucyfrowych tak jak w książce Sebastiana (przykład 25 + 47 i zadania z karty pracy):

- **Sposób 1** (`ds-sposob1`, 24 pytania): dziesiątki do dziesiątek, jedności do jedności, na końcu łączę (25 + 47 = 60 + 12 = 72).
- **Sposób 2** (`ds-sposob2`, 16 pytań): do pierwszej liczby dodaję dziesiątki, potem jedności drugiej (25 + 47 = 65 + 7 = 72).
- **Sposób 3** (`ds-sposob3`, 24 pytania): dopełniam do pełnej dziesiątki i odejmuję nadmiar (25 + 47 = 25 + 50 − 3 = 75 − 3 = 72).
- **Policz dowolnym sposobem** (`ds-wynik`, 10 pytań): sam wynik; podpowiedź pokazuje rachunek każdym sposobem.

Każdy krok sposobu to osobne pytanie z pełnym kontekstem („Sposób 1 · 24 + 56. Dziesiątki: 20 + 50 → ___”), więc działa w każdej kolejności. Błędne odpowiedzi to typowe pomyłki (o dziesiątkę, o jeden, dodanie cyfry zamiast dziesiątek, dodanie nadmiaru zamiast odjęcia). Materiał generuje `tools/dodawanie-sposobami.py` (materials.json i trudnosc.json).

Historia:
- 2026-12-22: utworzone na prośbę rodzica („dodawanie na 3 sposoby jak w książce”). Zrobione w wersji 1.49.0; testy `[R-112]` (MaterialGoalTest, e2e dodawanie.spec.js).

## Analizy


### R-86

**Moduł IT „TLS: szyfrowane połączenia”**

- Obszar: Materiał (R-74), temat `it-tls`
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

Pięć zestawów po 12 pytań (60), od podstaw po eksperta:
- **podstawy:** po co TLS, kłódka, HTTPS i port 443, SSL a TLS, wersje, certyfikat, CA, uzgadnianie, szyfr symetryczny, wygasły certyfikat, czego TLS nie chroni;
- **średni:** 1 RTT w TLS 1.3, key_share, ECDHE, forward secrecy, CertificateVerify, zestawy szyfrów, AEAD, SNI, SAN, certyfikat pośredni, mTLS, HSTS;
- **zaawansowany:** PSK i bilety, 0-RTT i powtórzenie, 425 Too Early, HKDF i harmonogram kluczy, Finished, ochrona przed downgrade, stapling OCSP, Certificate Transparency, ECH, ALPN, terminacja na proxy, koniec wymiany RSA;
- **ekspert:** X25519MLKEM768, „zbierz teraz, odszyfruj później”, HelloRetryRequest, pinning, klucze biletów, ataki czasowe, Heartbleed, kTLS, Extended Master Secret, Delegated Credentials, QUIC, JA3/JA4;
- **przykłady na obrazkach:** openssl s_client, nginx, curl -v, błąd nazwy w SAN, Spring Boot SSL bundle, klient Java, TrustManager ufający wszystkim, SSLKEYLOGFILE, mTLS w nginx, przegląd szyfrów nmap.

Sześć zestawów seniorskich (72 pytania) — każde pytanie na prawdziwym logu albo przypadku:
- **przebieg w logach:** TCP 3-way handshake w tshark, TLS 1.3 a 1.2 w podsłuchu, wersja w nagłówku rekordu, CCS dla zgodności, RST a timeout, reset po SNI, alert od serwera, kolejność weryfikacji łańcucha;
- **udane połączenie w OpenSSL:** `-state`, `-msg`, łańcuch, grupa X25519MLKEM768, ALPN, kod 0, wznowienie, stapling OCSP, brak SNI;
- **nieudane połączenie w OpenSSL:** kody 20/21, 18, 10, 9, 62, alerty 70 i 40, wrong version number, EOF bez odpowiedzi, wolne DNS;
- **tylko certyfikat serwera a mTLS:** CertificateRequest, lista CA, alert 116 dopiero przy odczycie, alert 40 w TLS 1.2, 48 unknown_ca, 45, nginx 400 i error.log, `ssl_verify_client optional`, nagłówki za proxy;
- **Java i curl:** PKIX, `javax.net.debug`, SAN a IP, wyłączone protokoły, klient bez klucza, curl (60) i (56), idle timeout LB;
- **incydenty:** od objawu do warstwy i przyczyny (pośredni, pinning, rotacja CA, zegar IoT, SNI za nowym LB, proxy, PFS, odszyfrowanie pcap).

Diagramy: zadania TLS, warstwy, uzgadnianie 1.3, 1.2 a 1.3, ECDHE, PFS, harmonogram kluczy, wznowienie i 0-RTT, SNI i ECH, co sprawdza klient, ataki, hybryda postkwantowa.

Historia:
- 2026-12-12: utworzone i zrobione na prośbę rodzica: „dodaj szczegółowy materiał z zakresu TLS, od podstaw po wiedzę eksperta, diagramy mile widziane”
- 2026-12-12: rozszerzone o 6 zestawów seniorskich (1.33.0) na prośbę rodzica: „TLS musi być bardziej na poziomie seniora, dużo realnych przykładów, analiza logów SSL, 3-way handshake, logi OpenSSL przy pozytywnym i negatywnym, mTLS, tylko certyfikat serwera … realne use case’y z logami i jasnymi diagramami komunikacji”. Nowe diagramy sekwencji (TCP+TLS 1.3, TLS 1.2, tylko serwer, mTLS, mTLS za proxy), mapa „gdzie pada”, alerty, kody weryfikacji i 40 kart z logami.

### R-87

**Moduł IT „Spring: 5 najważniejszych modułów”**

- Obszar: Materiał (R-74), temat `it-spring-moduly` (uzupełnia `it-spring`)
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

Pięć zestawów po 12 pytań (60) o modułach Core, Boot, Web MVC, Data JPA i Security:
- **podstawy:** rola każdego modułu, bean, IoC, zakres singleton, startery, application.yml, @Repository, BCrypt;
- **średni:** @Bean, @PostConstruct, warunki autokonfiguracji, @ConfigurationProperties, DispatcherServlet, @RestController, @RestControllerAdvice i ProblemDetail, zapytania z nazwy metody, LAZY, @Transactional, SecurityFilterChain, @WebMvcTest;
- **zaawansowany:** wywołanie przez this, @Around, CGLIB a proxy JDK, rollback-only, REQUIRES_NEW, N+1, dirty checking, @Version, LazyInitializationException, SecurityContext, @PreAuthorize;
- **ekspert:** BeanFactoryPostProcessor i BeanPostProcessor, cykle zależności, AOT i GraalVM, własna autokonfiguracja, wątki wirtualne, RestClient i WebClient, projekcje, open-in-view, flush a commit, session fixation, serwer zasobów OAuth2, Testcontainers z @ServiceConnection;
- **przykłady w kodzie:** konfiguracja, autokonfiguracja, właściwości, aspekt, obsługa błędów, encja, repozytorium z @EntityGraph, N+1, self-invocation, SecurityFilterChain, @PreAuthorize, test MockMvc.

Diagramy: pięć modułów, cykl życia beana, zakresy, autokonfiguracja, droga żądania w MVC, stany encji JPA, N+1, uwierzytelnianie w Security, propagacja transakcji, plasterki kontekstu w testach.

Historia:
- 2026-12-12: utworzone i zrobione na prośbę rodzica: „dodaj szczegółowy materiał z zakresu top 5 modułów Springa, od podstaw po wiedzę eksperta”

### R-88

**Moduł IT „Kryptografia dla praktyka (senior)”**

- Obszar: Materiał (R-74), temat `it-krypto-praktyk` (pogłębia `it-krypto`)
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

Dziesięć zestawów po 12 pytań (120) dla programisty, który używa kryptografii w implementacjach, bez matematyki:
- **mapa, pojęcia i historia:** symetryczna a asymetryczna, hybrydowe, Kerckhoffs, poziomy bezpieczeństwa, kodowanie a szyfrowanie, SecureRandom, nonce, AEAD;
- **szyfry blokowe:** DES (IBM, Feistel, Deep Crack 1998), 3DES i Sweet32, Rijndael i AES (Daemen, Rijmen), runda AES, liczba rund, wektor FIPS-197, AES-NI;
- **tryby:** ECB (obrazek), domyślny „AES” w Javie, CBC i IV, padding oracle, CTR, GCM, powtórzony nonce, limity nonce, XTS, Tag mismatch;
- **strumieniowe i OTP:** Vernam i Shannon, warunki OTP, ponowne użycie klucza (Venona), brak integralności, RC4, ChaCha20, XChaCha20, bit-flipping;
- **skróty:** właściwości, lawina, MD5, SHA-1 (SHAttered), SHA-2 a SHA-3 (Keccak), przedłużenie, SHA-NI, drzewa Merkle’a;
- **MAC:** HMAC i wektor RFC 4231, porównanie w stałym czasie, HMAC-SHA1, encrypt-then-MAC, Poly1305 (RFC 8439), GMAC, AAD, długość tagu, HS256;
- **asymetryczne:** Diffie-Hellman (małe liczby), człowiek pośrodku, Logjam, RSA (małe liczby), OAEP i PSS, limit 190 B, podpis, PS3 i nonce ECDSA, krzywe, ML-KEM i ML-DSA;
- **hasła jednorazowe i hasła:** HOTP i TOTP z wektorami RFC, dynamiczne przycięcie, okno czasu, SMS, S/KEY, FIDO2, Argon2id, bcrypt, scrypt, PBKDF2, sól i pieprz;
- **wydajność i kod:** zmierzone openssl speed (szyfry, skróty, RSA, ECDSA, Ed25519, X25519), AES-GCM, HMAC, HOTP, X25519, PBKDF2 i ML-KEM w Javie, AES-GCM i Argon2 w Pythonie, Raspberry Pi;
- **logi i incydenty:** bad decrypt, „Salted__”, wyjątki JCA (Tag mismatch, BadPadding, długość klucza i IV, NoPadding, reuse IV), stara polityka JCE, audyt, TOTP i zegar, powtórzony IV.

Wektory testowe i logi są liczone prawdziwym kodem przy generowaniu (OpenSSL 3.0, Java 21, Python cryptography), pomiary pochodzą z jednego rdzenia Xeon 2,3 GHz.

Obrazki: 29 diagramów (m.in. oś czasu historii, Feistel, runda AES, CBC, CTR, GCM, padding oracle, HMAC, DH, podpis, HOTP, TOTP, wydajność), 15 kart z logami, 11 kart z kodem i 5 animacji GIF: runda AES na wektorze FIPS-197, prawdziwy obrazek w ECB i CBC, CBC krok po kroku, Diffie-Hellman jako mieszanie farb, TOTP w czasie.

Historia:
- 2026-12-12: utworzone i zrobione na prośbę rodzica: „na poziomie senior przygotuj materiał dotyczący kryptografii z przykładami, logami, wektorami testowymi, diagramami, opisami bloków, przykładami zastosowań, przykładami w kodzie Java lub Python, wydajnością, historią … nie jestem matematykiem, a używam krypto w swoich implementacjach … przygotuj w postaci bazy do pobrania, baza musi mieć komplet łącznie z obrazkami i diagramami, mogą być też animacje”

### R-89

**Pogłębienie modułów „IT dla taty” (ok. 150 pytań na temat)**

- Obszar: Materiał (R-74), wszystkie tematy obszaru `it`
- Priorytet: MOŻE
- Etap: E2
- Status: w trakcie

12 pytań na zestaw zostaje (długość rundy), ale każdy temat dostaje tyle zestawów, żeby mieć ok. 150 pytań: podstawy → średni → senior → ekspert. Poziom seniora to nie tylko „wybierz definicję”, ale trzy rodzaje zadań:
- **scenariusze i incydenty** — objaw albo log (na obrazku) → przyczyna i pierwszy krok;
- **czytanie kodu i konfiguracji** — znajdź błąd w Dockerfile, compose, nginx, Spring, tokenie;
- **projektowanie i kompromisy** — wybór rozwiązania z uzasadnieniem.

Tematy dostarczane po kolei, każdy w osobnym PR:

| Temat | Było | Jest | Status |
|---|---|---|---|
| Docker (`it-docker`) | 48 | 168 | zrobione (1.35.0) |
| Spring i Spring Boot (`it-spring`) | 48 | 168 | zrobione (1.36.0) |
| JWT, JWS, JWE i SD-JWT | 36 | | do zrobienia |
| OAuth 2.0 i OpenID Connect | 36 | | do zrobienia |
| Sieci | 48 | | do zrobienia |
| HTTP | 48 | | do zrobienia |
| REST API | 48 | | do zrobienia |
| Kryptografia, PKI i postkwantowa (+ dla praktyka) | 168 | | do przeglądu |
| Technologie AI | 36 | | do zrobienia |
| TLS | 132 | | do uzupełnienia |
| Spring: 5 modułów | 60 | | do zrobienia |

**Docker (1.35.0)** — 10 nowych zestawów (120 pytań):
- **obrazy od środka:** OCI (manifest, konfiguracja, warstwy), indeks wieloarchitekturowy, digest, dangling, history, save a export, rm w kolejnej warstwie, podpisy;
- **budowanie:** BuildKit, cache i secret w `RUN --mount`, ARG a hasła, buildx i ARM, QEMU, `$BUILDPLATFORM`, cache COPY i RUN, apt, `--no-cache` a `--pull`, cache w CI, SBOM;
- **sieć od środka:** DNAT, ufw a `DOCKER-USER`, DNS 127.0.0.11, domyślny bridge, host, macvlan, `internal`, dwie sieci, `host.docker.internal`, 127.0.0.1 a 0.0.0.0, MTU, reguły NAT;
- **dane i uprawnienia:** wolumen a bind mount, kopiowanie z obrazu do wolumenu, UID, SELinux `:Z`, tmpfs, kopia SQLite, `down -v`, prune, logi json-file, secrets, SD a SSD;
- **bezpieczeństwo:** `docker.sock`, capabilities, `--privileged`, seccomp, `no-new-privileges`, `read_only`, userns-remap, skanery CVE, distroless, wspólne jądro, `pids_limit`, porty baz;
- **Java w kontenerze:** sterta 25%, kod 137 i OOM, heap space a OOM kill, pamięć poza stertą i NMT, SIGTERM i forma powłoki, graceful shutdown, liczba CPU, Serial GC, warstwy Spring Boot, CDS, jlink;
- **compose w praktyce:** kolejność zmiennych, `.env` a `env_file`, override, profiles, polityki restartu, częściowe odtwarzanie, `service_completed_successfully`, logi, `config`, `run --rm`, nazwa projektu;
- **incydenty z logami (scenariusze):** exec format error, zajęty port, brak miejsca, UnknownHost a Connection refused, uprawnienia wolumenu, OOM, unhealthy (127), limit Docker Hub, pętla restartów, cicha emulacja, strefa czasowa;
- **znajdź błąd w konfiguracji (czytanie kodu):** sekret w ARG i ENV, forma powłoki, JDK zamiast JRE, apt w osobnych warstwach, localhost w compose, publiczny port bazy, brak healthchecku, `latest`, curl w distroless, brak `.dockerignore`, kolejność COPY;
- **projektowanie i kompromisy:** alpine (musl), jeden proces, compose a Kubernetes, konfiguracja poza obrazem, tagi, terminacja HTTPS, baza w kontenerze, aktualizacja bez przerwy, build w CI, sidecar, sekrety w plikach, pamięć Raspberry Pi.

Obrazki: 3 diagramy (indeks OCI, droga pakietu przez DNAT, SIGTERM i SIGKILL), 6 kart z kodem do przeglądu, 10 kart z logami. Rozwinięcia 20 nowych skrótów (R-81).

**Spring i Spring Boot (1.36.0)** — 10 nowych zestawów (120 pytań), bez powtórek z tematem „Spring: 5 modułów”:
- **kontener i cykl życia:** moment tworzenia proxy, runnery a ApplicationReadyEvent, @EventListener, ObjectProvider, nadpisywanie beanów, @Qualifier a @Primary, prototype i @PreDestroy, zasięg request w singletonie, leniwa inicjalizacja, raport warunków, SmartLifecycle, konstruktor;
- **konfiguracja i profile:** kolejność źródeł, plik obok JAR-a a profil, zmienne środowiskowe, grupy profili, configtree, @Validated, Duration, @ConfigurationProperties a @Value, ukrywanie wartości w env, sekrety poza JAR-em, grupy loggerów, logi JSON;
- **Web MVC w praktyce:** walidacja i 400, ProblemDetail, nieznane pola JSON, filtr a interceptor, limit uploadu, CORS z Security, ETag, ResponseEntity, CompletableFuture, encje a DTO, @JsonIgnore, negocjacja treści;
- **dane i transakcje:** wyjątki kontrolowane a rollback, readOnly, izolacja, @TransactionalEventListener, TransactionTemplate, IDENTITY a batch, Flyway, blokada optymistyczna, rollback-only, pula Hikari, outbox, Page a Slice;
- **Security w praktyce:** 401 a 403, CSRF przy sesji, kolejność reguł, {bcrypt}, weryfikacja JWT i aud, kontekst w @Async, limit prób logowania, Actuator, oauth2Login, sesja przy dwóch instancjach, dwa łańcuchy;
- **obserwowalność i produkcja:** liveness a readiness, Micrometer, traceId, zmiana poziomu logów, metryki Hikari, actuator startup, graceful shutdown, kardynalność tagów, traceId w błędzie, build-info, analiza pamięci;
- **wydajność i współbieżność:** jeden wątek @Scheduled, fixedRate a fixedDelay, wyjątki w @Async, cache bez limitu, przypięcie wątków wirtualnych, pula połączeń a wątki wirtualne, HTTP w transakcji, ObjectMapper, timeouty, ThreadLocal, szybszy start;
- **incydenty z logami:** zajęty port, brak DataSource, dwa beany, cykl zależności, wyczerpana pula, 403 przez CSRF, UnexpectedRollbackException, rekurencja JSON, blokada optymistyczna, 404 przez skanowanie pakietów, cache kontekstu testów, końcowy ukośnik;
- **znajdź błąd w kodzie:** IOException bez rollbacku, @Async z tej samej klasy, @Cacheable na metodzie prywatnej, @Value na polu statycznym, encja z hasłem w JSON, prototype w singletonie, HTTP w transakcji, harmonogram na malince;
- **projektowanie i kompromisy:** WebFlux a MVC, JPA a JdbcTemplate, modularny monolit, mikroserwisy, walidacja, zdarzenia, piramida testów, idempotencja, Config Server, encje a model domeny, zgodność API z apką offline, obraz natywny.

Obrazki Springa: diagram kolejności źródeł ustawień, 10 kart z logami, 10 kart z kodem. Rozwinięcia 7 nowych skrótów.

Historia:
- 2026-12-12: utworzone na prośbę rodzica: „w każdej kategorii mamy po 12 pytań — to zaledwie wierzchołek góry, jeśli mowa o jakiejkolwiek wartości edukacyjnej na poziomie od podstaw do seniora”. Ustalenia: wszystkie tematy po równo, ok. 150 pytań na temat, na poziomie seniora scenariusze, czytanie kodu i projektowanie, temat po temacie w PR-ach. Pierwszy: Docker (1.35.0).
- 2026-12-12: Spring i Spring Boot (1.36.0) na prośbę rodzica („Tak” — kontynuuj kolejnym tematem).

### R-90

**Flyway i stały identyfikator pytania**

- Obszar: Dane (A-02), materiał (R-75), postęp (R-19, R-25, R-39), trudność (R-70)
- Priorytet: POWINNA
- Etap: E2
- Status: zrobione

Baza będzie rosła do dziesiątek tysięcy pytań (materiał dla Sebastiana i „IT dla taty”), a zestawy będą poprawiane. Dotąd identyfikatorem pytania był klucz z treści („pytanie→odpowiedź”), więc poprawka literówki zerowała postęp, „poznane”, historię i trudność tego pytania.

**Schemat bazy — Flyway** (`server/src/main/resources/db/migration`):
- `V1__schemat.sql` — dotychczasowy `schema.sql`. Istniejąca baza bez historii migracji (malinka, kopie lokalne) dostaje *baseline* na wersji 1 i tego pliku nie wykonuje; nowa, pusta baza wykonuje go w całości.
- `V2__Kolumny_sprzed_Flywaya` (Java) — kolumny, które dotąd dodawał `SeedLoader` przy każdym starcie; uzupełnia tylko brakujące.
- `V3__staly_identyfikator_pytania.sql` — kolumna `item.content_key` (klucz z bieżącej treści) i indeksy.
- Flyway korzysta z puli aplikacji (dla SQLite pracuje na jednym połączeniu). Zmiany schematu odtąd tylko kolejnymi migracjami.

**Stały identyfikator pytania:**
- `item.item_key` raz nadany się nie zmienia — do niego przypięte są `progress`, `learned`, `answer_event`, `item_difficulty` i pula celu. Klienci (Ćwicz, apka na Androida) dostają go od serwera jak dotąd, bez zmian po ich stronie.
- Przy zapisie zestawu (`ItemMatcher`): ta sama treść → ten sam identyfikator; pozostałe → najbardziej podobne stare pytanie, jeśli podobieństwo ≥ 0,75 (to samo pytanie ze zmienioną odpowiedzią, ta sama odpowiedź z poprawionym pytaniem, drobne literówki); zupełnie nowe pytanie (np. nowy materiał na sprawdzian w tym samym zestawie) dostaje nowy identyfikator, żeby postęp z innego materiału nie przechodził. Nowe pytanie dostaje klucz z treści, z przyrostkiem `#2`, gdyby był zajęty.
- Oceny trudności z `seed/trudnosc.json` dopasowywane po `content_key`, zapisywane pod stałym identyfikatorem.

Testy: `MigracjaTest` — baza zbudowana jak na malince (schemat bez historii Flywaya, postęp, „poznane” i trudność po starych kluczach): baseline 1 → V2 → V3, dane zostają; poprawka literówki zachowuje identyfikator, postęp, „poznane” i trudność; zupełnie nowe pytanie dostaje nowy identyfikator.

Historia:
- 2026-12-13: na prośbę rodzica („baza będzie przyrastała w sposób znaczny… czy powinniśmy użyć Flywaya?” — „Oba”: Flyway i stały identyfikator). Wersja 1.37.0.

### R-91

**PIN ucznia i urządzenie przypisane do ucznia**

- Obszar: Konta (R-49, R-51), apka na Androida (R-84)
- Priorytet: MUSI
- Etap: E2
- Status: zrobione

Zgłoszenie rodzica: na ekranie „Kto się uczy?” widać wszystkich uczniów, więc Sebastian może wejść na tatę albo innego ucznia i robić jego testy. Ustalenie: oba rozwiązania naraz — PIN ucznia na webie i wspólnych urządzeniach, a tablet Sebastiana przypisany do niego.

**PIN ucznia (serwer i web):**
- rodzic ustawia albo usuwa PIN ucznia (4–8 cyfr) w panelu, zakładka uczniów (`PUT /api/students/{id}/pin`, tylko rodzic); uczeń bez PIN-u działa jak dotąd;
- skrót PIN-u w `student.pin_hash`: PBKDF2-HMAC-SHA256 z solą, format `pbkdf2$iteracje$sól$skrót` — ten sam sprawdza apka na Androidzie bez serwera;
- wybór ucznia z PIN-em: `POST /api/students/{id}/login {"pin"}` → token ucznia (`id.ważnyDo.HMAC`, 180 dni), wysyłany w nagłówku `X-Student-Token`; sekret HMAC w tabeli `app_secret` (migracja V4), nie trafia do kopii bazy dla apki;
- uczeń z PIN-em bez ważnego tokenu: 401 na jego cele, postęp, odpowiedzi, wznowienia i zmianę imienia; rodzic zalogowany w panelu — bez tokenu;
- po 5 złych PIN-ach przerwa 30 s, potem dłuższa (do 15 min), osobno dla każdego ucznia (429);
- web: na urządzeniu jest token tylko jednego ucznia; wybór ucznia z listy zawsze prosi o jego PIN, więc dziecko nie przełączy się na rodzica, który kiedyś wszedł z tego urządzenia. Odpowiedzi zapisane offline czekają w kolejce, aż uczeń znów wpisze PIN.

**Android:**
- ten sam PIN ucznia przy wyborze z listy (sprawdzany lokalnie, ze skrótu z bazy), rodzic ustawia go też w panelu w apce;
- panel rodzica → „To urządzenie należy do: …” — apka startuje od razu u tego ucznia, innych nie widać; zmiana tylko w panelu rodzica (PIN rodzica).

Testy: `PinUczniaTest` (serwer), testy apki na Androidzie.

Historia:
- 2026-12-13: zgłoszenie i ustalenia w rozmowie z rodzicem („na webie i na Androidzie”, połączenie obu rozwiązań). Wersja serwera 1.38.0.

### R-92

**Inżynieria oprogramowania: architektura i algorytmy**

- Obszar: Materiał (R-74, R-89)
- Priorytet: MOŻE
- Etap: E2
- Status: zrobione

Prośba rodzica: wzorce projektowe, SOLID, CQRS, DDD oraz algorytmy i struktury danych — od podstaw do seniora, nie sucha teoria, tylko **jaką sytuację rozwiązuje** dany wzorzec, żeby utrwalić to na dobre; przy algorytmach mocny nacisk na **złożoność (notacja O)**: dlaczego taka, na przykładach i liczbach, z czasem wykonania w różnych wariantach. Obszar ma się nazywać technicznie, a tematy być podzielone.

**Nazwa i podział:** obszar `it` = „Inżynieria oprogramowania”. Jeden obszar (cele są przypięte do obszaru), tematy w grupach z przedrostkiem w nazwie i w kolejności grup: *Infrastruktura* (Docker, Sieci, HTTP, TLS), *Bezpieczeństwo* (Kryptografia, Kryptografia dla praktyka, JWT, OAuth), *Java i Spring*, *Architektura* (Wzorce, SOLID, DDD, CQRS, REST), *Algorytmy* (Złożoność, Struktury danych, Algorytmy), *AI*. Istniejąca baza: migracja `V5__inzynieria_oprogramowania.sql` zmienia nazwy i kolejność.

**Nowe tematy (41 zestawów, 492 pytania):**
- **Architektura · Wzorce projektowe** (8): podstawy, kreacyjne, strukturalne, czynnościowe — każdy wzorzec od strony problemu („problem: … → który wzorzec?”); dwa zestawy sytuacji (sklep, integracje, edytor, gry; JDK i Spring); rozpoznaj wzorzec w kodzie (8 kart z kodem); pułapki i alternatywy (Service Locator, anemiczny model, sealed + switch zamiast Visitora);
- **Architektura · SOLID i czysty kod** (5): podstawy z DRY, KISS, YAGNI, Demeter; SRP i OCP oraz LSP, ISP i DIP — na kartach z naruszeniem i pytaniem o poprawkę; rozpoznaj naruszoną zasadę po sytuacji; senior (heksagonalna, Clean Architecture, ArchUnit, connascence);
- **Architektura · DDD** (5): język wszechobecny, poddomeny, konteksty; encje, obiekty wartości, agregaty, repozytoria, zdarzenia; mapa kontekstów (ACL, shared kernel, konformista, Conway); rozpoznaj i popraw w kodzie; senior;
- **Architektura · CQRS i event sourcing** (5): polecenia i zapytania, modele odczytu, spójność ostateczna; event sourcing (migawki, wersjonowanie, RODO); outbox, idempotencja, kolejność, sagi; praktyka w Springu; senior (pułapki, ADR);
- **Algorytmy · Złożoność i notacja O** (7): co mierzy O i dlaczego upraszczamy; policz z kodu (karty); pesymistyczna, średnia, zamortyzowana; **na liczbach** — ile operacji i ile czasu dla n = 10³…10⁹; kolekcje Javy; jak zejść z O(n²) do O(n); senior (cache, równoległość, B-drzewa, ReDoS);
- **Algorytmy · Struktury danych** (6): podstawy, HashMap od środka, drzewa i kopce, grafy, wybór struktury do sytuacji, senior;
- **Algorytmy · Sortowanie, grafy, programowanie dynamiczne** (5): wyszukiwanie, sortowanie, grafy, DP i zachłanne, senior.

Każde pytanie ma 3 błędne odpowiedzi, wyjaśnienie „dlaczego” (przy złożoności z liczbami) i ocenę trudności; 23 karty z kodem; 41 nowych rozwinięć skrótów (R-81).

Historia:
- 2026-12-13: prośba rodzica w rozmowie głosowej; nazwa „Inżynieria oprogramowania” i podział na grupy — ustalone. Wersja 1.39.0.

### A-01

**Co jest potrzebne do spełnienia R-34 (logowanie administratora)**

1. **Dlaczego nie da się tego zrobić na obecnym hostingu.** GitHub Pages serwuje tylko pliki statyczne. Bez serwera hasło i ustawienia musiałyby leżeć w kodzie strony albo w przeglądarce, więc każdy mógłby je podejrzeć lub zmienić. Ustawienia nie dotarłyby też na inne urządzenia ucznia. Prawdziwe logowanie wymaga serwera (R-24): na początku kontener Docker na laptopie rodzica, docelowo malinka.
2. **Serwer (kontener Docker):**
   - konta: administrator (rodzic) i uczeń; hasła przechowywane jako skrót (bcrypt/argon2), nigdy jawnie,
   - sesja w ciasteczku `HttpOnly` + `Secure`, wygasanie sesji, ograniczenie liczby prób logowania,
   - HTTPS w sieci domowej — **decyzja (2026-12-05): DuckDNS + Let's Encrypt + Traefik**:
     - darmowa subdomena DuckDNS (np. `nauka-seba.duckdns.org`) z rekordem A na **lokalny** adres serwera (np. 192.168.x.x) — niedostępna z internetu,
     - certyfikat Let's Encrypt metodą DNS-01 przez token DuckDNS (bez otwierania portów w routerze),
     - Traefik jako reverse proxy w osobnym kontenerze: wbudowana obsługa DuckDNS, automatyczne odnawianie certyfikatu,
     - zaufany certyfikat — nic nie trzeba instalować na urządzeniach ucznia; mikrofon (R-27) działa,
     - ryzyka: ochrona przed DNS rebinding w routerze/DNS operatora (wtedy wyjątek dla `duckdns.org`), zmiana lokalnego IP laptopa (rezerwacja DHCP),
     - token DuckDNS tylko w pliku `.env` poza repozytorium (nie commitować),
   - API: logowanie/wylogowanie, ustawienia ucznia (odczyt dla ucznia, zapis tylko dla admina), zestawy materiału (CRUD tylko admin), postęp (R-25),
   - baza: SQLite (jeden plik, łatwa kopia zapasowa).
3. **Zmiany w aplikacjach:** aplikacje czytają ustawienia i zestawy z serwera zamiast z przeglądarki; edytor zestawów i ustawienia przenoszą się do panelu administratora; uczeń widzi tylko przypisany materiał. W trybie offline aplikacja używa ostatnio pobranej kopii.
4. **Panel administratora (rozszerzenie R-26):** lista zestawów i modułów, przypisywanie do ucznia, liczba powtórek, rodzaj zadań, długość testu, termin sprawdzianu, podgląd postępów ucznia (łączy się z R-18).
5. **Technologia serwera — decyzja: Java** (2026-12-05). Framework: **Spring Boot** (2026-12-05): Spring Security (logowanie, sesje, BCrypt), Spring Data JPA, Flyway (migracje bazy). Do pracy na Raspberry Pi: JDK 17 (ARM64 i 32-bitowy ARMv7 — obrazy Javy 21 nie mają wersji 32-bit; zmiana 2026-12-06), SQLite przez JDBC, uruchamianie jako usługa systemd.
6. **Zależności i kolejność:** R-24 (hosting) → R-25 (postęp na serwerze) + R-36 (praca offline) → R-34 + R-26 (logowanie i panel) → R-27 (wymowa, wymaga HTTPS).
8. **Hosting na laptopie — konsekwencje (decyzja 2026-12-05):**
   - aplikacja działa tylko, gdy laptop jest włączony i nieuśpiony → stąd R-36 (praca bez serwera i synchronizacja),
   - stały adres w sieci domowej: rezerwacja DHCP w routerze (adres wpisany w DuckDNS),
   - port w zaporze laptopa otwarty tylko dla sieci domowej (nie publikować do internetu),
   - przeniesienie na malinkę = ten sam `docker compose` + przeniesienie wolumenu z bazą.
9. **Laptop: Windows + Docker Desktop (2026-12-05):**
   - kontenery linuksowe przez WSL2; porty 80/443 publikowane przez Docker Desktop na adresie laptopa,
   - reguła Zapory Windows dla portów 80 i 443 tylko w profilu sieci **prywatnej**; sieć domowa musi być oznaczona w Windows jako prywatna,
   - Docker Desktop: „Start Docker Desktop when you sign in”; kontenery z `restart: unless-stopped`,
   - uśpienie laptopa zatrzymuje serwer → R-36.
7. **Wariant przejściowy:** R-35 — PIN rodzica na urządzeniu, do zrobienia od razu na obecnej wersji.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: decyzja: serwer w Javie
- 2026-12-05: decyzja: Spring Boot
- 2026-12-05: decyzja: hosting najpierw na laptopie w Dockerze; dodano punkt 8 i R-36
- 2026-12-05: decyzja: HTTPS przez DuckDNS + Let's Encrypt + Traefik (zamiast Caddy z własnym CA)
- 2026-12-05: laptop: Windows + Docker Desktop (punkt 9)

### A-02

**Struktura danych na serwerze (propozycja)**

Dotyczy: R-23, R-25, R-34, R-36, R-37, R-18. Status: propozycja.

1. **Obszary i tematy** — `obszar` (angielski, matematyka), `temat` (np. „czasownik be”, „cechy podzielności”).
2. **Materiał** — `zestaw` (należy do tematu, nazwa, wersja) i `pytanie` (treść, odpowiedzi, błędne odpowiedzi, podpowiedź; dla modułów generowanych jak podzielność — reguła zamiast listy pytań). Materiał = „co w ogóle można ćwiczyć”.
3. **Ustawienia ucznia** — aktywne zestawy, rodzaj zadań, liczba powtórek, długość testu. Ustawienia = „co uczeń ćwiczy teraz” (R-34).
4. **Cel** — obszar, zakres, ilość, wymagane przećwiczenie, wskaźniki z progami, termin; status: aktywny / osiągnięty / zakończony (R-37). Ekran ucznia pokazuje tylko obszary z aktywnym celem (R-38).
5. **Postęp** — dla każdej pary uczeń–pytanie: poziom 0–5, dobre, złe, ostatnio ćwiczone (R-19, R-25).
6. **Sesje i testy** — data, tryb, liczba pytań, wynik; z nich liczone wskaźniki i trend (R-18, R-37).
7. **Konta** — rodzic (administrator), uczeń; struktura od razu pozwala na więcej niż jednego ucznia.
8. **Synchronizacja (R-36)** — każda zmiana postępu ma identyfikator i czas; aplikacja offline zbiera zmiany i wysyła je po powrocie serwera, serwer łączy je bez dublowania.

Zasada: materiał oddzielony od ustawień i celu, więc ten sam zestaw można włączyć innemu uczniowi lub w innym celu bez kopiowania.

Historia:
- 2026-12-05: utworzone
- 2026-12-05: punkt 4 — aktywny cel decyduje o tym, co widzi uczeń (R-38)
- 2026-12-05: zrealizowane w bazie (`server/src/main/resources/schema.sql`, od R-90 `db/migration/V1__schemat.sql`); materiał z aplikacji przeniesiony do bazy (`seed/materials.json`): angielski be, s, es, zwierzęta, Do/Does, Zrób pytanie, don't/doesn't, he/she/it; tabliczka 1–10; cechy podzielności
- 2026-12-06: tabela `learned` — pytania poznane w trybie nauki (R-39)
- 2026-12-06: materiał startowy dokładany przy każdym starcie serwera — brakujące obszary, tematy i zestawy trafiają też do istniejącej bazy, zmiany rodzica zostają (R-40, R-41, R-42)
- 2026-12-06: kolumna `goal.say_tries` — wymóg wymowy, najwyższa liczba prób (R-27); w istniejącej bazie dodawana przy starcie serwera
- 2026-12-07: kolumny `goal.mastered_level` (próg opanowania 1–5) i `goal.learn_first` (wymóg nauki przed testem) (R-54)
- 2026-12-07: kolumna `goal.options` (JSON) — kolejność, runda, długość testu, sposób odpowiadania i porównanie odpowiedzi (R-55, R-56)
- 2026-12-10: tabela `item_difficulty` (trudność 1–100 pytania) i kolumny `goal.selection`, `goal.pool_keys` — cel wg trudności z ustaloną listą pytań (R-70)

### A-03

**Skala materiału, praca offline i synchronizacja (dziesiątki tysięcy pytań)**

Dotyczy: R-36, R-43, R-74, R-75, R-84, R-89, R-90, A-02, apka na Androida (`android-training-app`). Status: zatwierdzona (2026-12-20), rozpisana na R-95–R-105.

Zgłoszenie rodzica — problemy do analizy:
1. korzystanie poza domem bez internetu,
2. wersja web i APK oraz przenoszenie bazy,
3. generowanie materiału jako plik SQL — niespójny materiał i wyniki,
4. poprawianie jakości pytań, dodawanie diagramów, rysunków i kodu do istniejących pytań,
5. import materiału do webu i uzupełnianie brakującego materiału.

Założenie skali: docelowo dziesiątki tysięcy pytań, często z kodem, diagramami i obrazkami.

**Wspólna przyczyna:** materiał nie ma jednego źródła prawdy ani jednej drogi do bazy (seed w JAR-ze, edycja w panelu, pliki SQL), a telefon przenosi całą bazę zamiast synchronizować zmiany.

**1. Rachunek (30 000 pytań)**
- tekst z kodem: ok. 1–2 KB na pytanie → 30–60 MB,
- obrazek w co trzecim pytaniu: 10 000 × ok. 50 KB (PNG) → ok. 500 MB; te same diagramy jako SVG (ok. 10 KB) → ok. 100 MB,
- wniosek: o rozmiarze decydują obrazki, nie tekst; dziś `seed/materials.json` ma ok. 500 KB, przy docelowej skali byłby to plik rzędu kilkudziesięciu MB.

**2. Praca poza domem (problem 1)**
- `nauka-seb.duckdns.org` wskazuje lokalny adres malinki — poza domem web nie działa nawet z internetem; kolejka odpowiedzi (R-36) nie pomoże, jeśli strona się nie załaduje,
- bez internetu: web jako PWA (Service Worker) — strona i materiał aktywnego celu zapisane w urządzeniu, odpowiedzi w kolejce do wysłania po powrocie sieci; apka na Androida działa offline już teraz,
- poza domem z internetem: Tailscale (VPN) na malince i urządzeniach — malinka nie jest wystawiona do internetu, certyfikat Let's Encrypt (DNS-01) działa bez zmian; alternatywa Cloudflare Tunnel wystawia aplikację publicznie i wymaga mocniejszego zabezpieczenia.

**3. Web i APK, przenoszenie bazy (problem 2)**
- dziś: plik `.db` z serwera do telefonu (R-84), eksport z telefonu jako cała kopia — nic się nie scala, postęp z jednego urządzenia nadpisuje drugi,
- propozycja: apka jako klient REST API, tak jak web:
  - materiał pobierany przyrostowo po wersji zestawu, tylko dla aktywnych celów („paczka offline” celu: cel z 500 pytaniami to kilka MB),
  - obrazki pobierane po skrócie, tylko te, których w telefonie jeszcze nie ma,
  - odpowiedzi wysyłane jako zdarzenia z UUID; serwer przyjmuje je idempotentnie (powtórne wysłanie nic nie dubluje),
- dziennik zdarzeń odpowiedzi jest źródłem prawdy, postęp to widok z niego przeliczany — dwa urządzenia offline nie nadpisują sobie wyników,
- plik `.db` zostaje tylko jako kopia zapasowa i pierwsze uruchomienie.

**4. Materiał jako SQL (problem 3)**
- SQL wpisany prosto do bazy omija `ItemMatcher`, stały identyfikator (R-90), walidację i obrazki: kolizje kluczy, wyniki przypięte do złych pytań, ryzyko nadpisania przez materiał startowy,
- propozycja — format kanoniczny:
  - jeden plik JSON na zestaw, z jawnym, stałym `id` każdego pytania nadanym w pliku (np. `it-tls-sn-07`) i skrótem treści zestawu,
  - obrazki obok, nazwane skrótem SHA-256,
  - nigdy żadnych wyników ani postępu w plikach materiału,
- materiał poza JAR-em i bez ładowania przy każdym starcie: import pomija zestawy o niezmienionym skrócie (aktualizacja 3 zestawów z 2 500 przetwarza tylko te 3).

**5. Jakość i poprawki pytań (problem 4)**
- stały `id` z pliku źródłowego zamiast dopasowania po podobieństwie ≥ 0,75 — duża poprawka (np. dopisanie kodu) nie może zerować postępu,
- kod jako tekst z podświetlaniem, nie obrazek (wyszukiwalny, łatwy do poprawki, czytelny na telefonie),
- diagramy jako źródło tekstowe (Mermaid albo SVG), renderowane do SVG w CI, nie na malince; PNG tylko dla zrzutów ekranu, konwertowane do WebP,
- kontrole w CI dla każdego zestawu:
  - schemat i unikalne `id`,
  - istniejące obrazki,
  - kod z pytań się kompiluje, a wyniki i logi są liczone prawdziwym kodem (jak w R-88),
  - zbliżona długość odpowiedzi (długość nie może zdradzać poprawnej),
  - jest wyjaśnienie,
- przy tej skali nie da się wszystkiego przejrzeć ręcznie: losowa próbka do przeglądu oraz przycisk „🚩 Zgłoś pytanie” (z krótkim powodem) w webie i apce; zgłoszenia trafiają do kolejki poprawek.

**6. Import i uzupełnianie braków (problem 5)**
- import paczki `.zip` (zestawy JSON + obrazki) w panelu rodzica, najpierw na sucho: nowe, zmienione, usunięte pytania i brakujące obrazki; dopiero potem „Zastosuj”,
- raport braków (rozszerzenie `/api/obrazy/brakujace`): brakujące obrazki, tematy poniżej celu ok. 150 pytań (R-89), pytania bez wyjaśnienia — raport jest zarazem listą zadań do wygenerowania,
- generowanie temat po temacie, paczkami po 100–200 pytań, w formacie kanonicznym, każda paczka w osobnym PR przez kontrole CI.

**7. Serwer i panel przy tej skali**
- stan obecny (sprawdzony w kodzie): obrazki wgrane przez rodzica leżą na serwerze jako pliki (`/data/obrazy`); BLOB-y w tabeli `obraz_plik` powstają tylko w kopii bazy dla telefonu (R-84); rysunki dołączone do aplikacji (`apps/obrazy`, ok. 480 plików) są w JAR-ze serwera i osobno w paczce APK,
- problem przy przyroście: każdy nowy rysunek z materiału wymaga nowego wydania serwera **i** apki, a kopia bazy dla telefonu rośnie o wszystkie obrazki rodzica,
- propozycja: jeden magazyn obrazków na serwerze, pliki nazwane skrótem SHA-256 (identyczny obrazek zapisany raz, baza trzyma tylko odnośnik); obrazki z paczek materiału trafiają tam przy imporcie, a nie do JAR-a i APK,
- obrazki serwuje nginx bezpośrednio, z długim cache (nazwa = skrót, więc plik się nie zmienia), bez Springa — ważne na Raspberry Pi 2,
- panel rodzica: wyszukiwanie po `id`, temacie i treści (SQLite FTS5) oraz filtry: bez obrazka, zgłoszone, z niską skutecznością.

**8. Wytrzymałość przy dużym przyroście (100 000 pytań)**
- baza SQLite: 100–200 MB tekstu, FTS5 w ułamkach sekundy — bez zastrzeżeń,
- wyniki: ok. 1 000 odpowiedzi dziennie → ok. 365 000 zdarzeń po ok. 100 B → ok. 40 MB rocznie,
- obrazki: nawet 1 GB to ok. 0,2% dysku 512 GB,
- telefon: tylko aktywne cele (500 pytań → kilka MB), niezależnie od wielkości całej bazy,
- import przyrostowy po skrócie zestawu: paczka 200 pytań wczytuje tylko te 200,
- słaby punkt — sprzęt: Raspberry Pi 2 (1 GB RAM) z nginx, Uptime Kuma, Beszel, Portainer i File Browser; Spring Boot ok. 300–400 MB; pełny import od zera może trwać minuty,
- obrazki binarne (PNG, WebP) w gicie rosną w historii na zawsze — przy setkach MB: Git LFS albo magazyn poza repo; tekst (JSON, SVG, Mermaid) w gicie bez problemu,
- kontrola jakości: przy tej skali tylko automatyczna (CI) i ze zgłoszeń.

**Progi do obserwacji (Beszel, Uptime Kuma) — sygnał do wymiany malinki (np. na Raspberry Pi 5, 4–8 GB RAM; ten sam compose i kopia wolumenu):**

| Wskaźnik | Próg |
|---|---|
| zajęta pamięć RAM (średnio z doby) | > 85% albo stałe użycie swapu |
| czas pełnego importu materiału od zera | > 5 min |
| czas odpowiedzi API (95% żądań) | > 1 s |
| rozmiar pliku bazy | > 1 GB |
| wolne miejsce na SSD | < 20% |

**9. Kolejność (zatwierdzona 2026-12-20)**
1. format kanoniczny z jawnym `id`, paczka materiału, magazyn obrazków po skrócie, import na sucho, kontrole CI i raport braków (problemy 3 i 5) — R-95–R-99,
2. synchronizacja apki przez API i dziennik zdarzeń (problem 2) — R-100,
3. PWA i dostęp spoza domu (problem 1) — R-101, R-102,
4. zgłaszanie pytań i wyszukiwanie w panelu (problem 4) — R-103, R-104,
5. progi sprzętowe w monitoringu — R-105.

Pierwsza paczka materiału w nowym formacie: R-93 i R-94.

Historia:
- 2026-12-20: utworzone na prośbę rodzica: analiza pięciu problemów (offline poza domem, web i APK z przenoszeniem bazy, materiał jako SQL, jakość i wzbogacanie pytań, import i braki) przy założeniu „dziesiątki tysięcy pytań, często rozbudowanych o kod, diagramy i obrazki”
- 2026-12-20: na prośbę rodzica dopisany rachunek wytrzymałości przy 100 000 pytań i progi sprzętowe (punkt 8)
- 2026-12-20: zatwierdzona („rozpocznij realizować”); punkt 7 poprawiony po sprawdzeniu kodu — obrazki rodzica już są plikami na serwerze, BLOB-y tylko w kopii dla telefonu, a problemem jest dołączanie rysunków materiału do JAR-a i APK; kolejność zmieniona: najpierw format, paczka i magazyn obrazków; rozpisana na R-95–R-105
