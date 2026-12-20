/*
 * Panel rodzica, zakładka „Materiał”: kolejka zgłoszeń pytań od uczniów (R-103).
 * Komponenty Preact + htm bez budowania (R-59).
 */
import { html, render, useState, useEffect } from "/apps/wspolne/vendor/preact-htm.js";
import { ile } from "/apps/wspolne/ui.js";

export const POWODY = { odpowiedz: "Zła odpowiedź", niejasne: "Niejasne pytanie", obrazek: "Zły obrazek", inne: "Coś innego" };
const STANY = [["nowe", "Nowe"], ["poprawione", "Poprawione"], ["odrzucone", "Odrzucone"], ["wszystkie", "Wszystkie"]];
const ZGLOSZENIA = ["zgłoszenie", "zgłoszenia", "zgłoszeń"];

const data = s => { try { return new Date(s).toLocaleString("pl-PL", { dateStyle: "short", timeStyle: "short" }); } catch (e) { return s; } };
const odp = j => { try { return JSON.parse(j).join(" / "); } catch (e) { return j || ""; } };
const bezZnacznikow = t => String(t || "").replace(/<[^>]*>/g, "");

function Zgloszenie({ z, zmien, czeka }) {
  return html`<li class="zgl" data-zgloszenie=${z.id}>
    <div class="zgl-gora">
      <span class=${"tag powod-" + z.powod}>${POWODY[z.powod] || z.powod}</span>
      <span class="soft">${z.uczen} · ${data(z.utworzone)}${z.zgloszenPytania > 1 ? ` · ${ile(z.zgloszenPytania, ZGLOSZENIA)} tego pytania` : ""}</span>
    </div>
    <div class="zgl-pyt"><b>${bezZnacznikow(z.pytanie)}</b></div>
    <div class="soft">Odpowiedź: ${odp(z.odpowiedzi)}</div>
    ${z.komentarz && html`<blockquote class="zgl-kom">„${z.komentarz}”</blockquote>`}
    <div class="soft zgl-id"><code>${z.zestawId}</code> · ${z.zestaw} · <code>${z.pytanieId}</code>
      ${!z.pytanieIstnieje && html` · <b>pytania już nie ma w bazie</b>`}</div>
    <div class="row zgl-akcje">
      ${z.stan === "nowe"
        ? html`<button class="go" disabled=${czeka} onClick=${() => zmien(z, "poprawione")}>✅ Poprawione</button>
               <button class="warn" disabled=${czeka} onClick=${() => zmien(z, "odrzucone")}>🚫 Odrzuć</button>`
        : html`<span class="badge">${z.stan}${z.zamkniete ? " · " + data(z.zamkniete) : ""}</span>
               <button disabled=${czeka} onClick=${() => zmien(z, "nowe")}>↩️ Przywróć</button>`}
    </div>
  </li>`;
}

function Zgloszenia({ api, onLicznik }) {
  const [stan, setStan] = useState("nowe");
  const [lista, setLista] = useState(/** @type {any[]|null} */ (null));
  const [msg, setMsg] = useState(null), [czeka, setCzeka] = useState(false);

  async function wczytaj(s = stan) {
    try { setLista(await api("GET", "/api/zgloszenia?stan=" + s)); setMsg(null); }
    catch (x) { setMsg(x.message); }
    try { onLicznik((await api("GET", "/api/zgloszenia/licznik")).nowe); } catch (e) { /* znaczek nieobowiązkowy */ }
  }
  useEffect(() => { wczytaj(); }, []);

  async function zmien(z, nowy) {
    setCzeka(true);
    try { await api("PUT", "/api/zgloszenia/" + z.id, { stan: nowy }); await wczytaj(); }
    catch (x) { setMsg(x.message); }
    setCzeka(false);
  }
  const wybierz = s => { setStan(s); setLista(null); wczytaj(s); };

  return html`<section class="card" id="zgloszeniaKarta">
    <h2>🚩 Zgłoszenia pytań</h2>
    <p class="soft" style="margin-top:0">Pytania, które uczeń zgłosił przyciskiem „🚩 Zgłoś pytanie”. Popraw je w kolejnej paczce materiału i oznacz jako poprawione.
      Całą listę dla skryptu pobierzesz z <a href="/api/zgloszenia?stan=nowe" target="_blank"><code>/api/zgloszenia?stan=nowe</code></a>.</p>
    <div class="row" role="group" aria-label="Pokaż">
      ${STANY.map(([s, n]) => html`<button aria-pressed=${s === stan} class=${s === stan ? "on" : ""} data-stan=${s} onClick=${() => wybierz(s)}>${n}</button>`)}
    </div>
    ${msg && html`<div class="msg err">${msg}</div>`}
    ${lista == null ? html`<p class="soft">Wczytuję…</p>`
      : !lista.length ? html`<p class="soft" id="zgloszeniaPusto">${stan === "nowe" ? "✅ Brak nowych zgłoszeń." : "Brak zgłoszeń."}</p>`
      : html`<ul class="zgl-lista">${lista.map(z => html`<${Zgloszenie} key=${z.id} z=${z} zmien=${zmien} czeka=${czeka} />`)}</ul>`}
  </section>`;
}

const STYL = `
#zgloszenia .zgl-lista{list-style:none;padding:0;margin:12px 0 0;display:grid;gap:10px}
#zgloszenia .zgl{border:1px solid var(--line);border-radius:12px;padding:10px 12px}
#zgloszenia .zgl-gora{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px}
#zgloszenia .zgl-pyt{font-size:17px;margin-bottom:2px;word-break:break-word}
#zgloszenia .zgl-kom{margin:8px 0;padding:6px 10px;border-left:4px solid var(--s-warn);background:color-mix(in srgb,var(--s-warn) 12%,transparent);border-radius:6px}
#zgloszenia .zgl-id{font-size:12px;margin-top:4px;word-break:break-all}
#zgloszenia .zgl-akcje{margin-top:8px}
#zgloszenia .tag{padding:1px 8px;border-radius:999px;font-size:12px;font-weight:700;background:color-mix(in srgb,var(--s-bad) 20%,transparent)}
#zgloszenia .tag.powod-niejasne,#zgloszenia .tag.powod-inne{background:color-mix(in srgb,var(--s-warn) 30%,transparent)}
#zgloszenia button.on{outline:3px solid var(--s-good)}
`;

/**
 * Wstawia kartę zgłoszeń. onLicznik — liczba nowych zgłoszeń (znaczek przy zakładce).
 * @param {HTMLElement} el @param {{ api: Function, onLicznik: (n: number) => void }} o
 */
export function pokazZgloszenia(el, o) {
  if (!document.getElementById("zgloszeniaStyl")) {
    const s = document.createElement("style"); s.id = "zgloszeniaStyl"; s.textContent = STYL; document.head.appendChild(s);
  }
  render(null, el);   // świeża lista przy każdym wejściu w zakładkę
  render(html`<${Zgloszenia} api=${o.api} onLicznik=${o.onLicznik} />`, el);
}
