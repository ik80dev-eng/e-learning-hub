// R-101: aplikacja jako PWA — instalacja na ekranie głównym i praca bez internetu.
const fs = require("fs"), path = require("path");
const { test, expect } = require("./fixtury");

test.use({ serviceWorkers: "allow" });

/** Lista SHELL z sw.js — te pliki muszą istnieć na serwerze i trafić do pamięci przy instalacji. */
function shell() {
  const kod = fs.readFileSync(path.resolve(__dirname, "../../sw.js"), "utf8");
  const blok = kod.match(/const SHELL = \[([\s\S]*?)\];/);
  if (!blok) throw new Error("brak listy SHELL w sw.js");
  return [...blok[1].matchAll(/"([^"]+)"/g)].map(m => m[1]);
}

/** Czeka, aż Service Worker przejmie stronę i zapisze w pamięci wszystkie pliki z listy. */
async function gotowy(page, lista) {
  await page.evaluate(() => navigator.serviceWorker.ready);
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
  await expect.poll(() => page.evaluate(async lista => {
    const brak = [];
    for (const p of lista) if (!(await caches.match(new URL(p, location.origin + "/").href))) brak.push(p);
    return brak;
  }, lista)).toEqual([]);
}

test("[R-101] manifest i ikony pozwalają zainstalować aplikację; każdy plik z listy Service Workera istnieje", async ({ page, request }) => {
  await page.goto("/");
  const href = await page.locator('link[rel="manifest"]').getAttribute("href");
  expect(href).toBe("manifest.webmanifest");
  const r = await request.get("/manifest.webmanifest");
  expect(r.ok()).toBe(true);
  const m = await r.json();
  expect(m).toMatchObject({ short_name: "Nauka", display: "standalone", start_url: "./", scope: "./" });
  const rozmiary = m.icons.map(i => i.sizes);
  expect(rozmiary).toContain("192x192");
  expect(rozmiary).toContain("512x512");
  expect(m.icons.some(i => i.purpose === "maskable")).toBe(true);
  for (const i of m.icons) {
    const img = await request.get("/" + i.src);
    expect(img.ok(), i.src).toBe(true);
    expect(img.headers()["content-type"]).toContain("image/png");
  }
  for (const p of shell()) expect((await request.get("/" + p.replace(/^\.\//, ""))).ok(), p).toBe(true);

  // każda aplikacja ucznia wskazuje manifest i rejestruje Service Workera
  const katalogi = fs.readdirSync(path.resolve(__dirname, "../../apps"), { withFileTypes: true })
    .filter(d => d.isDirectory() && fs.existsSync(path.resolve(__dirname, "../../apps", d.name, "index.html")))
    .map(d => d.name);
  for (const k of katalogi) {
    expect(shell(), `apps/${k}/ na liście SHELL w sw.js`).toContain(`apps/${k}/`);
    await page.goto(`/apps/${k}/`);
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute("href", "../../manifest.webmanifest");
    await expect(page.locator('script[src$="wspolne/pwa.js"]')).toHaveCount(1);
  }
});

test("[R-101] bez internetu strona startowa i aplikacje otwierają się z pamięci urządzenia", async ({ page, context }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Aplikacje do nauki");
  await gotowy(page, shell());

  await context.setOffline(true);
  try {
    await page.reload();
    await expect(page).toHaveTitle("Aplikacje do nauki");
    await expect(page.locator("h1")).toBeVisible();

    await page.goto("/apps/tabliczka/");
    await expect(page.locator("body")).toBeVisible();
    expect(await page.title()).not.toBe("");
    await page.goto("/apps/cwicz/?cel=1");   // adres z parametrem — ta sama strona z pamięci
    await expect(page).toHaveTitle(/Ćwiczenie/);

    // /api/ idzie zawsze do sieci (offline obsługuje sync.js), więc bez internetu zapytanie się nie udaje
    const api = await page.evaluate(() => fetch("/api/health").then(() => "ok", () => "brak sieci"));
    expect(api).toBe("brak sieci");
  } finally {
    await context.setOffline(false);
  }
});
