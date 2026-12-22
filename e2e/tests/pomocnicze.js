// Wspólne kroki testów end-to-end (R-57).
const { expect } = require("@playwright/test");

const ADMIN = { user: process.env.ADMIN_USERNAME || "rodzic", pass: process.env.ADMIN_PASSWORD || "ci-haslo-123" };

/** Loguje rodzica i otwiera panel; domyślnie od razu zakładka „Cele” (R-109: panel startuje od „Przeglądu”). */
async function zalogujRodzica(page, zakladka = "goals") {
  await page.goto("/admin");
  await page.fill("#username", ADMIN.user);
  await page.fill("#password", ADMIN.pass);
  await page.locator("button[type=submit]").click();
  await expect(page).toHaveURL(/\/admin/);
  await expect(page.locator("#gArea option").first()).toBeAttached();
  if (zakladka) {
    await page.click(`nav [data-tab="${zakladka}"]`);
    await expect(page.locator("#tab-" + zakladka)).toBeVisible();
  }
}

/** Suwak (input type=range): Playwright nie umie go „wypełnić”, więc ustawiamy wartość jak przeciągnięcie. */
async function suwak(page, sel, v) {
  await page.locator(sel).evaluate((el, v) => {
    el.value = v;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }, String(v));
}

/**
 * Ustawia cel w panelu rodzica tak, jak robi to rodzic: suwaki, przełączniki, przycisk „Ustaw cel”.
 * o: { nazwa, obszar, zestawy[], pytan, powtorek, nauka, test, wielkieLitery, polskieLitery, literowka,
 *      kolejnosc (kolejno|mieszane|losowo), runda, testPytan, kolejnoscTestu (kolejno|losowo), wymowa (liczba prób), testOdRazu,
 *      dzwieki (false = wyłączone) }
 */
async function ustawCel(page, o) {
  await page.selectOption("#gArea", o.obszar);
  for (const z of o.zestawy) {
    // R-106: duży obszar startuje zwinięty — zestaw szukam po identyfikatorze
    const pole = page.locator(`#gSets input[value="${z}"]`);
    if (!(await pole.count()) && (await page.locator("#gSzukaj").count())) await page.fill("#gSzukaj", z);
    await pole.check();
  }
  if (await page.locator("#gSzukaj").count()) await page.fill("#gSzukaj", "");
  if (o.pytan) await suwak(page, "#gPool", o.pytan);
  if (o.powtorek) await suwak(page, "#gNeed", o.powtorek);
  if (o.nauka) await page.check(`input[name=gAnsLearn][value=${o.nauka}]`);
  if (o.test) await page.check(`input[name=gAnsTest][value=${o.test}]`);
  if (o.wielkieLitery === false) await page.uncheck("#mCase");
  if (o.polskieLitery === false) await page.uncheck("#mPolish");
  if (o.literowka) await page.check("#mTypo");
  if (o.kolejnosc) await page.check(`input[name=gOrder][value=${o.kolejnosc}]`);
  if (o.runda) await suwak(page, "#gRound", o.runda);
  if (o.testPytan) await suwak(page, "#gTestLen", o.testPytan);
  if (o.kolejnoscTestu) await page.check(`input[name=gTestOrder][value=${o.kolejnoscTestu}]`);
  if (o.dzwieki === false) await page.uncheck("#gSounds");
  if (o.wymowa) { await page.check("#gSayOn"); await suwak(page, "#gSay", o.wymowa); }
  if (o.testOdRazu) await page.uncheck("#gLearnFirst");
  await page.fill("#gName", o.nazwa);
  await page.click("#gSave");
  await expect(page.locator("#gMsg")).toHaveText("Cel ustawiony");
}

/** Świeży formularz celu w panelu (po zapisie formularz zostaje z poprzednimi zaznaczeniami). */
async function nowyFormularz(page) {
  await page.reload();
  await expect(page.locator("#gArea option").first()).toBeAttached();
}

/** Ekran startowy ucznia; przy pierwszym wejściu podaje imię. Zwraca kartę celu o tej nazwie. */
async function startUcznia(page, imie, cel) {
  await page.goto("/");
  const imieIn = page.locator("#nameIn");
  const karta = page.locator("section.goal", { has: page.locator("h3", { hasText: cel }) });
  await expect(page.locator("#nameIn:visible").or(karta).first()).toBeVisible();
  if (await imieIn.isVisible()) {
    await imieIn.fill(imie);
    await imieIn.press("Enter");
  }
  await expect(karta).toBeVisible();
  return karta;
}

/** Odpowiedzi do pytań celu z serwera: "zestaw|klucz" → pierwsza dobra odpowiedź. */
async function odpowiedzi(page, goalId) {
  const r = await page.request.get(`/api/goals/${goalId}/items`);
  expect(r.ok()).toBeTruthy();
  return new Map((await r.json()).map(it => [it.setId + "|" + it.key, it.answers[0]]));
}

const goalIdZ = href => new URL(href, "http://x").searchParams.get("goal");

/** Przechodzi przez „Poznaj” i odpowiada (wpisując) aż do ekranu końcowego. zmien: jak przerobić dobrą odpowiedź. */
async function odpowiadajDoKonca(page, ans, zmien = a => a) {
  for (let n = 0; n < 200; n++) {
    const intro = page.locator("#introNext"), wpisz = page.locator("#typeIn"), koniec = page.locator("#scrEnd");
    await expect(page.locator("#introNext:visible, #typeIn:enabled:visible, #scrEnd:visible").first()).toBeVisible();
    if (await koniec.isVisible()) return;
    if (await intro.isVisible()) { await intro.click(); continue; }
    const key = await page.locator("#quiz").getAttribute("data-item");
    expect(ans.has(key), `nieznane pytanie ${key}`).toBeTruthy();
    await wpisz.fill(zmien(ans.get(key)));
    await wpisz.press("Enter");
    await page.locator("#nextBtn").click();
  }
  throw new Error("Ćwiczenie się nie skończyło");
}

/** Zapytanie rodzica do API z tokenem CSRF (np. sprzątanie po teście). */
async function apiRodzica(page, method, url, data) {
  const csrf = (await page.context().cookies()).find(c => c.name === "XSRF-TOKEN");
  return page.request.fetch(url, { method, data, headers: { "X-XSRF-TOKEN": csrf ? decodeURIComponent(csrf.value) : "" } });
}

/** Własny zestaw testu (świeże pytania, których żaden wcześniejszy test nie „poznał”); potem świeży formularz celu. */
async function nowyZestaw(page, id, tekst, topicId = "slowka") {
  const r = await apiRodzica(page, "PUT", "/api/sets/" + id, { topicId, name: id, reverse: false, text: tekst });
  expect(r.ok(), await r.text()).toBeTruthy();
  await nowyFormularz(page);
}

/** Dźwięk w przeglądarce na niby: window.__tony — częstotliwości zagranych tonów (dobra 660, 880; zła 300, 220). */
const dzwiekiNaNiby = () => {
  window.__tony = [];
  window.AudioContext = window.webkitAudioContext = class {
    constructor() { this.currentTime = 0; this.destination = {}; }
    createOscillator() { return { type: "", frequency: { set value(v) { window.__tony.push(v); } }, connect() {}, start() {}, stop() {} }; }
    createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; }
  };
};

/** Mowa w przeglądarce na niby: lektor kończy od razu, rozpoznawanie „słyszy” według planu
 *  window.__plan (kolejne próby: "dobrze" | "zle" | "cisza" | "err:<kod błędu>"; domyślnie "dobrze"). */
const mowaNaNiby = () => {
  window.__plan = JSON.parse(sessionStorage.getItem("__plan") || "[]"); window.__proby = []; window.__lektor = [];
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  Object.defineProperty(window, "speechSynthesis", { value: {
    getVoices: () => [{ name: "Google UK English Female", lang: "en-GB" }], cancel() {},
    speak(u) { window.__lektor.push(u.text); setTimeout(() => u.onend && u.onend(), 20); }, onvoiceschanged: null } });
  class SR {
    start() {
      const cel = [...document.querySelectorAll(".fb")].map(e => e.textContent).find(t => t.startsWith("Powiedz po angielsku: "));
      const co = window.__plan.shift() || "dobrze";
      sessionStorage.setItem("__plan", JSON.stringify(window.__plan));
      window.__proby.push(co);
      this.t = setTimeout(() => {
        if (co.startsWith("err:")) { this.onerror({ error: co.slice(4) }); this.onend(); return; }   // np. err:not-allowed
        if (co !== "cisza") this.onresult({ results: [[{ transcript: co === "dobrze" ? (cel || "").slice(22) : "banana split" }]] });
        this.onend();
      }, 60);
    }
    abort() { clearTimeout(this.t); if (this.onerror) this.onerror({ error: "aborted" }); if (this.onend) this.onend(); }
  }
  window.SpeechRecognition = SR; window.webkitSpeechRecognition = SR;
};

/* ---------- zip bez kompresji (paczki materiału, R-96) — bez dodatkowych zależności ---------- */
const CRC = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = b => { let c = 0xffffffff; for (const x of b) c = CRC[(c ^ x) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };

/** Archiwum zip (metoda „stored”) z plików { "ścieżka": string|Buffer }. */
function zip(pliki) {
  const lokalne = [], centralny = [];
  let off = 0;
  for (const [nazwa, tresc] of Object.entries(pliki)) {
    const n = Buffer.from(nazwa, "utf8"), d = Buffer.isBuffer(tresc) ? tresc : Buffer.from(tresc, "utf8"), crc = crc32(d);
    const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6);
    h.writeUInt32LE(crc, 14); h.writeUInt32LE(d.length, 18); h.writeUInt32LE(d.length, 22); h.writeUInt16LE(n.length, 26);
    const c = Buffer.alloc(46); c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8);
    c.writeUInt32LE(crc, 16); c.writeUInt32LE(d.length, 20); c.writeUInt32LE(d.length, 24); c.writeUInt16LE(n.length, 28); c.writeUInt32LE(off, 42);
    lokalne.push(h, n, d); centralny.push(c, n);
    off += 30 + n.length + d.length;
  }
  const cd = Buffer.concat(centralny), k = Buffer.alloc(22), ile = Object.keys(pliki).length;
  k.writeUInt32LE(0x06054b50, 0); k.writeUInt16LE(ile, 8); k.writeUInt16LE(ile, 10); k.writeUInt32LE(cd.length, 12); k.writeUInt32LE(off, 16);
  return Buffer.concat([...lokalne, cd, k]);
}

module.exports = { zip, suwak, dzwiekiNaNiby, nowyZestaw, nowyFormularz, apiRodzica, mowaNaNiby, zalogujRodzica, ustawCel, startUcznia, odpowiedzi, goalIdZ, odpowiadajDoKonca };
