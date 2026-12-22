// R-110: panel rodzica, część 2 — zakładka „Uczniowie”, PIN w okienku, komunikaty „Zapisano”, podgląd zestawu, podpowiedzi dotykiem.
const { test, expect } = require("./fixtury");
const h = require("./pomocnicze");

test("[R-110] zakładka „Uczniowie”: PIN w okienku (sprawdzenie, ukryte cyfry, usunięcie w dwóch krokach), usuwanie schowane", async ({ page }) => {
  await h.zalogujRodzica(page, "uczniowie");
  await expect(page).toHaveURL(/#uczniowie$/);
  await expect(page.locator("#bazaPobierz")).toBeVisible();
  await expect(page.locator("nav").getByRole("link", { name: "🔐 Tokeny" })).toHaveCount(0);   // narzędzia już nie w głównym menu
  const imie = "Pinek" + Array.from({ length: 5 }, () => "abcdefghijklmnoprstuwyz"[Math.floor(Math.random() * 23)]).join("");
  await page.fill("#stNew", imie);
  await page.click("#stAdd");
  await expect(page.locator("#stMsg")).toHaveText("Dodano: " + imie);
  const ja = (await (await page.request.get("/api/students")).json()).find(x => x.name === imie);
  try {
    const karta = page.locator(".stud", { has: page.locator(`input[data-name="${ja.id}"]`) });
    await expect(karta.locator(`button[data-del="${ja.id}"]`)).toBeHidden();
    await karta.locator(`button[data-pin="${ja.id}"]`).click();
    await expect(page.locator("#pinDlg")).toBeVisible();
    await expect(page.locator("#pinIn")).toHaveAttribute("type", "password");
    await expect(page.locator("#pinIn")).toHaveAttribute("inputmode", "numeric");
    await page.fill("#pinIn", "12");
    await page.click("#pinZapisz");
    await expect(page.locator("#pinMsg")).toHaveText("PIN to od 4 do 8 cyfr.");
    await page.locator("#pinIn").pressSequentially("ab34");   // litery są odrzucane
    await expect(page.locator("#pinIn")).toHaveValue("1234");
    await page.click("#pinZapisz");
    await expect(page.locator("#pinDlg")).toBeHidden();
    await expect(page.locator("#toast")).toHaveText(`${imie}: PIN ustawiony ✓`);
    await expect(karta.locator(`button[data-pin="${ja.id}"]`)).toContainText("PIN ustawiony");
    // usunięcie PIN-u: dwa kliknięcia
    await karta.locator(`button[data-pin="${ja.id}"]`).click();
    await page.click("#pinUsun");
    await expect(page.locator("#pinUsun")).toContainText("Na pewno?");
    await page.click("#pinUsun");
    await expect(page.locator("#toast")).toHaveText(`${imie}: bez PIN-u`);
    await expect(karta.locator(`button[data-pin="${ja.id}"]`)).toHaveText("🔓 Ustaw PIN");
  } finally {
    page.once("dialog", d => d.accept());
    await page.locator(".stud", { has: page.locator(`input[data-name="${ja.id}"]`) }).locator("summary", { hasText: "Usuń ucznia" }).click();
    await page.locator(`#stList button[data-del="${ja.id}"]`).click();
    await expect(page.locator("#stMsg")).toContainText("Usunięto");
  }
});

test("[R-110] edytor zestawu: podgląd pytań na żywo, z linijkami, które zostaną pominięte", async ({ page }) => {
  await h.zalogujRodzica(page, "material");
  await page.click("#newSet");
  await page.fill("#seText", "czerwony = red / scarlet | green, blue ; kolor\nto nie jest pytanie\n# komentarz\nzielony - green");
  await expect(page.locator("#sePrevSum")).toHaveText("Podgląd: 2 pytania · ⚠️ pominięte linijki: 1");
  await expect(page.locator("#sePrevBody tr.zla")).toContainText("brak znaku „=”");
  await expect(page.locator("#sePrevBody")).toContainText("red / scarlet");
  await expect(page.locator("#sePrevBody")).toContainText("green, blue");
});

test("[R-110] zmiana w celu: komunikat „Zapisano” i karta zostaje na miejscu; podpowiedź wykresu po dotknięciu", async ({ page }) => {
  await h.zalogujRodzica(page);
  await h.ustawCel(page, { nazwa: "E2E zapis w miejscu", obszar: "angielski", zestawy: ["be"] });
  const karta = page.locator("#goalList .goal", { has: page.locator("h3", { hasText: "E2E zapis w miejscu" }) });
  await karta.locator("details.szcz > summary").click();
  await karta.locator('select[data-odp="answerTest"]').scrollIntoViewIfNeeded();
  const przed = await karta.evaluate(e => e.getBoundingClientRect().top);
  await karta.locator('select[data-odp="answerTest"]').selectOption("wybor");
  await expect(page.locator("#toast")).toHaveText("Zapisano ✓ — postęp zostaje");
  await expect(karta.locator('select[data-odp="answerTest"]')).toHaveValue("wybor");
  await expect(karta.locator("details.szcz")).toHaveAttribute("open", "");
  const po = await karta.evaluate(e => e.getBoundingClientRect().top);
  expect(Math.abs(po - przed)).toBeLessThan(4);

  await page.click('nav [data-tab="stats"]');
  await expect(page.locator("#stAct .hit").last()).toBeAttached();
  await page.locator("#stAct .hit").last().dispatchEvent("click");   // samo dotknięcie, bez najechania myszą
  await expect(page.locator("#tip")).toBeVisible();
  await expect(page.locator("#tip")).toContainText(/dobre|bez nauki/);
  await page.locator("#stTitle").click();
  await expect(page.locator("#tip")).toBeHidden();
});
