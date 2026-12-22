// R-112: matematyka — „Dodawanie sposobami” (3 sposoby z książki), krok po kroku w aplikacji „Ćwicz”.
const { test, expect } = require("./fixtury");
const h = require("./pomocnicze");

test("[R-112] dodawanie sposobami: temat w matematyce, kroki sposobu 3 z podpowiedzią i wpisaną odpowiedzią", async ({ browser }) => {
  const rodzic = await (await browser.newContext()).newPage();
  await h.zalogujRodzica(rodzic);
  await h.ustawCel(rodzic, { nazwa: "E2E dodawanie", obszar: "matematyka", zestawy: ["ds-sposob3"], pytan: 3, powtorek: 1,
    nauka: "wpisywanie", test: "wpisywanie" });

  const uczen = await (await browser.newContext()).newPage();
  const karta = await h.startUcznia(uczen, "Sebastian", "E2E dodawanie");
  const goalId = h.goalIdZ(await karta.locator("a.go").getAttribute("href"));
  const ans = await h.odpowiedzi(uczen, goalId);
  // pytania mają pełny kontekst sposobu, a odpowiedzi są liczbami
  for (const [key, a] of ans) {
    expect(key).toMatch(/^ds-sposob3\|Sposób 3 · \d+ \+ \d+\./);
    expect(a).toMatch(/^\d+$/);
  }
  await karta.locator("a.go").click();
  await h.odpowiadajDoKonca(uczen, ans);
  await expect(uczen.locator("#scrEnd")).toBeVisible();
});
