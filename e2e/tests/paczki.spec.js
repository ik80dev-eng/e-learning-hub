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

/** Paczka z katalogu material/ w repozytorium (materiał w formacie kanonicznym, R-95). */
function paczkaZRepo() {
  const fs = require("fs"), path = require("path");
  const dir = path.resolve(__dirname, "../../material"), pliki = {};
  const dodaj = (wzgl) => {
    const p = path.join(dir, wzgl);
    if (fs.statSync(p).isDirectory()) fs.readdirSync(p).sort().forEach(f => dodaj(path.join(wzgl, f)));
    else pliki[wzgl.split(path.sep).join("/")] = fs.readFileSync(p);
  };
  ["obszary.json", "zestawy", "obrazy"].forEach(dodaj);
  return h.zip(pliki);
}

test("[R-98] cały materiał z repozytorium (material/) przechodzi podgląd importu bez błędów i ostrzeżeń", async ({ page }) => {
  await h.zalogujRodzica(page);
  await page.click("nav [data-tab=material]");
  const karta = page.locator("#paczkaImport");
  await karta.locator("#paczkaPlik").setInputFiles(plik(paczkaZRepo(), "material.zip"));
  await expect(karta.locator('tr[data-zestaw="nn-podstawy"]')).toBeVisible();
  await expect(karta.locator(".uwagi.err")).toHaveCount(0);
  await expect(karta.locator(".uwagi.warnbox")).toHaveCount(0);
  await expect(karta.locator(".tile", { hasText: "nowe obrazki" }).locator(".v"))
    .toHaveText(String(require("fs").readdirSync(require("path").resolve(__dirname, "../../material/obrazy")).length));
  await expect(karta.locator("#paczkaZastosuj")).toBeEnabled();
});

test("[R-95] kod przy pytaniu z paczki widać w „Ćwicz” jako blok kodu", async ({ browser }) => {
  const rodzic = await (await browser.newContext()).newPage();
  await h.zalogujRodzica(rodzic);
  const tz = `it-e2e-kod-${znacznik}`, zid = `e2e-kod-${znacznik}`;
  const zestawKod = JSON.stringify({ format: 1, id: zid, temat: tz, nazwa: "E2E kod " + znacznik, pytania: [{
    id: `${zid}-01`, tresc: "Co wypisze ten kod?", odpowiedzi: ["3.5"], bledne: ["4.0", "0.0", "5.5"], trudnosc: 10,
    wyjasnienie: "0,5 + 1 − 1 + 3 = 3,5", kod: { jezyk: "java", tekst: "double z = 0.5;\nz += 2 * 0.5;\nSystem.out.println(z + 2);" } }] });
  const csrf = decodeURIComponent((await rodzic.context().cookies()).find(c => c.name === "XSRF-TOKEN").value);
  const zapis = await rodzic.request.post("/api/material/paczka?proba=false", { headers: { "X-XSRF-TOKEN": csrf },
    multipart: { plik: plik(h.zip({ "obszary.json": JSON.stringify({ format: 1, tematy: [{ id: tz, obszar: "it", nazwa: "E2E · Kod " + znacznik, app: "cwicz" }] }),
      [`zestawy/${zid}.json`]: zestawKod })) } });
  expect(zapis.ok(), await zapis.text()).toBeTruthy();
  await h.nowyFormularz(rodzic);
  await h.ustawCel(rodzic, { nazwa: "E2E kod " + znacznik, obszar: "it", zestawy: [zid], pytan: 1, powtorek: 1 });

  const u = await (await browser.newContext()).newPage();
  const karta = await h.startUcznia(u, "Sebastian", "E2E kod " + znacznik);
  await karta.locator("a.go").click();
  const kod = u.locator("#introQ pre.kod");
  await expect(kod).toBeVisible();
  await expect(kod).toHaveAttribute("data-jezyk", "java");
  await expect(kod.locator("code")).toHaveText("double z = 0.5;\nz += 2 * 0.5;\nSystem.out.println(z + 2);");
  await u.locator("#introNext").click();
  await expect(u.locator("#q pre.kod")).toBeVisible();   // to samo pytanie w nauce
});

test("[R-107] zestaw z paczki to nie zestaw generowany: cel wg trudności widzi jego temat i pytania", async ({ page }) => {
  await h.zalogujRodzica(page);
  const tz = `it-e2e-tr-${znacznik}`, zid = `e2e-tr-${znacznik}`;
  const zestaw = JSON.stringify({ format: 1, id: zid, temat: tz, nazwa: "E2E trudność " + znacznik, pytania: [
    { id: `${zid}-01`, tresc: "Ile to 2 + 2?", odpowiedzi: ["4"], bledne: ["3", "5", "22"], wyjasnienie: "2 + 2 = 4", trudnosc: 5 },
    { id: `${zid}-02`, tresc: "Ile to 12 · 12?", odpowiedzi: ["144"], bledne: ["124", "142", "164"], wyjasnienie: "12 · 12 = 144", trudnosc: 60 }] });
  const csrf = decodeURIComponent((await page.context().cookies()).find(c => c.name === "XSRF-TOKEN").value);
  const zapis = await page.request.post("/api/material/paczka?proba=false", { headers: { "X-XSRF-TOKEN": csrf },
    multipart: { plik: plik(h.zip({ "obszary.json": JSON.stringify({ format: 1, tematy: [{ id: tz, obszar: "it", nazwa: "E2E · Trudność " + znacznik, app: "cwicz" }] }),
      [`zestawy/${zid}.json`]: zestaw })) } });
  expect(zapis.ok(), await zapis.text()).toBeTruthy();

  const obszary = await (await page.request.get("/api/areas")).json();
  const z = obszary.flatMap(a => a.topics).flatMap(t => t.sets).find(s => s.id === zid);
  expect(z.generated).toBe(false);
  expect(z.paczka).toBe(true);

  await h.nowyFormularz(page);
  await page.selectOption("#gArea", "it");
  await page.check("input[name=gWybor][value=trudnosc]");
  await expect(page.locator(`#gTopics input[value="${tz}"]`)).toBeVisible();
  // trudność 1–10 (domyślnie): pasuje pytanie z oceną 5, a nie to z 60
  const r = await (await page.request.get(`/api/trudnosc?area=it&min=1&max=10&topics=${tz}`)).json();
  expect(r.count).toBe(1);
});
