# Materiał w formacie kanonicznym (R-95)

Źródło prawdy dla nowego materiału. Każdy zestaw to jeden plik JSON, obrazki są nazwane skrótem SHA-256 treści.
Do bazy na malince materiał trafia jako **paczka** (zip z tym samym układem) przez panel rodzica albo API (R-96).
W plikach nigdy nie ma wyników ani postępu — te żyją tylko w bazie.

```
material/
  obszary.json              obszary i tematy (opcjonalnie — tylko nowe albo zmienione)
  zestawy/<id-zestawu>.json jeden zestaw
  obrazy/<sha256>.svg       obrazki (svg, png, jpg, gif, webp; do 3 MB)
```

## Zestaw

```json
{
  "format": 1,
  "id": "solid-lsp",
  "temat": "it-solid",
  "nazwa": "SOLID · LSP",
  "kolejnosc": 120,
  "pytania": [
    {
      "id": "it-solid-lsp-03",
      "tresc": "Kwadrat dziedziczy po Prostokącie. Dlaczego to narusza LSP? [obraz sha256:9f2c…e1.svg]",
      "odpowiedzi": ["Kwadrat łamie kontrakt prostokąta: ustawienie jednego boku zmienia drugi"],
      "bledne": ["…", "…", "…"],
      "wyjasnienie": "Klient oczekuje pola 20, a „kwadrat” daje 16.",
      "kod": { "jezyk": "java", "kompiluj": true, "tekst": "class Kwadrat extends Prostokat { … }" },
      "trudnosc": 55
    }
  ]
}
```

| Pole | Znaczenie |
|---|---|
| `id` pytania | stały identyfikator — **nigdy się nie zmienia**, do niego przypięty jest postęp; nowe pytania: `<temat>-<zestaw>-NN` |
| `tresc`, `wyjasnienie` | tekst; znaczniki jak w formacie importu (`[obraz flagi/pl.svg]`), obrazek z paczki: `[obraz sha256:<hex>.svg]` |
| `odpowiedzi` | poprawne (pierwsza pokazywana jako wzorcowa) |
| `bledne` | do wyboru z listy; nie mogą się powtarzać ani równać poprawnej |
| `kod` | kod jako tekst, nie obrazek; `kompiluj: true` — CI sprawdza, że się kompiluje (Java) |
| `trudnosc` | 1–100 (R-70) |
| `odwrotne` | `true` dla pytania odwróconego (eksport zestawów „w obie strony”) |

## Kontrole (R-98)

Te same przy imporcie paczki i w CI (`MaterialKanonTest`). **Błąd** blokuje: zły format, nieznany temat, brak
odpowiedzi, błędna równa poprawnej albo powtórzona, identyfikator powtórzony, brak obrazka, zły skrót obrazka, SVG ze
skryptem lub odwołaniem na zewnątrz, kod `kompiluj: true`, który się nie kompiluje. **Ostrzeżenie**: brak wyjaśnienia,
brak trudności, poprawna odpowiedź wyraźnie dłuższa albo krótsza od błędnych (zdradza się długością).

## Import i eksport (R-96)

- `POST /api/material/paczka?proba=true` (pole `plik`) — podgląd: nowe, zmienione, usunięte pytania, obrazki, błędy;
  `proba=false` — zapis. Zestaw o niezmienionym pliku jest pomijany. Pytania dopasowywane tylko po `id`.
- `GET /api/material/paczka` — cały materiał z bazy jako paczka (identyfikatory = obecne klucze pytań, więc postęp zostaje).
- `GET /api/material/braki?cel=150&obszar=it` — raport braków (R-99).

Przykład z API (rodzic, HTTP Basic):

```
cd material && zip -r ../paczka.zip obszary.json zestawy obrazy && cd ..
curl -u rodzic -F plik=@paczka.zip "https://nauka-seb.duckdns.org/api/material/paczka?proba=true"
curl -u rodzic -F plik=@paczka.zip "https://nauka-seb.duckdns.org/api/material/paczka?proba=false"
```

Uwaga: nginx na malince musi przyjmować duże pliki (`client_max_body_size 300m;`), jak przy samouczkach.
