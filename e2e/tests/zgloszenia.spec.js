// R-103: uczeń zgłasza pytanie z „Ćwicz” (🚩 z powodem), rodzic widzi je w panelu i zamyka.
const { test, expect } = require("./fixtury");
const h = require("./pomocnicze");

test("[R-103] zgłoszenie pytania z „Ćwicz” trafia do kolejki w panelu rodzica; rodzic oznacza je jako poprawione", async ({ browser }) => {
  const komentarz = "E2E zgłoszenie " + Date.now().toString(36);
  const rodzic = await (await browser.newContext()).newPage();
  await h.zalogujRodzica(rodzic);
  await h.nowyZestaw(rodzic, "e2e-zgloszenie", "żyrafa = giraffe");
  await h.ustawCel(rodzic, { nazwa: "E2E zgłoszenie", obszar: "angielski", zestawy: ["e2e-zgloszenie"], pytan: 1, powtorek: 1, nauka: "wpisywanie" });

  const u = await (await browser.newContext()).newPage();
  const karta = await h.startUcznia(u, "Sebastian", "E2E zgłoszenie");
  await karta.locator("a.go").click();
  await expect(u.locator("#introNext")).toBeVisible();

  // „Poznaj”: 🚩 → okienko z treścią pytania
  await u.locator("#intro [data-zglos]").click();
  const okno = u.locator("#zgl");
  await expect(okno).toBeVisible();
  await expect(okno.locator("#zglPytanie")).toContainText("żyrafa");
  // bez powodu i „coś innego” bez opisu — podpowiedź, nic nie idzie
  await okno.locator("#zglWyslij").click();
  await expect(okno.locator("#zglFb")).toHaveText("Wybierz, co jest nie tak.");
  await okno.getByLabel("Coś innego").check();
  await okno.locator("#zglWyslij").click();
  await expect(okno.locator("#zglFb")).toHaveText("Napisz w okienku, co jest nie tak.");
  // właściwe zgłoszenie
  await okno.getByLabel("Zła odpowiedź").check();
  await okno.locator("#zglKom").fill(komentarz);
  await okno.locator("#zglWyslij").click();
  await expect(okno.locator("#zglFb")).toHaveText("Dzięki! Rodzic to sprawdzi. 👍");
  await expect(okno).toBeHidden();
  await expect(u.locator("#introNext")).toBeVisible();   // nauka idzie dalej

  // panel rodzica: znaczek przy „Materiał” i zgłoszenie w kolejce
  await rodzic.reload();
  await expect(rodzic.locator("#zglLicznik")).toBeVisible();
  await rodzic.click("nav [data-tab=material]");
  const zgl = rodzic.locator("#zgloszeniaKarta li.zgl", { hasText: komentarz });
  await expect(zgl).toContainText("Zła odpowiedź");
  await expect(zgl).toContainText("żyrafa");
  await expect(zgl).toContainText("giraffe");
  await expect(zgl).toContainText("Sebastian");
  await expect(zgl).toContainText("e2e-zgloszenie");

  await zgl.getByRole("button", { name: "✅ Poprawione" }).click();
  await expect(rodzic.locator("#zgloszeniaKarta li.zgl", { hasText: komentarz })).toHaveCount(0);
  await rodzic.locator("#zgloszeniaKarta [data-stan=poprawione]").click();
  await expect(rodzic.locator("#zgloszeniaKarta li.zgl", { hasText: komentarz })).toContainText("poprawione");
});
