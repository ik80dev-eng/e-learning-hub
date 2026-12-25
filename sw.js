// R-101: Service Worker — aplikacje ucznia działają też bez internetu i startują z ekranu głównego.
// Leży w katalogu głównym, bo obsługuje tylko adresy pod swoim katalogiem (strona startowa i apps/).
//
// Zasady:
// - strony, skrypty i style: najpierw sieć (zawsze najnowsza wersja z serwera), kopia w pamięci tylko na brak sieci;
//   dzięki temu nowa wersja aplikacji nie wymaga zmiany numeru — numer zmieniamy tylko, gdy zmienia się lista SHELL;
// - obrazki (/obrazy/, ikony): najpierw pamięć, bo się nie zmieniają; brakujący obrazek dociągany z sieci;
// - /api/: bez Service Workera — offline obsługuje sync.js (R-36: kolejka odpowiedzi, kopia odpowiedzi serwera);
// - /admin: bez Service Workera — panel rodzica wymaga sieci (logowanie, sesja).
const VERSION = "nauka-pwa-v1";
const SIEC_MS = 3000;   // tyle czekamy na serwer, zanim pokażemy kopię (np. poza domem bez VPN)

/** Strona startowa i wszystko, czego aplikacje potrzebują do uruchomienia (adresy względem katalogu sw.js). */
const SHELL = [
  "./",
  "manifest.webmanifest",
  "apps/angielski/",
  "apps/cwicz/",
  "apps/he-she-it/",
  "apps/info/",
  "apps/podzielnosc/",
  "apps/scratch/",
  "apps/tabliczka/",
  "apps/wspolne/api.js",
  "apps/wspolne/motyw.css",
  "apps/wspolne/motyw.js",
  "apps/wspolne/pwa.js",
  "apps/wspolne/skroty.js",
  "apps/wspolne/sync.js",
  "apps/wspolne/ui.js",
  "apps/wspolne/ikony/ikona-192.png",
  "apps/wspolne/ikony/ikona-512.png",
];

const base = new URL("./", self.location.href);
const abs = (/** @type {string} */ p) => new URL(p, base).href;

self.addEventListener("install", e => {
  // pojedynczo: jeden brakujący plik nie blokuje instalacji (całość sprawdza test e2e)
  e.waitUntil(caches.open(VERSION)
    .then(c => Promise.all(SHELL.map(p => c.add(new Request(abs(p), { cache: "reload" })).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith("nauka-pwa-") && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/** @param {Request} req @param {Response} res */
function zapisz(req, res) {
  if (res && res.ok && res.type === "basic") {
    const kopia = res.clone();
    caches.open(VERSION).then(c => c.put(req, kopia));
  }
  return res;
}

/** Najpierw sieć (z limitem czasu), potem kopia. */
async function najpierwSiec(/** @type {Request} */ req) {
  const siec = fetch(req).then(r => zapisz(req, r));
  siec.catch(() => {});   // błąd sieci obsługujemy niżej; bez tego przeglądarka zgłasza nieobsłużony błąd
  const czas = new Promise(ok => setTimeout(ok, SIEC_MS, null));
  try {
    const r = await Promise.race([siec, czas]);
    if (r) return r;
  } catch (e) { /* brak sieci */ }
  const kopia = await caches.match(req, { ignoreSearch: req.mode === "navigate" });
  if (kopia) return kopia;
  return siec;   // nie ma kopii — czekamy dalej na sieć (albo jej błąd)
}

/** Najpierw kopia, potem sieć. */
async function najpierwKopia(/** @type {Request} */ req) {
  const kopia = await caches.match(req);
  return kopia || fetch(req).then(r => zapisz(req, r));
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return;           // np. czcionki Google — przeglądarka sama
  const p = "/" + u.pathname.slice(base.pathname.length);  // ścieżka względem katalogu aplikacji
  if (p.startsWith("/api/") || p === "/admin" || p.startsWith("/admin/") || p.startsWith("/login")) return;
  if (p.startsWith("/obrazy/") || p.startsWith("/apps/obrazy/") || p.startsWith("/apps/wspolne/ikony/")) {
    e.respondWith(najpierwKopia(req));
  } else {
    e.respondWith(najpierwSiec(req));
  }
});
