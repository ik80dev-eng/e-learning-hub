// R-106: lista zestawów w formularzu celu — grupy i tematy zwinięte, zaznaczanie całych tematów, wyszukiwarka, pasek zaznaczenia.
const { test, expect } = require("./fixtury");
const h = require("./pomocnicze");

test("[R-106] duży obszar: zwinięte grupy, trójstan tematu, wyszukiwarka i zapis z paska", async ({ page }) => {
  await h.zalogujRodzica(page);
  await page.selectOption("#gArea", "it");
  // ponad 30 zestawów → widać tylko grupy, bez pojedynczych zestawów
  await expect(page.locator('#gSets .zg[data-grupa="Infrastruktura"]')).toBeVisible();
  await expect(page.locator("#gSets .zs input")).toHaveCount(0);
  await expect(page.locator("#gBar")).toHaveCount(0);

  // rozwijam grupę i temat, zaznaczam dwa zestawy → temat w stanie „część”
  await page.click('.zg[data-grupa="Infrastruktura"] > .zh');
  await page.click('.zt[data-temat="it-docker"] > .zh');
  await page.check('#gSets input[value="dk-podstawy"]');
  await page.check('#gSets input[value="dk-sredni"]');
  const docker = page.locator('.zt[data-temat="it-docker"]');
  await expect(docker.locator(".licz")).toHaveText(/^2\/\d+$/);
  expect(await docker.locator("input.tri").evaluate(e => e.indeterminate)).toBe(true);
  await expect(page.locator("#gBarInfo")).toContainText("Zaznaczono: 2 zestawy, 24 pytania");

  // cały temat jednym kliknięciem
  await docker.locator("input.tri").check();
  const ileDocker = await docker.locator(".zs input").count();
  await expect(docker.locator(".licz")).toHaveText(`${ileDocker}/${ileDocker}`);
  await expect(page.locator("#gName")).toHaveValue("Infrastruktura · Docker");

  // wyszukiwarka bez polskich znaków rozwija pasujące tematy
  await page.fill("#gSzukaj", "srodka");
  await expect(page.locator('#gSets input[value="dk-s-obrazy"]')).toBeVisible();
  await page.fill("#gSzukaj", "nie ma takiego zestawu");
  await expect(page.locator("#gSzukajBrak")).toBeVisible();
  await page.fill("#gSzukaj", "");

  // lista w pasku: usuwam jeden zestaw
  await page.click("#gBarInfo");
  const przed = await page.locator("#gBarList li").count();
  await page.locator("#gBarList li").first().locator("button.x").click();
  await expect(page.locator("#gBarList li")).toHaveCount(przed - 1);

  // gdy widać przycisk pod formularzem, paska nie ma (bez dwóch „Ustaw cel”)
  await page.locator("#gSave").scrollIntoViewIfNeeded();
  await expect(page.locator("#gBar")).toHaveCount(0);

  // zapis z paska
  await page.fill("#gName", "E2E lista zestawów");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.click("#gBarSave");
  await expect(page.locator("#gMsg")).toHaveText("Cel ustawiony");
  await expect(page.locator("#gBarOk")).toHaveText("✓ Cel ustawiony");
  await expect(page.locator("#gBarSave")).toHaveCount(0);
});

test("[R-106] mały obszar zostaje rozwinięty i bez wyszukiwarki", async ({ page }) => {
  await h.zalogujRodzica(page);
  await page.selectOption("#gArea", "przyroda");
  await expect(page.locator("#gSets .zs input").first()).toBeVisible();
  await expect(page.locator("#gSzukaj")).toHaveCount(0);
});
