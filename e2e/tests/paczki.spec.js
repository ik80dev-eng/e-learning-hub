// R-96, R-99: rodzic wgrywa paczkę materiału w panelu — podgląd zmian, „Zastosuj”, ponowny import bez zmian, raport braków.
const { test, expect } = require("./fixtury");
const h = require("./pomocnicze");

const znacznik = Date.now().toString(36);
const TEMAT = `it-e2e-paczka-${znacznik}`, ZESTAW = `e2e-paczka-${znacznik}`;

const OBSZARY = JSON.stringify({ format: 1, tematy: [{ id: TEMAT, obszar: "it", nazwa: "E2E · Paczki " + znacznik, app: "cwicz" }] });
const pytanie = (n, wyj) => ({ id: `${ZESTAW}-0${n}`, tresc: `Ile to ${n} + ${n}?`, odpowiedzi: [String(2 * n)],
  bledne: [String(2 * n + 1), String(2 * n + 2)], trudnosc: 20, ...(wyj ? { wyjasnienie: `${n} + ${n} = ${2 * n}` } : {}) });
const zestaw = pytania => JSON.stringify({ format: 1, id: ZESTAW, temat: TEMAT, nazwa: "E2E Paczka " + znacznik, pytania });
const DOBRA = h.zip({ "obszary.json": OBSZARY, [`zestawy/${ZESTAW}.json`]: zestaw([pytanie(1, true), pytanie(2, true), pytanie(3, false)]) });
const ZLA = h.zip({ "obszary.json": OBSZARY,
  [`zestawy/${ZESTAW}.json`]: zestaw([pytanie(1, true), { id: `${ZESTAW}-09`, tresc: "Bez odpowiedzi", odpowiedzi: [], bledne: ["x", "y"] }]) });
const plik = (buffer, name = "paczka.zip") => ({ name, mimeType: "application/zip", buffer });

test("[R-96] import paczki w panelu: podgląd bez zapisu → Zastosuj → ponowny import pomija zestaw", async ({ page }) => {
  await h.zalogujRodzica(page);
  await page.click("nav [data-tab=material]");
  const karta = page.locator("#paczkaImport");
  await expect(karta).toBeVisible();
  await expect(karta.locator("#paczkaEksport")).toHaveAttribute("href", "/api/material/paczka");

  // paczka z błędem: raport pokazuje błąd, „Zastosuj” zablokowane
  await karta.locator("#paczkaPlik").setInputFiles(plik(ZLA, "zla.zip"));
  await expect(karta.locator(".uwagi.err")).toContainText("brak odpowiedzi");
  await expect(karta.locator("#paczkaZastosuj")).toBeDisabled();

  // dobra paczka: podgląd — nic jeszcze nie zapisano
  await karta.locator("#paczkaPlik").setInputFiles(plik(DOBRA));
  const wiersz = karta.locator(`tr[data-zestaw="${ZESTAW}"]`);
  await expect(wiersz).toContainText("nowy");
  await expect(karta.locator(".tile", { hasText: "nowe pytania" }).locator(".v")).toHaveText("3");
  await expect(karta.locator(".uwagi.warnbox")).toContainText("1 ostrzeżenie");
  const zestawyWBazie = async () => (await (await page.request.get("/api/areas")).json())
    .flatMap(a => a.topics).flatMap(t => t.sets).map(s => s.id);
  expect(await zestawyWBazie()).not.toContain(ZESTAW);

  await karta.locator("#paczkaZastosuj").click();
  await expect(karta.locator("#paczkaMsg")).toHaveText("Zastosowano — materiał jest w bazie.");
  expect(await zestawyWBazie()).toContain(ZESTAW);
  await expect(page.locator(`#setTree button[data-set="${ZESTAW}"]`)).toContainText("3");   // lista zestawów odświeżona

  // ta sama paczka drugi raz: zestaw bez zmian, nie ma czego zastosować
  await karta.locator("#paczkaPlik").setInputFiles(plik(DOBRA));
  await expect(karta.locator(".tile", { hasText: "bez zmian" }).locator(".v")).toHaveText("1");
  await expect(karta.locator("#paczkaZastosuj")).toBeDisabled();
  await expect(karta).toContainText("Paczka nic nie zmienia.");
});

test("[R-99] raport braków w panelu: temat poniżej celu, pytanie bez wyjaśnienia", async ({ page }) => {
  await h.zalogujRodzica(page);
  const r = await page.request.post("/api/material/paczka?proba=false", {
    headers: { "X-XSRF-TOKEN": decodeURIComponent((await page.context().cookies()).find(c => c.name === "XSRF-TOKEN").value) },
    multipart: { plik: plik(DOBRA) } });
  expect(r.ok()).toBeTruthy();

  await page.click("nav [data-tab=material]");
  const karta = page.locator("#braki");
  await karta.locator("#brakiObszar").selectOption("it");
  await karta.locator("#brakiCel").fill("10");
  await karta.locator("#brakiSprawdz").click();
  const temat = karta.locator(`#brakiTematy tr[data-temat="${TEMAT}"]`);
  await expect(temat).toContainText("3");
  await expect(temat.locator("td").nth(2)).toHaveText("7");
  await karta.getByText(/Pytania bez wyjaśnienia/).click();
  await expect(karta.locator(".ids code", { hasText: `${ZESTAW}-03` })).toBeVisible();
});
