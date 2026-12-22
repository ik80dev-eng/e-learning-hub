// R-109: panel rodzica — „Przegląd” na start, zakładka w adresie, zwięzła karta celu, wyszukiwarka zestawów.
const { test, expect } = require("./fixtury");
const h = require("./pomocnicze");

test("[R-109] panel startuje od „Przeglądu”: kafelki, do zrobienia, bieżące cele; przejście do szczegółów celu", async ({ page }) => {
  await h.zalogujRodzica(page, null);
  await expect(page.locator('nav [data-tab="przeglad"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/#przeglad$/);
  await expect(page.locator("#pzKafle .tile")).toHaveCount(4);
  await expect(page.locator("#pzZadania li").first()).toBeVisible();
  await expect(page.locator(".pzdni .pzd")).toHaveCount(14);

  await page.click('nav [data-tab="goals"]');
  await expect(page).toHaveURL(/#cele$/);
  await h.ustawCel(page, { nazwa: "E2E przegląd", obszar: "angielski", zestawy: ["be"] });
  // karta celu: na wierzchu postęp i przyciski, szczegóły zwinięte
  const karta = page.locator("#goalList .goal", { has: page.locator("h3", { hasText: "E2E przegląd" }) });
  await expect(karta.locator(".bar")).toBeVisible();
  await expect(karta.locator("details.szcz")).not.toHaveAttribute("open", "");
  await expect(karta.locator('select[data-odp="answerLearn"]')).toBeHidden();

  await page.click('nav [data-tab="przeglad"]');
  const pc = page.locator("#pzCele .pzc", { hasText: "E2E przegląd" });
  await expect(pc).toBeVisible();
  await pc.getByRole("button", { name: "Szczegóły celu →" }).click();
  await expect(page.locator("#tab-goals")).toBeVisible();
  await expect(page).toHaveURL(/#cele$/);
  await expect(karta.locator("details.szcz")).toHaveAttribute("open", "");
  await expect(karta.locator('select[data-odp="answerLearn"]')).toBeVisible();
  // rozwinięcie zostaje po przerysowaniu listy (zmiana filtra)
  await page.selectOption("#gFStatus", "");
  await expect(karta.locator("details.szcz")).toHaveAttribute("open", "");
});

test("[R-109] zakładka w adresie: odświeżenie i link prowadzą do tej samej zakładki", async ({ page }) => {
  await h.zalogujRodzica(page, "stats");
  await expect(page).toHaveURL(/#statystyki$/);
  await page.reload();
  await expect(page.locator("#tab-stats")).toBeVisible();
  await expect(page.locator('nav [data-tab="stats"]')).toHaveAttribute("aria-pressed", "true");
  await page.evaluate(() => { location.hash = "#material"; });   // link z inną zakładką w tej samej karcie
  await expect(page.locator("#tab-material")).toBeVisible();
  await expect(page.locator("#tab-przeglad")).toBeHidden();
});

test("[R-109] lista zestawów: obszary zwinięte, wyszukiwarka po nazwie i identyfikatorze", async ({ page }) => {
  await h.zalogujRodzica(page, "material");
  await expect(page.locator("#setLicz")).toContainText("Zestawów:");
  await expect(page.locator("#setTree details").first()).toBeVisible();
  await expect(page.locator("#setTree details[open]")).toHaveCount(0);
  await expect(page.locator('#setTree button[data-set="be"]')).toBeHidden();
  await page.fill("#setSzukaj", "pdz");
  await expect(page.locator("#setLicz")).toContainText("Pasuje");
  await expect(page.locator('#setTree button[data-set="pdz"]')).toBeVisible();
  await page.fill("#setSzukaj", "zzz-nie-ma-takiego");
  await expect(page.locator("#setTree")).toContainText("Żaden zestaw nie pasuje");
  await page.fill("#setSzukaj", "");
  // ręcznie rozwinięty obszar zostaje rozwinięty po odświeżeniu listy
  const pierwszy = page.locator("#setTree details").first();
  await pierwszy.locator("summary").click();
  await expect(pierwszy).toHaveAttribute("open", "");
  await page.fill("#setSzukaj", "a");
  await page.fill("#setSzukaj", "");
  await expect(page.locator("#setTree details").first()).toHaveAttribute("open", "");
});
