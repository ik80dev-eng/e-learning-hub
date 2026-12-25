# Pokrycie testami

Stan z 2026-12-25 13:55 UTC, commit `a3c4652` na main.

![wymagania z testami: 94/100 (94%)](https://img.shields.io/badge/wymagania%20z%20testami-94%2F100%20(94%25)-brightgreen) ![kod Java: 94,5%](https://img.shields.io/badge/kod%20Java-94%2C5%25-brightgreen) ![kod JavaScript: 96,7%](https://img.shields.io/badge/kod%20JavaScript-96%2C7%25-brightgreen) ![kod razem: 95,7%](https://img.shields.io/badge/kod%20razem-95%2C7%25-brightgreen)

Cel: **100%** wymagań z testami i 100% kodu wykonanego w testach. Liczone automatycznie po każdej zmianie (GitHub Actions); wymaganie jest pokryte, gdy ma test, który przeszedł, z jego numerem w nazwie — `@DisplayName("[R-66] …")` w Javie, `test("[R-66] …")` w testach end-to-end. Liczą się wymagania wdrożone (status „zrobione” albo „w toku”, także gdy w historii jest „w toku”).

| Co | Pokrycie | |
|---|---|---|
| Wymagania z testami | **94 z 100** (94%) | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| Kod Java (serwer, testy JUnit) — linie | 94,5% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| Kod JavaScript (aplikacje i panel, testy end-to-end) — linie | 96,7% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |

<details open><summary><b>Wymagania wg obszaru</b></summary>

| Obszar | Z testami | |
|---|---|---|
| Materiał | 11 z 17 | 🟩🟩🟩🟩🟩🟩⬜⬜⬜⬜ |
| Angielski | 2 z 2 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Aplikacja | 3 z 3 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Dane | 3 z 3 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Dźwięk | 1 z 1 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Jakość | 2 z 2 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Konta | 1 z 1 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Logika | 1 z 1 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Matematyka | 9 z 9 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Motywacja | 4 z 4 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Nauka | 10 z 10 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Panel rodzica | 3 z 3 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Platforma | 8 z 8 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Przyroda | 2 z 2 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Rodzic | 18 z 18 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Rodzic, Uczeń | 1 z 1 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Scratch | 3 z 3 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| System | 2 z 2 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Technika | 4 z 4 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Uczeń | 4 z 4 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Wymowa | 1 z 1 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Zadania | 1 z 1 | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |

</details>

<details><summary><b>Wszystkie wymagania i ich testy</b></summary>

| ID | Wymaganie | Status | Testy Java | Testy e2e | |
|---|---|---|---|---|---|
| [R-01](WYMAGANIA.md#r-01) | Import zestawu przez wklejenie tekstu | zrobione | 2 | 2 | ✅ |
| [R-02](WYMAGANIA.md#r-02) | Rozszerzony format linijki | zrobione | 2 | 1 | ✅ |
| [R-03](WYMAGANIA.md#r-03) | Podgląd przed zapisem | zrobione | 2 | 2 | ✅ |
| [R-04](WYMAGANIA.md#r-04) | Wiele zestawów | zrobione |  | 2 | ✅ |
| [R-05](WYMAGANIA.md#r-05) | Zestaw ze zdjęcia podręcznika | zatwierdzone |  |  | ➖ nie wdrożone |
| [R-06](WYMAGANIA.md#r-06) | Zaliczenie po N poprawnych z rzędu | zrobione |  | 1 | ✅ |
| [R-07](WYMAGANIA.md#r-07) | Błąd zeruje serię | zrobione |  | 1 | ✅ |
| [R-08](WYMAGANIA.md#r-08) | Poprawienie po błędzie | zrobione |  | 1 | ✅ |
| [R-09](WYMAGANIA.md#r-09) | Runda do skutku | zrobione |  | 1 | ✅ |
| [R-10](WYMAGANIA.md#r-10) | Wybór i wpisywanie | zrobione |  | 2 | ✅ |
| [R-11](WYMAGANIA.md#r-11) | Dyktando i układanie zdań | zatwierdzone |  |  | ➖ nie wdrożone |
| [R-12](WYMAGANIA.md#r-12) | Widoczny postęp | zrobione |  | 1 | ✅ |
| [R-13](WYMAGANIA.md#r-13) | Przerwa bez utraty postępu | zrobione |  | 1 | ✅ |
| [R-14](WYMAGANIA.md#r-14) | Podsumowanie rundy | zrobione |  | 1 | ✅ |
| [R-15](WYMAGANIA.md#r-15) | Czytanie odpowiedzi | zrobione |  | 1 | ✅ |
| [R-16](WYMAGANIA.md#r-16) | Działa na Windowsie offline | zrobione |  | 1 | ✅ |
| [R-17](WYMAGANIA.md#r-17) | Powtórka następnego dnia | zrobione |  | 1 | ✅ |
| [R-18](WYMAGANIA.md#r-18) | Raport dla rodzica | zrobione | 1 | 1 | ✅ |
| [R-19](WYMAGANIA.md#r-19) | Poziom opanowania 0–5 | zrobione | 1 | 1 | ✅ |
| [R-20](WYMAGANIA.md#r-20) | Słabe pytania częściej | zrobione |  | 1 | ✅ |
| [R-21](WYMAGANIA.md#r-21) | Tryb „tylko moje błędy” | zrobione |  | 1 | ✅ |
| [R-22](WYMAGANIA.md#r-22) | Ekran postępów | zrobione |  | 1 | ✅ |
| [R-23](WYMAGANIA.md#r-23) | Wiele modułów | zrobione |  | 4 | ✅ |
| [R-24](WYMAGANIA.md#r-24) | Hosting w kontenerze Docker (laptop, potem malinka) | zrobione | 1 |  | ✅ |
| [R-25](WYMAGANIA.md#r-25) | Wspólny postęp | zrobione | 2 | 1 | ✅ |
| [R-26](WYMAGANIA.md#r-26) | Panel rodzica | zrobione |  | 1 | ✅ |
| [R-27](WYMAGANIA.md#r-27) | Sprawdzanie wymowy (rozpoznawanie mowy) | zrobione | 1 | 2 | ✅ |
| [R-28](WYMAGANIA.md#r-28) | Punktowa ocena wymowy | zatwierdzone |  |  | ➖ nie wdrożone |
| [R-29](WYMAGANIA.md#r-29) | Moduł: cechy podzielności | zrobione |  | 1 | ✅ |
| [R-30](WYMAGANIA.md#r-30) | Wyjaśnienie błędu | zrobione |  | 1 | ✅ |
| [R-31](WYMAGANIA.md#r-31) | Tryb nauki | zrobione |  | 1 | ✅ |
| [R-32](WYMAGANIA.md#r-32) | Tryb testu | zrobione |  | 1 | ✅ |
| [R-33](WYMAGANIA.md#r-33) | Opanowanie materiału | zrobione |  | 1 | ✅ |
| [R-34](WYMAGANIA.md#r-34) | Logowanie administratora i ustawienia ucznia | w toku | 7 | 1 | ✅ |
| [R-35](WYMAGANIA.md#r-35) | Tymczasowy tryb rodzica z PIN-em (bez serwera) | wyłączone |  |  | ➖ nie wdrożone |
| [R-36](WYMAGANIA.md#r-36) | Praca bez serwera i synchronizacja | zrobione | 2 | 1 | ✅ |
| [R-37](WYMAGANIA.md#r-37) | Cel nauki i wskaźniki | zrobione | 3 | 2 | ✅ |
| [R-38](WYMAGANIA.md#r-38) | Ekran startowy tylko z bieżącym celem | zrobione | 1 | 1 | ✅ |
| [R-39](WYMAGANIA.md#r-39) | Najpierw cały materiał w trybie nauki, potem test | zrobione | 3 | 2 | ✅ |
| [R-40](WYMAGANIA.md#r-40) | Zamiana jednostek | zrobione | 1 |  | ✅ |
| [R-41](WYMAGANIA.md#r-41) | Data i czas: zegar, upływ czasu, kalendarz | zrobione | 1 | 1 | ✅ |
| [R-42](WYMAGANIA.md#r-42) | Kierunki świata | zrobione | 1 |  | ✅ |
| [R-43](WYMAGANIA.md#r-43) | Obrazki i rysunki w pytaniach | zrobione | 4 | 3 | ✅ |
| [R-44](WYMAGANIA.md#r-44) | Europa: kraj na mapie i flagi | zrobione | 1 | 1 | ✅ |
| [R-45](WYMAGANIA.md#r-45) | Słówka z obrazków: przedmioty, czynności, kolory, pory roku | zrobione | 1 | 1 | ✅ |
| [R-46](WYMAGANIA.md#r-46) | Rozumienie ze słuchu | zrobione | 1 | 2 | ✅ |
| [R-47](WYMAGANIA.md#r-47) | Wyszukiwarka celów | zrobione |  | 1 | ✅ |
| [R-48](WYMAGANIA.md#r-48) | Wersja, „Co nowego” i lista funkcji | zrobione | 1 | 1 | ✅ |
| [R-49](WYMAGANIA.md#r-49) | Imię ucznia | zrobione | 1 | 2 | ✅ |
| [R-50](WYMAGANIA.md#r-50) | Statystyki ucznia dla całego materiału | zrobione | 1 | 2 | ✅ |
| [R-51](WYMAGANIA.md#r-51) | Kilku uczniów | zrobione | 1 | 1 | ✅ |
| [R-52](WYMAGANIA.md#r-52) | Zadania logiczne jak w testach Mensa | zrobione | 1 | 1 | ✅ |
| [R-53](WYMAGANIA.md#r-53) | Przerwana runda wraca w tym samym miejscu | zrobione | 2 | 1 | ✅ |
| [R-54](WYMAGANIA.md#r-54) | Cel ustawiany suwakami; próg opanowania i wymóg nauki przed testem w celu | zrobione | 30 | 1 | ✅ |
| [R-55](WYMAGANIA.md#r-55) | Kolejność pytań i długość rundy oraz testu w celu | zrobione | 31 | 2 | ✅ |
| [R-56](WYMAGANIA.md#r-56) | Sposób odpowiadania i zasady sprawdzania wpisanej odpowiedzi w celu | zrobione | 32 | 2 | ✅ |
| [R-57](WYMAGANIA.md#r-57) | Testy end-to-end w prawdziwej przeglądarce | zrobione |  | 1 | ✅ |
| [R-58](WYMAGANIA.md#r-58) | Wspólne moduły frontendu i sprawdzanie typów bez kompilacji | zrobione |  | 2 | ✅ |
| [R-59](WYMAGANIA.md#r-59) | Panel rodzica na komponentach (Preact + htm, bez budowania) | w toku |  | 2 | ✅ |
| [R-60](WYMAGANIA.md#r-60) | Jedno źródło zasad celu: zakresy i wartości domyślne z serwera | zatwierdzone |  |  | ➖ nie wdrożone |
| [R-61](WYMAGANIA.md#r-61) | Samouczki: kategorie i wgrywanie (rodzic) | zrobione | 3 | 2 | ✅ |
| [R-62](WYMAGANIA.md#r-62) | Samouczki: przeglądanie i pobieranie (uczeń) | zrobione | 1 | 1 | ✅ |
| [R-63](WYMAGANIA.md#r-63) | Kolejność samouczków i „zrobione” | zatwierdzone |  |  | ➖ nie wdrożone |
| [R-64](WYMAGANIA.md#r-64) | Projekty ucznia do sprawdzenia przez rodzica | zatwierdzone |  |  | ➖ nie wdrożone |
| [R-65](WYMAGANIA.md#r-65) | Pliki samouczków na malince: typy, limity, kopia zapasowa | zrobione | 2 |  | ✅ |
| [R-66](WYMAGANIA.md#r-66) | Dokończenie przerwanego testu i rundy na innym urządzeniu | zrobione | 1 | 2 | ✅ |
| [R-67](WYMAGANIA.md#r-67) | Data i czas: uczeń ustawia wskazówki zegara (godzina, za ile, ile temu) | zrobione | 2 | 2 | ✅ |
| [R-68](WYMAGANIA.md#r-68) | Nazwa celu układa się z zaznaczonych zestawów i terminu | zrobione |  | 1 | ✅ |
| [R-69](WYMAGANIA.md#r-69) | Efekty dźwiękowe przy dobrej i złej odpowiedzi, włączane w celu | zrobione | 1 | 2 | ✅ |
| [R-70](WYMAGANIA.md#r-70) | Cel z pytań wg trudności 1–100 z wybranych tematów obszaru | zrobione | 7 | 1 | ✅ |
| [R-71](WYMAGANIA.md#r-71) | Cała funkcjonalność przez REST API: nauka i test liczone na serwerze, OpenAPI | w toku | 6 |  | ✅ |
| [R-72](WYMAGANIA.md#r-72) | Wygląd „klocki i bloki”: niebo z kanciastymi chmurami, ziemia z bloków, karty i przyciski jak klocki | zrobione |  | 1 | ✅ |
| [R-73](WYMAGANIA.md#r-73) | Tokeny JWT (JWS ES256) dla skryptów, JWKS z rotacją i laboratorium tokenów w panelu | zrobione | 4 | 1 | ✅ |
| [R-74](WYMAGANIA.md#r-74) | Moduły „IT dla taty”: Docker, Spring, JWT/JWS/JWE i SD-JWT, OAuth i OpenID, AI — po 3 poziomy | zrobione | 2 |  | ✅ |
| [R-75](WYMAGANIA.md#r-75) | Diagramy w wyjaśnieniach pytań IT i przykłady konfiguracji (Dockerfile, compose, Spring) z kodem na obrazku | zrobione | 4 | 1 | ✅ |
| [R-76](WYMAGANIA.md#r-76) | Moduł IT „Sieci”: DNS, proxy i reverse proxy, VIP, terminacja HTTPS, mTLS, WAF — 4 zestawy z diagramami i konfiguracją | zrobione | 1 |  | ✅ |
| [R-77](WYMAGANIA.md#r-77) | Moduł IT „Kryptografia, PKI i postkwantowa”: podstawy, PKI i PKCS, ML-KEM/ML-DSA i podpis elektroniczny, przykłady OpenSSL i Java | zrobione | 2 |  | ✅ |
| [R-78](WYMAGANIA.md#r-78) | Moduł IT „HTTP: protokół i nagłówki”: metody, kody, nagłówki, ciasteczka, cache, CORS, nagłówki bezpieczeństwa, HTTP/2 i HTTP/3 | zrobione | 1 |  | ✅ |
| [R-79](WYMAGANIA.md#r-79) | Motyw „klocki i bloki” osobno dla każdego ucznia (domyślnie tylko Sebastian); przełącznik w panelu rodzica | zrobione | 1 | 1 | ✅ |
| [R-80](WYMAGANIA.md#r-80) | Moduł IT „REST API”: zasoby i metody, kody, stronicowanie, Problem Details, idempotentność, blokada optymistyczna, wersjonowanie, HATEOAS, bezpieczeństwo API | zrobione | 1 |  | ✅ |
| [R-81](WYMAGANIA.md#r-81) | Rozwinięcia skrótów (VIP, WAF, JWT…) pod pytaniem w modułach IT | zrobione |  | 1 | ✅ |
| [R-82](WYMAGANIA.md#r-82) | Zmiana sposobu odpowiadania (wybór / wpisywanie) w istniejącym celu, bez utraty postępu | zrobione |  | 1 | ✅ |
| [R-83](WYMAGANIA.md#r-83) | Zmiana pozostałych ustawień istniejącego celu (powtórki, runda, test, sprawdzanie, wskaźniki, termin) bez utraty postępu | zrobione |  | 1 | ✅ |
| [R-85](WYMAGANIA.md#r-85) | Odświeżenie strony po końcu rundy lub testu nie zaczyna nowej — zostaje ekran końca | zrobione |  | 1 | ✅ |
| [R-84](WYMAGANIA.md#r-84) | Pobranie bazy do apki na Androida (nauka bez internetu) | zrobione | 2 | 1 | ✅ |
| [R-86](WYMAGANIA.md#r-86) | Moduł IT „TLS”: od podstaw po seniora (logi OpenSSL, tshark, Java, nginx, mTLS, incydenty) — uzgadnianie 1.3, ECDHE i PFS, klucze, wznowienie i 0-RTT, SNI i ECH, OCSP i CT, ataki, postkwantowe uzgadnianie, konfiguracje | zrobione |  |  | ⬜ brak testu |
| [R-87](WYMAGANIA.md#r-87) | Moduł IT „Spring: 5 najważniejszych modułów”: Core, Boot, Web MVC, Data JPA, Security — od podstaw po eksperta | zrobione |  |  | ⬜ brak testu |
| [R-88](WYMAGANIA.md#r-88) | Moduł IT „Kryptografia dla praktyka (senior)”: szyfry blokowe i strumieniowe, tryby, OTP, skróty, MAC/HMAC/Poly1305, DH, RSA, krzywe, postkwantowe, HOTP/TOTP, hasła, wydajność, kod Java i Python, logi błędów — z wektorami testowymi, historią i animacjami | zrobione |  |  | ⬜ brak testu |
| [R-89](WYMAGANIA.md#r-89) | Pogłębienie wszystkich tematów „IT dla taty” do ok. 150 pytań na temat — od podstaw po seniora, z zadaniami: scenariusze i incydenty, czytanie kodu i konfiguracji, projektowanie i kompromisy | w trakcie | 1 |  | ➖ nie wdrożone |
| [R-90](WYMAGANIA.md#r-90) | Migracje schematu Flywayem i stały identyfikator pytania: poprawka treści w zestawie nie zeruje postępu | zrobione | 3 |  | ✅ |
| [R-91](WYMAGANIA.md#r-91) | PIN ucznia (web i Android) i tablet przypisany do jednego ucznia — dziecko nie wejdzie na innego ucznia | zrobione | 2 |  | ✅ |
| [R-92](WYMAGANIA.md#r-92) | „Inżynieria oprogramowania” (dawniej „IT dla taty”), tematy w grupach; nowe tematy: wzorce projektowe, SOLID, DDD, CQRS, złożoność i notacja O, struktury danych, algorytmy | zrobione | 1 |  | ✅ |
| [R-93](WYMAGANIA.md#r-93) | Nowy temat „Bezpieczeństwo · Kryptografia postkwantowa” (ok. 150 pytań): podpis kwalifikowany i CUZ, Java, TLS, migracja | zrobione |  |  | ⬜ brak testu |
| [R-94](WYMAGANIA.md#r-94) | Nowa grupa i temat „Obliczenia kwantowe · Komputery kwantowe” (ok. 150 pytań), od podstaw do eksperta | zrobione |  |  | ⬜ brak testu |
| [R-95](WYMAGANIA.md#r-95) | Format kanoniczny materiału: jeden plik JSON na zestaw, stałe `id` pytań w pliku, skrót treści | zrobione | 1 | 1 | ✅ |
| [R-96](WYMAGANIA.md#r-96) | Import paczki materiału z podglądem zmian (na sucho) i przyrostowo po skrócie | zrobione | 4 | 1 | ✅ |
| [R-97](WYMAGANIA.md#r-97) | Magazyn obrazków po skrócie SHA-256, serwowany przez nginx | w toku | 1 |  | ✅ |
| [R-98](WYMAGANIA.md#r-98) | Kontrole jakości materiału w CI | zrobione | 3 | 1 | ✅ |
| [R-99](WYMAGANIA.md#r-99) | Raport braków materiału | zrobione | 1 | 1 | ✅ |
| [R-100](WYMAGANIA.md#r-100) | Synchronizacja apki na Androida przez API i dziennik zdarzeń | zatwierdzone |  |  | ➖ nie wdrożone |
| [R-101](WYMAGANIA.md#r-101) | Web jako PWA działająca bez internetu | w toku |  | 2 | ✅ |
| [R-102](WYMAGANIA.md#r-102) | Dostęp spoza domu bez wystawiania malinki do internetu | zatwierdzone |  |  | ➖ nie wdrożone |
| [R-103](WYMAGANIA.md#r-103) | Zgłaszanie pytania z aplikacji | w toku | 3 | 1 | ✅ |
| [R-104](WYMAGANIA.md#r-104) | Wyszukiwanie i filtry materiału w panelu | zatwierdzone |  |  | ➖ nie wdrożone |
| [R-105](WYMAGANIA.md#r-105) | Progi sprzętowe w monitoringu | zatwierdzone |  |  | ➖ nie wdrożone |
| [R-106](WYMAGANIA.md#r-106) | Wygodny wybór zestawów przy ustawianiu celu | zrobione |  | 2 | ✅ |
| [R-107](WYMAGANIA.md#r-107) | Cel wg trudności z pytań z paczek | zrobione |  | 1 | ✅ |
| [R-108](WYMAGANIA.md#r-108) | Nowa grupa „Tożsamość i podpis” (7 tematów, 672 pytania): eIDAS 2.0 i ARF, OpenID4VCI/VP i HAIP, mdoc/SD-JWT VC/BBS, formaty ETSI, walidacja i listy zaufania, podpis zdalny, PKI i ASN.1 | zrobione |  |  | ⬜ brak testu |
| [R-109](WYMAGANIA.md#r-109) | Panel rodzica czytelny na co dzień: „Przegląd” na start, zwięzła karta celu, wyszukiwarka zestawów, zakładka w adresie | zrobione |  | 3 | ✅ |
| [R-110](WYMAGANIA.md#r-110) | Panel rodzica, część 2: zakładka „Uczniowie”, PIN w okienku, komunikaty „Zapisano”, podgląd zestawu, podpowiedzi dotykiem | zrobione |  | 3 | ✅ |
| [R-111](WYMAGANIA.md#r-111) | Ścieżka nauki: materiał etapami, porcja dnia (nowe + powtórki), samoczynne przejście do kolejnego etapu, obok zwykłego celu | zrobione | 2 | 1 | ✅ |
| [R-112](WYMAGANIA.md#r-112) | Dodawanie sposobami (do 100): trzy sposoby z książki, krok po kroku | zrobione | 1 | 1 | ✅ |

</details>

<details><summary><b>Pokrycie kodu wg części</b></summary>

| Część | Linie | Gałęzie | |
|---|---|---|---|
| Java `db.migration` | 81% (17/21) | 55,6% | 🟩🟩🟩🟩🟩🟩🟩🟩⬜⬜ |
| Java `token` | 87,4% (174/199) | 75,6% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| Java `paczka` | 90,1% (354/393) | 63,4% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| Java `resume` | 92,6% (50/54) | 76,7% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| Java `app` | 93,7% (149/159) | 75,5% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| Java `(główny)` | 94,8% (110/116) | 72,7% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| Java `learn` | 95% (383/403) | 70,6% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Java `goal` | 95,6% (390/408) | 78,2% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Java `progress` | 95,7% (45/47) | 92,2% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Java `material` | 95,9% (257/268) | 80,7% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Java `images` | 96,8% (92/95) | 54,5% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Java `baza` | 97,1% (34/35) | 71,4% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Java `tutorials` | 99,5% (183/184) | 80,1% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Java `zgloszenia` | 100% (51/51) | 68,8% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Java `difficulty` | 100% (90/90) | 89,2% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| Java `stats` | 100% (101/101) | 73,1% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `index.html` | 82% (105/128) | 69,6% | 🟩🟩🟩🟩🟩🟩🟩🟩⬜⬜ |
| JS `apps/info/index.html` | 89,5% (17/19) | 75% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| JS `server/src/main/resources/static/admin/przeglad.js` | 92,6% (50/54) | 78,2% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| JS `server/src/main/resources/static/admin/paczki.js` | 92,9% (78/84) | 70,9% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| JS `apps/wspolne/skroty.js` | 93,8% (15/16) | 80% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| JS `server/src/main/resources/static/admin/zgloszenia.js` | 93,8% (30/32) | 65,5% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| JS `server/src/main/resources/static/admin/samouczki.js` | 94,2% (81/86) | 83,5% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| JS `apps/scratch/index.html` | 94,3% (33/35) | 56,3% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| JS `server/src/main/resources/static/admin/tokeny.html` | 94,5% (52/55) | 67,6% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| JS `server/src/main/resources/static/admin/index.html` | 95,3% (381/400) | 78% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `apps/podzielnosc/index.html` | 97,2% (282/290) | 85,7% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `apps/cwicz/index.html` | 97,7% (642/657) | 78,7% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `server/src/main/resources/static/admin/sciezka.js` | 97,9% (46/47) | 67,9% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `apps/wspolne/sync.js` | 98,1% (104/106) | 68,7% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `server/src/main/resources/static/admin/formularz-celu.js` | 99,2% (132/133) | 87,4% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `apps/angielski/index.html` | 99,7% (317/318) | 84,2% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `apps/he-she-it/index.html` | 100% (222/222) | 84,6% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `apps/tabliczka/index.html` | 100% (168/168) | 82,6% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `apps/wspolne/api.js` | 100% (11/11) | 60% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `apps/wspolne/motyw.js` | 100% (4/4) | 100% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `apps/wspolne/pwa.js` | 100% (7/7) | 90% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |
| JS `apps/wspolne/ui.js` | 100% (22/22) | 88,9% | 🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩 |

</details>

<details><summary><b>Niepokryte linie</b></summary>

| Plik | Linie |
|---|---|
| `apps/angielski/index.html` | 340 |
| `apps/cwicz/index.html` | 184–185, 199–200, 209, 211–213, 301, 303, 461, 487, 854, 927–928 |
| `apps/info/index.html` | 19, 26 |
| `apps/podzielnosc/index.html` | 221, 253, 258–259, 318–320, 374 |
| `apps/scratch/index.html` | 62, 68 |
| `apps/wspolne/skroty.js` | 340 |
| `apps/wspolne/sync.js` | 94–95 |
| `index.html` | 72–88, 90–91, 122, 182–183, 189 |
| `server/src/main/resources/static/admin/formularz-celu.js` | 287 |
| `server/src/main/resources/static/admin/index.html` | 68, 113, 153, 159, 168, 333, 420, 557, 560–563, 572–574, 580, 602, 608, 622 |
| `server/src/main/resources/static/admin/paczki.js` | 29, 111, 122–123, 126, 158 |
| `server/src/main/resources/static/admin/przeglad.js` | 37–38, 70, 74 |
| `server/src/main/resources/static/admin/samouczki.js` | 82, 130, 138, 145, 181 |
| `server/src/main/resources/static/admin/sciezka.js` | 77 |
| `server/src/main/resources/static/admin/tokeny.html` | 56, 79, 101 |
| `server/src/main/resources/static/admin/zgloszenia.js` | 44, 52 |
| `server/src/main/java/pl/nauka/learn/LearnController.java` | 62 |
| `server/src/main/java/pl/nauka/learn/AnswerCheck.java` | 71, 116, 121–122, 128, 130 |
| `server/src/main/java/pl/nauka/learn/LearnService.java` | 112–113, 115, 167, 178, 195, 209, 225–227, 233–236, 266–267, 269, 271–272, 274, 276, 282–283, 309, 327–329, 346, 362, 388, 402–403, 420–421, 423, 425–426, 431–432, 440, 447–448, 452, 454, 479, 493, 499, 544–546, 558, 560–561, 568–569 |
| `server/src/main/java/pl/nauka/zgloszenia/ZgloszeniaController.java` | 64 |
| `server/src/main/java/pl/nauka/zgloszenia/ZgloszeniaService.java` | 40–41, 55, 68, 91, 96, 103 |
| `server/src/main/java/pl/nauka/progress/ProgressController.java` | 63–64 |
| `server/src/main/java/pl/nauka/material/MaterialService.java` | 31, 57, 104, 109, 168, 173, 178–180, 187–188, 194, 196–200 |
| `server/src/main/java/pl/nauka/material/SetParser.java` | 33, 64 |
| `server/src/main/java/pl/nauka/material/SeedLoader.java` | 73, 76, 94, 110 |
| `server/src/main/java/pl/nauka/material/ItemMatcher.java` | 59, 75, 92, 98 |
| `server/src/main/java/pl/nauka/material/MaterialController.java` | 51–53, 56, 58 |
| `server/src/main/java/pl/nauka/paczka/PaczkaController.java` | 61, 64–67, 101 |
| `server/src/main/java/pl/nauka/paczka/Walidator.java` | 23, 49–52, 54, 56–57, 61–63, 66, 68–69, 79, 81, 83–84, 90–91, 113 |
| `server/src/main/java/pl/nauka/paczka/PaczkaService.java` | 93, 95, 102, 136, 145, 174–175, 193, 218, 231, 243, 248, 254, 257, 275, 277, 285–286, 293–294, 297, 307–309, 314–315, 320–321, 326, 331–333, 363, 383–384, 390–392 |
| `server/src/main/java/pl/nauka/paczka/MagazynObrazow.java` | 52, 59–60, 78, 81, 96–97, 99–103, 105, 110, 117–119 |
| `server/src/main/java/pl/nauka/difficulty/DifficultyService.java` | 43, 69, 124, 141 |
| `server/src/main/java/pl/nauka/tutorials/TutorialService.java` | 107, 112, 135, 165–166, 183, 190, 199, 227, 232, 242 |
| `server/src/main/java/pl/nauka/PageController.java` | 13, 18, 23 |
| `server/src/main/java/pl/nauka/ApiDocs.java` | 23 |
| `server/src/main/java/pl/nauka/NaukaApplication.java` | 10–11 |
| `server/src/main/java/pl/nauka/SecurityConfig.java` | 145 |
| `server/src/main/java/pl/nauka/stats/StatsService.java` | 101, 135, 153, 157, 167, 172, 178, 182, 187, 191 |
| `server/src/main/java/pl/nauka/app/StudentPins.java` | 83, 85, 103, 106–107, 112–113, 128–129, 160, 163–164, 172–173 |
| `server/src/main/java/pl/nauka/app/StudentService.java` | 66, 84, 100 |
| `server/src/main/java/pl/nauka/app/StudentController.java` | 43, 50, 72 |
| `server/src/main/java/pl/nauka/goal/GoalController.java` | 106, 108, 119, 122 |
| `server/src/main/java/pl/nauka/goal/GoalService.java` | 53–54, 129, 141, 156–163, 165, 172, 210, 218, 225, 227, 242, 250, 313, 317, 365–366, 369, 391–392, 395–397, 404–408, 413, 415, 478, 480, 490, 504, 509, 517, 522–524, 531–532, 539–540, 547–548, 554–556, 563–564 |
| `server/src/main/java/pl/nauka/images/MissingImages.java` | 41, 48, 54, 75, 78–79 |
| `server/src/main/java/pl/nauka/images/ImageResources.java` | 25, 42 |
| `server/src/main/java/pl/nauka/images/ImageController.java` | 55, 65–67, 69, 79, 88, 90, 97, 104–105, 116, 122–123 |
| `server/src/main/java/pl/nauka/baza/BazaController.java` | 75, 77, 83–84 |
| `server/src/main/java/pl/nauka/resume/ResumeController.java` | 49, 52, 58–59 |
| `server/src/main/java/pl/nauka/resume/ResumeService.java` | 64–65, 76 |
| `server/src/main/java/pl/nauka/token/JwtKeys.java` | 90–93, 105–106, 117, 122–123 |
| `server/src/main/java/pl/nauka/token/TokenController.java` | 40 |
| `server/src/main/java/pl/nauka/token/TokenLab.java` | 88, 98–99, 108–109, 120, 134–135, 144, 148, 151–152, 172–173, 179–180, 198–199, 211–212, 219–220 |
| `server/src/main/java/pl/nauka/token/TokenService.java` | 79–80 |
| `server/src/main/java/db/migration/V2__Kolumny_sprzed_Flywaya.java` | 25–26, 29–30, 33–38 |

</details>
