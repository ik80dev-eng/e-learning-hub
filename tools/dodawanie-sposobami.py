"""R-112: generuje temat „Dodawanie sposobami” (matematyka) do seed/materials.json i seed/trudnosc.json.

Zadania są takie jak w karcie pracy z książki Sebastiana (przykład 25 + 47 i ćwiczenia ze stron 2–5).
Każdy krok sposobu to osobne pytanie z pełnym kontekstem („Sposób 1 · 24 + 56. Dziesiątki: 20 + 50 → ___”),
więc działa przy każdej kolejności pytań. Uruchomienie: python3 tools/dodawanie-sposobami.py (nadpisuje temat, jeśli już jest).
"""
import json, os

SEED = os.path.join(os.path.dirname(__file__), "..", "server", "src", "main", "resources", "seed")
TOPIC = {"id": "dodawanie", "area": "matematyka", "name": "Dodawanie sposobami (do 100)", "app": "cwicz"}

PRZYKLAD = (25, 47)
S1 = [PRZYKLAD, (24, 56), (38, 34), (28, 52), (45, 17), (26, 49), (37, 49), (23, 47)]
S2 = [PRZYKLAD, (36, 17), (16, 66), (16, 29), (26, 64), (39, 23), (15, 26), (26, 15)]
S3 = [PRZYKLAD, (65, 19), (66, 29), (28, 17), (13, 29), (27, 49), (23, 48), (14, 18)]
WYNIK = [(47, 49), (37, 28), (38, 38), (48, 32), (26, 59), (27, 43), (44, 48), (17, 23), (38, 42), (43, 49)]


def bledne(dobra, *kandydaci):
    """Typowe pomyłki: o dziesiątkę za dużo/za mało, o jeden; bez powtórzeń i bez liczb ujemnych."""
    out = []
    for k in kandydaci:
        if k > 0 and k != dobra and k not in out:
            out.append(k)
    return ", ".join(str(x) for x in out[:3])


def linia(pyt, odp, zle, hint):
    assert "=" not in pyt and ";" not in pyt and "|" not in pyt, pyt
    assert ";" not in hint, hint
    return f"{pyt} ___ = {odp} | {zle} ; {hint}"


def sposob1(a, b):
    ta, tb, ja, jb = a // 10 * 10, b // 10 * 10, a % 10, b % 10
    t, j, r = ta + tb, ja + jb, a + b
    p = f"Sposób 1 · {a} + {b}."
    return [
        linia(f"{p} Dziesiątki: {ta} + {tb} →", t, bledne(t, t + 10, t - 10, ta + tb // 10), f"same dziesiątki: z {a} biorę {ta}, z {b} biorę {tb}"),
        linia(f"{p} Jedności: {ja} + {jb} →", j, bledne(j, j + 1, j - 1, j + 10), f"same jedności: z {a} biorę {ja}, z {b} biorę {jb}"),
        linia(f"{p} Łączę: {t} + {j} →", r, bledne(r, r - 10, r + 10, r - 1), f"{a} + {b} = {t} + {j} = {r}"),
    ]


def sposob2(a, b):
    tb, jb, r = b // 10 * 10, b % 10, a + b
    m = a + tb
    p = f"Sposób 2 · {a} + {b}."
    return [
        linia(f"{p} Najpierw dziesiątki: {a} + {tb} →", m, bledne(m, m + 10, m - 10, a + tb // 10), f"do {a} dodaję dziesiątki z {b}, czyli {tb}"),
        linia(f"{p} Potem jedności: {m} + {jb} →", r, bledne(r, r - 10, r + 10, r - 1), f"{a} + {b} = {m} + {jb} = {r}"),
    ]


def sposob3(a, b):
    c = (b // 10 + 1) * 10
    d, r = c - b, a + b
    m = a + c
    p = f"Sposób 3 · {a} + {b}."
    return [
        linia(f"{p} {b} to {c} bez", d, bledne(d, d + 1, d - 1, 10 - d), f"ile brakuje od {b} do {c}? {b} + {d} to {c}"),
        linia(f"{p} Dodaję pełną dziesiątkę: {a} + {c} →", m, bledne(m, m - 10, m + 10, m - 1), f"zamiast {b} dodaję {c}"),
        linia(f"{p} Odejmuję to, co za dużo: {m} − {d} →", r, bledne(r, r + d + d, m, r + 1), f"{a} + {b} = {a} + {c} − {d} = {m} − {d} = {r}"),
    ]


def wynik(a, b):
    ta, tb, ja, jb, r = a // 10 * 10, b // 10 * 10, a % 10, b % 10, a + b
    s1 = f"sposób 1: {ta + tb} + {ja + jb} = {r}"
    s2 = f"sposób 2: {a} + {tb} = {a + tb}, {a + tb} + {jb} = {r}"
    h = f"{s1}, {s2}"
    if jb >= 7:
        c = (b // 10 + 1) * 10
        h += f", sposób 3: {a} + {c} − {c - b} = {r}"
    return linia(f"{a} + {b} →", r, bledne(r, r - 10, r + 10, r + 1), h)


SETS = [
    ("ds-sposob1", "Sposób 1: dziesiątki do dziesiątek, jedności do jedności", [l for a, b in S1 for l in sposob1(a, b)],
     lambda i: [30, 30, 45][i % 3]),
    ("ds-sposob2", "Sposób 2: najpierw dziesiątki, potem jedności drugiej liczby", [l for a, b in S2 for l in sposob2(a, b)],
     lambda i: [40, 45][i % 2]),
    ("ds-sposob3", "Sposób 3: dopełniam do pełnej dziesiątki", [l for a, b in S3 for l in sposob3(a, b)],
     lambda i: [40, 45, 55][i % 3]),
    ("ds-wynik", "Policz dowolnym sposobem", [wynik(a, b) for a, b in WYNIK], lambda i: 50),
]


def main():
    mp, tp = os.path.join(SEED, "materials.json"), os.path.join(SEED, "trudnosc.json")
    m, t = json.load(open(mp)), json.load(open(tp))
    m["topics"] = [x for x in m["topics"] if x["id"] != TOPIC["id"]]
    # temat za „Tabliczką mnożenia”
    i = next(i for i, x in enumerate(m["topics"]) if x["id"] == "tabliczka") + 1
    m["topics"].insert(i, TOPIC)
    ids = {s[0] for s in SETS}
    m["sets"] = [s for s in m["sets"] if s["id"] not in ids]
    j = max(i for i, s in enumerate(m["sets"]) if s["topic"] == "tabliczka") + 1
    for k, (sid, name, lines, trud) in enumerate(SETS):
        m["sets"].insert(j + k, {"id": sid, "topic": TOPIC["id"], "name": name, "reverse": False, "text": "\n".join(lines)})
        t[sid] = [trud(n) for n in range(len(lines))]
    open(mp, "w").write(json.dumps(m, ensure_ascii=False, indent=2) + "\n")
    # trudnosc.json: jedna linijka na zestaw, nowe zestawy zaraz za „tab”
    kol = [k for k in t if k not in ids]
    kol = kol[:kol.index("tab") + 1] + [s[0] for s in SETS] + kol[kol.index("tab") + 1:]
    rows = [f"  {json.dumps(k, ensure_ascii=False)}: {json.dumps(t[k], ensure_ascii=False)}" for k in kol]
    open(tp, "w").write("{\n" + ",\n".join(rows) + "\n}\n")
    for sid, name, lines, _ in SETS:
        print(f"{sid}: {len(lines)} pytań — {name}")


if __name__ == "__main__":
    main()
