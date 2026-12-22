// R-111: ścieżka nauki — formularz w panelu (prognoza), osobna karta u ucznia, porcja dnia, obok zwykłego celu.
const { test, expect } = require("./fixtury");
const h = require("./pomocnicze");

test("[R-111] rodzic tworzy ścieżkę z tematu; uczeń widzi etap i dzisiejszą porcję, zwykły cel zostaje", async ({ page }) => {
  await h.zalogujRodzica(page);
  await h.ustawCel(page, { nazwa: "E2E zwykły obok ścieżki", obszar: "angielski", zestawy: ["be"] });

  const f = page.locator("#pathForm");
  await f.locator("#pAr").selectOption("angielski");
  await expect(f.locator("#pProg")).toContainText("Zaznacz co najmniej jeden temat");
  await f.locator('#pTopics input[value="czasowniki"]').check();
  await expect(f.locator("#pProg")).toContainText("etap");
  await expect(f.locator("#pProg")).toContainText("dni nauki");
  await f.locator("#pNew").fill("4");
  await f.locator("#pDue").fill(new Date(Date.now() + 10 * 864e5).toISOString().slice(0, 10));
  await expect(f.locator("#pProg")).toContainText("nowych dziennie");
  await f.locator("#pName").fill("E2E ścieżka");
  await f.locator("#pSave").click();
  await expect(f.locator("#pMsg")).toHaveText("Ścieżka utworzona ✓");

  const karta = page.locator("#goalList .goal", { has: page.locator("h3", { hasText: "E2E ścieżka" }) });
  await expect(karta.locator(".badge.sciezka")).toBeVisible();
  await expect(karta.locator(".sciezka-op")).toContainText(/Etap \d z 7/);
  // zwykły cel w tym samym obszarze dalej aktywny
  const zwykly = page.locator("#goalList .goal", { has: page.locator("h3", { hasText: "E2E zwykły obok ścieżki" }) });
  await expect(zwykly.locator(".badge.aktywny")).toBeVisible();

  const k = await h.startUcznia(page, "Ola", "E2E ścieżka");
  await expect(k.locator(".sciezka").first()).toContainText(/Etap \d z 7/);
  await expect(k.locator(".sciezka").nth(1)).toContainText("Dziś:");
  await expect(page.locator("section.goal", { has: page.locator("h3", { hasText: "E2E zwykły obok ścieżki" }) })).toBeVisible();

  // porcja dnia: najwyżej 4 nowe z bieżącego etapu + powtórki (baza e2e jest wspólna — inne testy mogły już coś poznać)
  const href = await k.locator("a.go").getAttribute("href");
  const items = await (await page.request.get(`/api/goals/${h.goalIdZ(href)}/items`)).json();
  expect(items.length).toBeGreaterThan(0);
  expect(items.length).toBeLessThanOrEqual(4 + 20);
  for (const i of items) expect(["be", "s", "es", "dodoes", "pytania", "dont", "hsi"]).toContain(i.setId);
  await expect(k.locator("a.go")).toHaveText("Dzisiejsza porcja");
});
