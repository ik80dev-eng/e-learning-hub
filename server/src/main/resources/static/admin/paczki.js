/*
 * Panel rodzica, zakładka „Materiał”: import paczki materiału z podglądem zmian (R-96)
 * i raport braków materiału (R-99). Komponenty Preact + htm bez budowania (R-59).
 */
import { html, render, useState } from "/apps/wspolne/vendor/preact-htm.js";
import { ile } from "/apps/wspolne/ui.js";
import { csrf } from "/apps/wspolne/api.js";

const PYTANIA = ["pytanie", "pytania", "pytań"], ZESTAWY = ["zestaw", "zestawy", "zestawów"], OBRAZKI = ["obrazek", "obrazki", "obrazków"];
const BLEDY = ["błąd", "błędy", "błędów"], OSTRZEZENIA = ["ostrzeżenie", "ostrzeżenia", "ostrzeżeń"], TEMATY = ["temat", "tematy", "tematów"];
const rozmiar = b => b >= 1048576 ? (b / 1048576).toFixed(1).replace(".", ",") + " MB" : Math.max(1, Math.round(b / 1024)) + " KB";

/**
 * Wysłanie paczki z paskiem postępu (paczka może mieć setki MB, na malinkę idzie długo).
 * @param {File} plik @param {boolean} proba @param {(pct: number) => void} onProgress
 */
export function wyslijPaczke(plik, proba, onProgress) {
  return new Promise((resolve, reject) => {
    const fd = new FormData();
    fd.append("plik", plik);
    const x = new XMLHttpRequest();
    x.open("POST", `/api/material/paczka?proba=${proba}`);
    x.setRequestHeader("X-XSRF-TOKEN", csrf());
    x.setRequestHeader("Accept", "application/json");
    x.upload.onprogress = e => e.lengthComputable && onProgress(Math.round(e.loaded * 100 / e.total));
    x.onload = () => {
      let d = null; try { d = JSON.parse(x.responseText); } catch (e) { /* np. 413 z nginx */ }
      if (x.status >= 200 && x.status < 300) resolve(d);
      else reject(new Error((d && (d.message || d.error)) || (x.status === 413 ? "Paczka za duża dla serwera (nginx: client_max_body_size)" : "błąd " + x.status)));
    };
    x.onerror = () => reject(new Error("Brak połączenia z serwerem"));
    x.send(fd);
  });
}

/** Podsumowanie raportu: ile czego zmieni import. */
export function podsumuj(r) {
  const z = r.zestawy || [];
  const suma = k => z.reduce((s, x) => s + (x[k] || []).length, 0);
  return {
    noweZestawy: z.filter(x => x.stan === "nowy").length,
    zmienioneZestawy: z.filter(x => x.stan === "zmieniony").length,
    bezZmian: z.filter(x => x.stan === "bez zmian").length,
    nowe: suma("nowe"), zmienione: suma("zmienione"), usuniete: suma("usuniete"),
    obrazkiNowe: r.obrazkiNowe || 0, obrazkiIstniejace: r.obrazkiIstniejace || 0,
    bledy: (r.bledy || []).length, ostrzezenia: (r.ostrzezenia || []).length
  };
}

/** Czy jest co zapisać: brak błędów i choć jedna zmiana. */
export const moznaZastosowac = r => {
  const p = podsumuj(r);
  return p.bledy === 0 && (p.noweZestawy + p.zmienioneZestawy + p.obrazkiNowe > 0);
};

const gdzie = u => [u.zestaw, u.pytanie].filter(Boolean).join(" · ");

function Uwagi({ lista, klasa, tytul, otwarte }) {
  if (!lista.length) return null;
  return html`<details class=${"uwagi " + klasa} open=${otwarte}>
    <summary><b>${tytul}</b></summary>
    <ul>${lista.slice(0, 300).map(u => html`<li>${gdzie(u) && html`<code>${gdzie(u)}</code> — `}${u.opis}</li>`)}</ul>
    ${lista.length > 300 && html`<p class="soft">…i ${lista.length - 300} więcej.</p>`}
  </details>`;
}

function Lista({ ids, etykieta }) {
  if (!ids || !ids.length) return null;
  return html`<details><summary>${etykieta}: ${ids.length}</summary>
    <div class="ids">${ids.slice(0, 200).map(i => html`<code>${i}</code> `)}${ids.length > 200 && html`<span class="soft">…i ${ids.length - 200} więcej</span>`}</div></details>`;
}

/** Raport z podglądu albo zastosowania paczki. */
export function Raport({ r }) {
  const p = podsumuj(r);
  const zm = (r.zestawy || []).filter(x => x.stan !== "bez zmian");
  return html`<div class="raport" aria-live="polite">
    <div class="tiles">
      <div class="tile"><div class="k">nowe zestawy</div><div class="v">${p.noweZestawy}</div></div>
      <div class="tile"><div class="k">zmienione zestawy</div><div class="v">${p.zmienioneZestawy}</div></div>
      <div class="tile"><div class="k">bez zmian (pominięte)</div><div class="v">${p.bezZmian}</div></div>
      <div class="tile"><div class="k">nowe pytania</div><div class="v">${p.nowe}</div></div>
      <div class="tile"><div class="k">zmienione pytania</div><div class="v">${p.zmienione}</div></div>
      <div class=${"tile" + (p.usuniete ? " uwaga" : "")}><div class="k">usunięte pytania</div><div class="v">${p.usuniete}</div></div>
      <div class="tile"><div class="k">nowe obrazki (${p.obrazkiIstniejace} już są)</div><div class="v">${p.obrazkiNowe}</div></div>
    </div>
    <${Uwagi} lista=${r.bledy || []} klasa="err" tytul=${"⛔ " + ile(p.bledy, BLEDY) + " — popraw paczkę, import jest zablokowany"} otwarte=${true} />
    <${Uwagi} lista=${r.ostrzezenia || []} klasa="warnbox" tytul=${"⚠️ " + ile(p.ostrzezenia, OSTRZEZENIA) + " (nie blokują importu)"} otwarte=${false} />
    ${zm.length > 0 && html`<div class="tablewrap"><table class="mtab paczka">
      <thead><tr><th>Zestaw</th><th>Stan</th><th>Pytań</th><th>Zmiany</th></tr></thead>
      <tbody>${zm.map(z => html`<tr data-zestaw=${z.id}>
        <td><b>${z.nazwa}</b><br /><code class="soft">${z.id}</code></td>
        <td><span class=${"tag " + (z.stan === "nowy" ? "nowy" : "zm")}>${z.stan}</span></td>
        <td>${z.pytania}</td>
        <td><${Lista} ids=${z.nowe} etykieta="nowe" /><${Lista} ids=${z.zmienione} etykieta="zmienione" />
          <${Lista} ids=${z.usuniete} etykieta="usunięte (postęp zostaje w bazie)" /></td>
      </tr>`)}</tbody></table></div>`}
  </div>`;
}

/* ---------- import paczki (R-96) ---------- */
function ImportPaczki({ poZmianie }) {
  const [plik, setPlik] = useState(/** @type {File|null} */ (null));
  const [raport, setRaport] = useState(null), [post, setPost] = useState(null), [msg, setMsg] = useState(null);

  async function wybrano(e) {
    const f = e.currentTarget.files[0]; e.currentTarget.value = "";
    if (!f) return;
    setPlik(f); setRaport(null); setMsg(null);
    try { setPost(0); setRaport(await wyslijPaczke(f, true, setPost)); }
    catch (x) { setMsg({ ok: false, t: x.message }); setPlik(null); }
    setPost(null);
  }
  async function zastosuj() {
    const p = podsumuj(raport);
    if (p.usuniete && !confirm(`Paczka usunie ${ile(p.usuniete, PYTANIA)} z bazy. Postęp ucznia w pozostałych pytaniach zostaje. Zastosować?`)) return;
    try {
      setPost(0);
      const r = await wyslijPaczke(plik, false, setPost);
      setRaport(r);
      if (r.zastosowano) { setMsg({ ok: true, t: "Zastosowano — materiał jest w bazie." }); setPlik(null); poZmianie(); }
      else setMsg({ ok: false, t: "Nie zastosowano — paczka ma błędy." });
    } catch (x) { setMsg({ ok: false, t: x.message }); }
    setPost(null);
  }
  function anuluj() { setPlik(null); setRaport(null); setMsg(null); }

  return html`<section class="card" id="paczkaImport">
    <h2>📦 Import paczki materiału</h2>
    <p class="soft" style="margin-top:0">Plik <code>.zip</code> z <code>obszary.json</code>, <code>zestawy/*.json</code> i <code>obrazy/</code> (format opisany w <code>material/README.md</code>).
      Najpierw zobaczysz, co się zmieni — nic nie jest zapisywane, dopóki nie klikniesz „Zastosuj”. Pytania są rozpoznawane po identyfikatorze, więc poprawki nie zerują postępu.</p>
    <div class="row">
      <label class="up">${post != null ? `Wysyłanie… ${post}%` : plik ? "📂 Inna paczka" : "📂 Wybierz paczkę (.zip)"}
        <input type="file" id="paczkaPlik" accept=".zip,application/zip" disabled=${post != null} onChange=${wybrano} /></label>
      <a class="navlink" id="paczkaEksport" href="/api/material/paczka" download>⬇️ Pobierz cały materiał jako paczkę</a>
    </div>
    ${plik && html`<p><b>${plik.name}</b> <span class="soft">${rozmiar(plik.size)}${raport && !raport.zastosowano ? " · podgląd, jeszcze nic nie zapisano" : ""}</span></p>`}
    ${raport && html`<${Raport} r=${raport} />`}
    ${plik && raport && !raport.zastosowano && html`<div class="row">
      <button class="go" id="paczkaZastosuj" disabled=${post != null || !moznaZastosowac(raport)} onClick=${zastosuj}>✅ Zastosuj</button>
      <button class="warn" onClick=${anuluj}>Anuluj</button>
      ${!moznaZastosowac(raport) && html`<span class="soft">${podsumuj(raport).bledy ? "Najpierw popraw błędy w paczce." : "Paczka nic nie zmienia."}</span>`}
    </div>`}
    ${msg && html`<div class=${"msg " + (msg.ok ? "ok" : "err")} id="paczkaMsg">${msg.t}</div>`}
  </section>`;
}

/* ---------- raport braków (R-99) ---------- */
function Braki({ obszary, api }) {
  const domyslny = obszary.some(o => o.id === "it") ? "it" : (obszary[0] || { id: "" }).id;
  const [wybrany, setObszar] = useState("");
  const obszar = obszary.some(o => o.id === wybrany) ? wybrany : domyslny;   // drzewo obszarów dochodzi po chwili
  const [cel, setCel] = useState(150), [b, setB] = useState(null), [msg, setMsg] = useState(null), [czeka, setCzeka] = useState(false);

  async function sprawdz() {
    setCzeka(true); setMsg(null);
    try { setB(await api("GET", `/api/material/braki?cel=${cel}&obszar=${encodeURIComponent(obszar)}`)); }
    catch (x) { setMsg(x.message); }
    setCzeka(false);
  }
  const tematy = b ? b.tematy : [];
  const brakRazem = tematy.reduce((s, t) => s + t.brakuje, 0);
  return html`<section class="card" id="braki">
    <h2>🔎 Braki materiału</h2>
    <p class="soft" style="margin-top:0">Lista zadań do kolejnych paczek: tematy z mniejszą liczbą pytań niż cel, pytania bez wyjaśnienia i bez trudności, brakujące obrazki.</p>
    <div class="row">
      <label>Obszar <select id="brakiObszar" value=${obszar} onChange=${e => setObszar(e.currentTarget.value)}>
        ${obszary.map(o => html`<option value=${o.id}>${o.name}</option>`)}</select></label>
      <label>Cel na temat <input id="brakiCel" type="number" min="1" max="5000" style="width:6em" value=${cel}
        onInput=${e => setCel(Math.max(1, +e.currentTarget.value || 1))} /> pytań</label>
      <button class="go" id="brakiSprawdz" disabled=${czeka} onClick=${sprawdz}>${czeka ? "Sprawdzam…" : "Sprawdź"}</button>
    </div>
    ${msg && html`<div class="msg err">${msg}</div>`}
    ${b && html`<div aria-live="polite">
      <div class="tiles">
        <div class="tile"><div class="k">${odmTematy(tematy.length)} poniżej celu</div><div class="v">${tematy.length}</div></div>
        <div class="tile"><div class="k">brakujących pytań</div><div class="v">${brakRazem}</div></div>
        <div class="tile"><div class="k">bez wyjaśnienia</div><div class="v">${b.bezWyjasnieniaRazem}</div></div>
        <div class="tile"><div class="k">bez trudności</div><div class="v">${b.bezTrudnosciRazem}</div></div>
        <div class="tile"><div class="k">brakujące obrazki</div><div class="v">${b.obrazki.length}</div></div>
      </div>
      ${!tematy.length && !b.bezWyjasnieniaRazem && !b.bezTrudnosciRazem && !b.obrazki.length && html`<p class="ok">✅ Niczego nie brakuje.</p>`}
      ${tematy.length > 0 && html`<div class="tablewrap"><table class="mtab" id="brakiTematy">
        <thead><tr><th>Temat</th><th>Pytań</th><th>Brakuje do ${b.cel}</th><th></th></tr></thead>
        <tbody>${tematy.map(t => html`<tr data-temat=${t.id}><td><b>${t.nazwa}</b><br /><code class="soft">${t.id}</code></td>
          <td>${t.pytania}</td><td>${t.brakuje}</td>
          <td><div class="bar"><i style=${`width:${Math.min(100, Math.round(t.pytania * 100 / b.cel))}%`}></i></div></td></tr>`)}</tbody></table></div>`}
      <${Probka} n=${b.bezWyjasnieniaRazem} lista=${b.bezWyjasnienia} tytul="Pytania bez wyjaśnienia" />
      <${Probka} n=${b.bezTrudnosciRazem} lista=${b.bezTrudnosci} tytul="Pytania bez trudności" />
      ${b.obrazki.length > 0 && html`<details class="uwagi err"><summary><b>Brakujące obrazki: ${b.obrazki.length}</b></summary>
        <ul>${b.obrazki.map(o => html`<li>${o.setName}: <code>${o.marker}</code></li>`)}</ul></details>`}
    </div>`}
  </section>`;
}
const odmTematy = n => ile(n, TEMATY).replace(/^\d+ /, "");

function Probka({ n, lista, tytul }) {
  if (!n) return null;
  return html`<details><summary><b>${tytul}: ${n}</b>${n > lista.length ? html` <span class="soft">(pierwsze ${lista.length})</span>` : ""}</summary>
    <div class="ids">${lista.map(p => html`<code title=${"zestaw " + p.zestaw}>${p.pytanie}</code> `)}</div></details>`;
}

const STYL = `
#paczki table.mtab{min-width:0;width:100%}#paczki .mtab td:first-child{min-width:0;word-break:break-word}
#tab-material .tile.uwaga{border-color:var(--s-bad)}
#tab-material .tile .v{font-size:26px}
#tab-material .uwagi{margin:8px 0;padding:6px 10px;border-radius:10px;border:1px solid currentColor}
#tab-material .uwagi ul{margin:6px 0 0;padding-left:20px;max-height:320px;overflow:auto}
#tab-material .warnbox{color:light-dark(#8a5a00,#fbb315)}
#tab-material .ids{max-height:160px;overflow:auto;font-size:12px;line-height:1.7}
#tab-material .tag.nowy{background:color-mix(in srgb,var(--s-good) 25%,transparent)}
#tab-material .tag.zm{background:color-mix(in srgb,var(--s-warn) 30%,transparent)}
#tab-material .bar{width:90px;height:8px;background:var(--s-none);border-radius:4px;overflow:hidden}
#tab-material .bar i{display:block;height:100%;background:var(--s-good)}
`;

/**
 * Wstawia karty importu paczki i raportu braków.
 * @param {HTMLElement} el
 * @param {{ api: Function, obszary: {id: string, name: string}[], poZmianie: () => void }} o
 */
export function pokazPaczki(el, o) {
  if (!document.getElementById("paczkiStyl")) {
    const s = document.createElement("style"); s.id = "paczkiStyl"; s.textContent = STYL; document.head.appendChild(s);
  }
  render(html`<${ImportPaczki} poZmianie=${o.poZmianie} /><${Braki} obszary=${o.obszary} api=${o.api} />`, el);
}
