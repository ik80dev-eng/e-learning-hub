-- R-92: obszar IT pod techniczną nazwą i tematy w grupach (przedrostek w nazwie) — dla istniejącej bazy.
-- Nowa baza dostaje to z materiału startowego (SeedLoader po migracjach); tu tylko zmiana nazw i kolejności.
UPDATE area SET name = 'Inżynieria oprogramowania' WHERE id = 'it' AND name = 'IT dla taty';
UPDATE topic SET name = 'Infrastruktura · Docker', sort = 14 WHERE id = 'it-docker';
UPDATE topic SET name = 'Infrastruktura · Sieci: DNS, proxy, TLS, WAF', sort = 15 WHERE id = 'it-sieci';
UPDATE topic SET name = 'Infrastruktura · HTTP: protokół i nagłówki', sort = 16 WHERE id = 'it-http';
UPDATE topic SET name = 'Infrastruktura · TLS: szyfrowane połączenia', sort = 17 WHERE id = 'it-tls';
UPDATE topic SET name = 'Bezpieczeństwo · Kryptografia, PKI i postkwantowa', sort = 18 WHERE id = 'it-krypto';
UPDATE topic SET name = 'Bezpieczeństwo · Kryptografia dla praktyka (senior)', sort = 19 WHERE id = 'it-krypto-praktyk';
UPDATE topic SET name = 'Bezpieczeństwo · JWT, JWS, JWE i SD-JWT', sort = 20 WHERE id = 'it-jose';
UPDATE topic SET name = 'Bezpieczeństwo · OAuth 2.0 i OpenID Connect', sort = 21 WHERE id = 'it-oauth';
UPDATE topic SET name = 'Java i Spring · Spring i Spring Boot', sort = 22 WHERE id = 'it-spring';
UPDATE topic SET name = 'Java i Spring · 5 najważniejszych modułów Springa', sort = 23 WHERE id = 'it-spring-moduly';
UPDATE topic SET name = 'Architektura · Wzorce projektowe', sort = 24 WHERE id = 'it-wzorce';
UPDATE topic SET name = 'Architektura · SOLID i czysty kod', sort = 25 WHERE id = 'it-solid';
UPDATE topic SET name = 'Architektura · DDD (Domain-Driven Design)', sort = 26 WHERE id = 'it-ddd';
UPDATE topic SET name = 'Architektura · CQRS i event sourcing', sort = 27 WHERE id = 'it-cqrs';
UPDATE topic SET name = 'Architektura · REST API', sort = 28 WHERE id = 'it-rest';
UPDATE topic SET name = 'Algorytmy · Złożoność i notacja O', sort = 29 WHERE id = 'it-zlozonosc';
UPDATE topic SET name = 'Algorytmy · Struktury danych', sort = 30 WHERE id = 'it-struktury';
UPDATE topic SET name = 'Algorytmy · Sortowanie, grafy, programowanie dynamiczne', sort = 31 WHERE id = 'it-algorytmy';
UPDATE topic SET name = 'AI · Technologie AI', sort = 32 WHERE id = 'it-ai';
