/*
 * Formularz nowego celu w panelu rodzica (R-54, R-55, R-56) jako komponenty Preact + htm (R-59).
 * Bez budowania: przeglądarka wczytuje moduł ES wprost. Cały stan formularza siedzi w jednym miejscu,
 * a opisy „co to znaczy” liczą się z niego przy każdym renderze — nic nie jest przepisywane do DOM-u ręcznie.
 * Identyfikatory pól (gArea, gPool, mCase…) zostają te same, bo korzystają z nich testy end-to-end (R-57).
 */
import { html, render, useState, useEffect } from "/apps/wspolne/vendor/preact-htm.js";
import { stars, odmiana, ile, SLOWA, czesc } from "/apps/wspolne/ui.js";
import { DOMYSLNE_OPCJE } from "/apps/wspolne/api.js";

const gw = n => odmiana(n, SLOWA.gwiazdke);
const NIESKONCZENIE = 500;   // „wszystkie pytania” w teście (serwer przycina do puli)

/** Wskaźniki celu (R-37) z opisami. */
const WSKAZNIKI = [
  { id: "masteredPct", tytul: "⭐ Opanowane pytania", unit: "%", def: 80, on: true, min: 0, max: 100, step: 5,
    teraz: (v, c) => `Co najmniej ${v}% pytań${c.n ? ` (${czesc(v, c.n)} z ${c.n})` : ""} ma ${c.lvl} ${gw(c.lvl)} lub więcej: ${stars(c.lvl)}`,
    jak: "Ile pytań uczeń umie trwale. Gwiazdki ustawiasz wyżej, w „Kiedy pytanie jest opanowane”. Przykład: 12 pytań, 80% → 10 pytań musi mieć tyle gwiazdek." },
  { id: "practicedPct", tytul: "🔁 Przećwiczone pytania", unit: "%", def: 100, on: false, min: 0, max: 100, step: 5,
    teraz: (v, c) => `Co najmniej ${v}% pytań${c.n ? ` (${czesc(v, c.n)} z ${c.n})` : ""} ma w sumie ${c.need} lub więcej dobrych odpowiedzi`,
    jak: "Sprawdza, czy uczeń przeszedł cały materiał. Liczą się wszystkie dobre odpowiedzi, także nie pod rząd i z różnych dni." },
  { id: "testScore", tytul: "📝 Wynik testu", unit: "%", def: 90, on: true, min: 0, max: 100, step: 5,
    teraz: v => `Ostatni test: co najmniej ${v}% dobrych odpowiedzi (np. ${czesc(v, 20)} z 20)`,
    jak: "Liczy się tylko ostatni test zrobiony po ustawieniu celu. Słabszy wynik = trzeba poćwiczyć i zrobić test jeszcze raz." },
  { id: "practiceDays", tytul: "📆 Dni ćwiczeń", unit: " dni", def: 4, on: false, min: 1, max: 30, step: 1,
    teraz: v => `Uczeń ćwiczy w co najmniej ${v} ${v === 1 ? "dniu" : "różnych dniach"}`,
    jak: "Dzień się liczy, gdy jest w nim choć jedna odpowiedź z materiału celu. Kilka krótkich dni utrwala lepiej niż jeden długi wieczór." },
  { id: "maxErrorPct7d", tytul: "❌ Mało błędów", unit: "%", def: 20, on: false, min: 0, max: 100, step: 5,
    teraz: v => `W ostatnich 7 dniach najwyżej ${v}% błędnych odpowiedzi (np. ${czesc(v, 20)} na 20)`,
    jak: "Pokazuje, czy materiał już „siedzi”, a nie tylko był kiedyś przerobiony. Liczą się wszystkie odpowiedzi z ostatniego tygodnia." }
];

const ZESTAW = /** @type {[string, string, string]} */ (["zestaw", "zestawy", "zestawów"]);
const MAX_NAZWA = 70;

/**
 * Nazwa celu ułożona z zaznaczenia (R-68): cały temat (≥ 2 zestawy) → nazwa tematu, inaczej nazwy zestawów;
 * za długie → pierwsza część i „+ N zestawów”; z terminem → „ (do 15.12)”.
 * @param {{ name: string, sets: { id: string, name: string }[] }[]} tematy  @param {string[]} zazn  @param {string} termin
 */
export function nazwaZZaznaczenia(tematy, zazn, termin) {
  /** @type {{ nazwa: string, ile: number }[]} */
  const czesci = [];
  for (const t of tematy) {
    const wybrane = t.sets.filter(z => zazn.includes(z.id));
    if (!wybrane.length) continue;
    if (wybrane.length === t.sets.length && t.sets.length > 1) czesci.push({ nazwa: t.name, ile: wybrane.length });
    else wybrane.forEach(z => czesci.push({ nazwa: z.name, ile: 1 }));
  }
  if (!czesci.length) return "";
  let nazwa = czesci.map(c => c.nazwa).join(", ");
  if (nazwa.length > MAX_NAZWA && czesci.length > 1) {
    const reszta = czesci.slice(1).reduce((a, c) => a + c.ile, 0);
    nazwa = `${czesci[0].nazwa} + ${ile(reszta, ZESTAW)}`;
  }
  const d = /^\d{4}-(\d{2})-(\d{2})$/.exec(termin || "");
  return d ? `${nazwa} (do ${d[2]}.${d[1]})` : nazwa;
}

/** Trudność pytań 1–100 (R-70) słownie. @param {number} v */
export const slowoTrudnosci = v => v <= 10 ? "bardzo łatwe" : v <= 25 ? "łatwe" : v <= 45 ? "średnie" : v <= 65 ? "trudniejsze" : v <= 85 ? "trudne" : "bardzo trudne";
/** Przedział słownie: „bardzo łatwe” albo „łatwe – średnie”. @param {number} od @param {number} doo */
const zakresSlownie = (od, doo) => slowoTrudnosci(od) === slowoTrudnosci(doo) ? slowoTrudnosci(od) : `${slowoTrudnosci(od)} – ${slowoTrudnosci(doo)}`;
/** Tematy, z których można wybierać pytania wg trudności (bez generowanych, np. podzielność). */
const tematyZPytaniami = area => area ? area.topics.filter(t => t.app !== "podzielnosc" && t.sets.some(z => !z.generated)) : [];
/** Treść pytania do podglądu: bez znaczników rysunków. @param {string} q */
const bezZnacznikow = q => q.replace(/\[[^\]]*\]\s*/g, "").trim() || "(pytanie z rysunkiem)";

/**
 * Nazwa celu wg trudności (R-70): „Angielski: bardzo łatwe (1–10)”, z tematami, gdy nie wszystkie, i terminem.
 * @param {any} area @param {{ id: string, name: string }[]} tematy @param {string[]|null} wybrane @param {number} od @param {number} doo @param {string} termin
 */
export function nazwaWgTrudnosci(area, tematy, wybrane, od, doo, termin) {
  if (!area || (wybrane && !wybrane.length)) return "";
  let nazwa = `${area.name}: ${zakresSlownie(od, doo)} (${od}–${doo})`;
  if (wybrane) nazwa += ": " + tematy.filter(t => wybrane.includes(t.id)).map(t => t.name).join(", ");
  if (nazwa.length > MAX_NAZWA) nazwa = `${area.name}: ${zakresSlownie(od, doo)} (${od}–${doo}), ${ile(wybrane ? wybrane.length : tematy.length, ["temat", "tematy", "tematów"])}`;
  const d = /^\d{4}-(\d{2})-(\d{2})$/.exec(termin || "");
  return d ? `${nazwa} (do ${d[2]}.${d[1]})` : nazwa;
}

/** Stan nowego formularza: wartości domyślne jak w dotychczasowym panelu. */
const nowyStan = area => ({
  area, name: "", nameAuto: true, sets: /** @type {string[]} */ ([]), pool: null,
  wybor: "zestawy", tematy: /** @type {string[]|null} */ (null), dMin: 1, dMax: 10, need: 3, level: 3, learnFirst: true,
  learnOrder: DOMYSLNE_OPCJE.learnOrder, roundSize: DOMYSLNE_OPCJE.roundSize,
  testLen: DOMYSLNE_OPCJE.testLen, testOrder: DOMYSLNE_OPCJE.testOrder,
  answerLearn: DOMYSLNE_OPCJE.answerLearn, typeFrom: DOMYSLNE_OPCJE.typeFromLevel, answerTest: DOMYSLNE_OPCJE.answerTest,
  ignoreCase: true, ignorePunct: true, acceptNoPolish: true, allowTypo: false, sounds: DOMYSLNE_OPCJE.sounds,
  sayOn: false, sayTries: 5, due: "",
  targets: Object.fromEntries(WSKAZNIKI.map(t => [t.id, { on: t.on, v: t.def }]))
});

/* ---------- małe komponenty ---------- */

/** Ramka funkcji: nagłówek, kontrolki, zdanie „co to znaczy”, żółte „Jak to działa” (R-54). */
const Ramka = ({ tytul, naglowek, id, off, teraz, jak, children }) => html`
  <div class=${"feat" + (off ? " off" : "")} id=${id}>
    ${naglowek || (tytul && html`<h4>${tytul}</h4>`)}
    ${children}
    ${teraz != null && html`<p class="now">${teraz}</p>`}
    ${jak && html`<div class="how"><b>Jak to działa:</b> ${jak}</div>`}
  </div>`;

/** Suwak z bieżącą wartością obok. */
const Suwak = ({ id, value, min, max, step = 1, label, out, onInput, disabled }) => html`
  <div class="slider">
    <input id=${id} type="range" min=${min} max=${max} step=${step} value=${value} aria-label=${label} disabled=${disabled}
      onInput=${e => onInput(+e.currentTarget.value)} />
    <output for=${id} id=${id + "Out"}>${out}</output>
  </div>`;

/** Grupa przycisków wyboru. */
const Wybor = ({ name, value, opcje, onChange }) => html`
  <div class="radios">
    ${opcje.map(([v, etykieta]) => html`
      <label class="chk"><input type="radio" name=${name} value=${v} checked=${value === v} onChange=${() => onChange(v)} />${etykieta}</label>`)}
  </div>`;

const Pole = ({ id, checked, onChange, children }) => html`
  <label class="chk"><input type="checkbox" id=${id} checked=${checked} onChange=${e => onChange(e.currentTarget.checked)} />${children}</label>`;

/* ---------- lista zestawów (R-106): grupy, tematy, wyszukiwarka ---------- */

/** Tekst do wyszukiwania: małe litery, bez polskich znaków. @param {string} t */
export const doSzukania = t => (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l");
/** Ile zestawów w obszarze, przy którym lista startuje zwinięta. */
const ZWIN_OD = 30;

/**
 * Drzewo do listy: grupy z nazw tematów („Infrastruktura · Docker” → grupa „Infrastruktura”, temat „Docker”).
 * Temat bez kropki tworzy własną grupę bez nagłówka. Kolejność jak w materiale.
 * @param {{ id: string, name: string, sets: any[] }[]} topics
 */
export function grupujTematy(topics) {
  /** @type {{ id: string, nazwa: string|null, tematy: { id: string, nazwa: string, sets: any[] }[] }[]} */
  const grupy = [];
  for (const t of topics) {
    const i = t.name.indexOf(" · ");
    const g = i > 0 ? t.name.slice(0, i) : null, nazwa = i > 0 ? t.name.slice(i + 3) : t.name;
    let gr = g && grupy.find(x => x.nazwa === g);
    if (!gr) { gr = { id: g ? "g:" + g : "t:" + t.id, nazwa: g, tematy: [] }; grupy.push(gr); }
    gr.tematy.push({ id: t.id, nazwa, sets: t.sets });
  }
  return grupy;
}

/** Pole z trzema stanami: nic, część (indeterminate), całość. */
const Trojstan = ({ ile: zazn, z, onChange, etykieta }) => html`
  <input type="checkbox" class="tri" aria-label=${etykieta} checked=${z > 0 && zazn === z} indeterminate=${zazn > 0 && zazn < z}
    onChange=${e => onChange(e.currentTarget.checked)} onClick=${e => e.stopPropagation()} />`;

/**
 * @param {{ area: any, sets: string[], ustaw: (s: string[]) => void }} props
 */
function ListaZestawow({ area, sets, ustaw }) {
  const [szukaj, setSzukaj] = useState("");
  const wszystkie = area ? area.topics.flatMap(t => t.sets) : [];
  const [otwarte, setOtwarte] = useState(/** @type {Record<string, boolean>} */ ({}));
  const zwiniete = wszystkie.length > ZWIN_OD;
  useEffect(() => { setOtwarte({}); setSzukaj(""); }, [area && area.id]);
  if (!area) return null;
  const q = doSzukania(szukaj.trim());
  const pasuje = (grupa, temat, z) => !q || [grupa || "", temat, z.name, z.id].some(x => doSzukania(x).includes(q));
  const grupy = grupujTematy(area.topics)
    .map(g => ({ ...g, tematy: g.tematy.map(t => ({ ...t, widoczne: t.sets.filter(z => pasuje(g.nazwa, t.nazwa, z)) })).filter(t => t.widoczne.length) }))
    .filter(g => g.tematy.length);
  const jestOtwarte = id => q ? true : otwarte[id] != null ? otwarte[id] : !zwiniete;
  const przelaczOtw = id => setOtwarte(o => ({ ...o, [id]: !jestOtwarte(id) }));
  const zaznacz = (ids, on) => ustaw(on ? [...new Set([...sets, ...ids])] : sets.filter(x => !ids.includes(x)));
  const licz = lista => lista.filter(z => sets.includes(z.id)).length;
  const pyt = lista => lista.reduce((a, z) => a + z.items, 0);
  const strzalka = otw => html`<span class="strz" aria-hidden="true">${otw ? "▾" : "▸"}</span>`;

  const Temat = ({ g, t }) => {
    const id = "t:" + t.id, otw = jestOtwarte(id), lista = t.widoczne, n = licz(lista);
    return html`<div class="zt" data-temat=${t.id}>
      <div class="zh" role="button" tabindex="0" aria-expanded=${otw} onClick=${() => przelaczOtw(id)}
        onKeyDown=${e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), przelaczOtw(id))}>
        <${Trojstan} ile=${n} z=${lista.length} etykieta=${"Cały temat " + t.nazwa} onChange=${on => zaznacz(lista.map(z => z.id), on)} />
        ${strzalka(otw)}<b>${g.nazwa ? t.nazwa : t.nazwa}</b>
        <span class=${"licz" + (n ? " jest" : "")}>${n}/${lista.length}</span>
      </div>
      ${otw && html`<div class="zs">${lista.map(z => html`
        <label class="chk"><input type="checkbox" value=${z.id} checked=${sets.includes(z.id)}
          onChange=${e => zaznacz([z.id], e.currentTarget.checked)} /><span>${z.name} <span class="soft nw">(${ile(z.items, SLOWA.pytanie)})</span></span></label>`)}</div>`}
    </div>`;
  };

  return html`<div id="gSetsBox">
    ${wszystkie.length > 8 && html`<input id="gSzukaj" type="search" placeholder="Szukaj zestawu, np. jvm, senior, tls" value=${szukaj}
      aria-label="Szukaj zestawu" onInput=${e => setSzukaj(e.currentTarget.value)} />`}
    ${q && !grupy.length && html`<p class="soft" id="gSzukajBrak">Nic nie pasuje do „${szukaj}”.</p>`}
    <div id="gSets">${grupy.map(g => {
      if (!g.nazwa) return g.tematy.map(t => Temat({ g, t }));
      const lista = g.tematy.flatMap(t => t.widoczne), n = licz(lista), otw = jestOtwarte(g.id);
      return html`<div class="zg" data-grupa=${g.nazwa}>
        <div class="zh zgh" role="button" tabindex="0" aria-expanded=${otw} onClick=${() => przelaczOtw(g.id)}
          onKeyDown=${e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), przelaczOtw(g.id))}>
          <${Trojstan} ile=${n} z=${lista.length} etykieta=${"Cała grupa " + g.nazwa} onChange=${on => zaznacz(lista.map(z => z.id), on)} />
          ${strzalka(otw)}<b>${g.nazwa}</b>
          <span class=${"licz" + (n ? " jest" : "")}>${n}/${lista.length} · ${ile(pyt(lista), SLOWA.pytanie)}</span>
        </div>
        ${otw && html`<div class="zgt">${g.tematy.map(t => Temat({ g, t }))}</div>`}
      </div>`;
    })}</div>
  </div>`;
}

/** Przyklejony pasek: ile zaznaczono, lista do odznaczenia i przycisk zapisu (R-106). */
function PasekZaznaczenia({ area, sets, ustaw, onZapisz, n, zapisano }) {
  const [rozwin, setRozwin] = useState(false);
  // R-106: gdy widać główny przycisk „Ustaw cel” pod formularzem, pasek znika — bez dwóch przycisków obok siebie
  const [dolWidac, setDolWidac] = useState(false);
  useEffect(() => {
    const dol = document.getElementById("gSaveRow");
    if (!dol || typeof IntersectionObserver === "undefined") return;
    const o = new IntersectionObserver(w => setDolWidac(w[0].isIntersecting));
    o.observe(dol);
    return () => o.disconnect();
  }, []);
  if (!sets.length || !area || dolWidac) return null;
  const wybrane = area.topics.flatMap(t => t.sets.map(z => ({ ...z, temat: t.name }))).filter(z => sets.includes(z.id));
  return html`<div id="gBar" class="zbar">
    ${rozwin && html`<ul id="gBarList">${wybrane.map(z => html`<li><span>${z.name} <span class="soft">· ${z.temat}</span></span>
      <button type="button" class="x" aria-label=${"Usuń " + z.name} onClick=${() => ustaw(sets.filter(x => x !== z.id))}>✕</button></li>`)}</ul>`}
    <div class="zbr">
      <button type="button" id="gBarInfo" class="info" aria-expanded=${rozwin} onClick=${() => setRozwin(!rozwin)}>
        ${rozwin ? "▾" : "▴"} Zaznaczono: ${ile(sets.length, ZESTAW)}, ${ile(n, SLOWA.pytanie)}</button>
      ${zapisano ? html`<span id="gBarOk" class="msg ok">✓ Cel ustawiony</span>`
        : html`<button type="button" id="gBarSave" class="go" onClick=${onZapisz}>Ustaw cel</button>`}
    </div>
  </div>`;
}

/* ---------- formularz ---------- */

/**
 * @param {{ tree: any[], studentId: () => string, api: (m: string, p: string, b?: unknown) => Promise<any>, poZapisie: () => void }} props
 */
function FormularzCelu({ tree, studentId, api, poZapisie }) {
  const [s, setS] = useState(() => nowyStan(tree[0] ? tree[0].id : ""));
  const [msg, setMsg] = useState(/** @type {{ t: string, ok: boolean } | null} */ (null));
  const zmien = patch => setS(x => Object.assign({}, x, patch));
  // po zmianie zaznaczenia komunikat „Cel ustawiony” jest już nieaktualny
  useEffect(() => { setMsg(m => (m && m.ok ? null : m)); }, [s.sets]);

  const area = tree.find(a => a.id === s.area) || tree[0];
  if (area && area.id !== s.area) setTimeout(() => zmien({ area: area.id }), 0);
  const zestawy = area ? area.topics.flatMap(t => t.sets) : [];
  // R-70: pytania wg trudności — podgląd z serwera (ile pasuje, w których tematach, przykłady)
  // R-107: obszar bez tematów z pytaniami (np. po zmianie obszaru) wraca do zaznaczania zestawów — inaczej nie byłoby wyjścia z trybu
  const tematy = tematyZPytaniami(area), wgTrudnosci = s.wybor === "trudnosc" && tematy.length > 0;
  const [podglad, setPodglad] = useState(/** @type {any} */ (null));
  useEffect(() => {
    if (!wgTrudnosci || !area) return;
    let aktualny = true;
    const q = `/api/trudnosc?area=${encodeURIComponent(area.id)}&min=${s.dMin}&max=${s.dMax}` + (s.tematy ? "&topics=" + s.tematy.map(encodeURIComponent).join(",") : "");
    api("GET", q).then(p => aktualny && setPodglad(p), () => aktualny && setPodglad(null));
    return () => { aktualny = false; };
  }, [wgTrudnosci, area && area.id, s.dMin, s.dMax, (s.tematy || []).join(",")]);
  const n = wgTrudnosci ? (podglad && !(s.tematy && !s.tematy.length) ? podglad.count : 0)
    : zestawy.filter(z => s.sets.includes(z.id)).reduce((a, z) => a + z.items, 0);
  const poolV = s.pool == null ? n : Math.min(s.pool, n), all = s.pool == null || s.pool >= n;
  const cnt = n ? (all ? n : poolV) : 0;
  const tMax = Math.max(1, cnt || 1), tl = Math.min(s.testLen, tMax), tAll = cnt && tl >= tMax;
  const angielski = s.area === "angielski";
  const lvl = s.level, need = s.need, rnd = s.roundSize, tf = s.typeFrom;
  // R-68: dopóki rodzic nie wpisze własnej, nazwa układa się z zaznaczonych zestawów i terminu
  const auto = wgTrudnosci ? nazwaWgTrudnosci(area, tematy, s.tematy, s.dMin, s.dMax, s.due) : nazwaZZaznaczenia(area ? area.topics : [], s.sets, s.due);
  const nazwa = s.nameAuto ? auto : s.name;

  async function zapisz() {
    const targets = Object.fromEntries(WSKAZNIKI.map(t => [t.id, s.targets[t.id].on ? s.targets[t.id].v : null]));
    const body = { studentId: +studentId(), areaId: s.area, name: nazwa.trim() || auto, setIds: wgTrudnosci ? [] : s.sets,
      ...(wgTrudnosci ? { topicIds: s.tematy || [], minDifficulty: s.dMin, maxDifficulty: s.dMax } : {}),
      poolSize: all ? null : poolV, need, masteredLevel: lvl, learnFirst: s.learnFirst,
      options: { learnOrder: s.learnOrder, roundSize: rnd, testOrder: s.testOrder, testLen: tAll ? NIESKONCZENIE : tl,
        answerLearn: s.answerLearn, typeFromLevel: tf, answerTest: s.answerTest,
        ignoreCase: s.ignoreCase, ignorePunct: s.ignorePunct, acceptNoPolish: s.acceptNoPolish, allowTypo: s.allowTypo,
        sounds: s.sounds },
      sayTries: s.sayOn && angielski ? s.sayTries : 0, targets, dueDate: s.due || null };
    if (wgTrudnosci && !n) return setMsg({ t: "Żadne pytanie nie pasuje — zmień trudność albo tematy", ok: false });
    if (!body.name) return setMsg({ t: "Wpisz nazwę celu", ok: false });
    if (!wgTrudnosci && !body.setIds.length) return setMsg({ t: "Zaznacz co najmniej jeden zestaw", ok: false });
    try { await api("POST", "/api/goals", body); setMsg({ t: "Cel ustawiony", ok: true }); zmien({ name: "", nameAuto: true }); poZapisie(); }
    catch (e) { setMsg({ t: e.message, ok: false }); }
  }

  const c = { n: cnt, need, lvl };
  const przyklady = [
    s.ignoreCase ? "„i am” = „I am” ✔" : "„i am” ≠ „I am” ✘",
    s.ignorePunct ? "„I am” = „I am.” ✔" : "„I am” ≠ „I am.” ✘",
    s.acceptNoPolish ? "„zolw” = „żółw” ✔" : "„zolw” ≠ „żółw” ✘",
    s.allowTypo ? "„hapy” = „happy” ✔" : "„hapy” ≠ „happy” ✘"];

  return html`
    <div class="grid">
      <div><label for="gArea">Obszar</label>
        <select id="gArea" value=${s.area} onChange=${e => zmien({ area: e.currentTarget.value, sets: [], pool: null, tematy: null })}>
          ${tree.map(a => html`<option value=${a.id}>${a.name}</option>`)}
        </select></div>
      <div><label for="gName">Nazwa celu</label>
        <input id="gName" placeholder="ułoży się z zaznaczonych zestawów" value=${nazwa}
          onInput=${e => { const v = e.currentTarget.value; zmien({ name: v, nameAuto: false }); }} />
        <p class="soft" id="gNameHint" style="margin:4px 0 0;font-size:14px">${s.nameAuto
          ? (nazwa ? "Ułożona z zaznaczenia — możesz ją zmienić." : "Zaznacz zestawy — nazwa ułoży się sama.")
          : html`${nazwa.trim() ? "Twoja nazwa." : "Puste pole = nazwa z zaznaczenia."} <a href="#" onClick=${e => { e.preventDefault(); zmien({ name: "", nameAuto: true }); }}>Ułóż z zaznaczenia</a>`}</p></div>
    </div>
    <label>Zakres materiału</label>
    ${tematy.length > 0 && html`<${Wybor} name="gWybor" value=${s.wybor} onChange=${v => zmien({ wybor: v, pool: null })} opcje=${[
      ["zestawy", "Zaznaczam zestawy"], ["trudnosc", "Pytania wg trudności (1–100) z wybranych tematów"]]} />`}
    ${wgTrudnosci ? html`<${Ramka} id="gDiff" tytul="🎚️ Trudność pytań"
      teraz=${!podglad ? "Liczę…" : !n ? "Żadne pytanie nie pasuje — zmień trudność albo tematy."
        : `Pasuje ${ile(n, SLOWA.pytanie)} o trudności ${s.dMin}–${s.dMax} (${zakresSlownie(s.dMin, s.dMax)}), od najłatwiejszych.`
          + (podglad.unrated ? ` Bez oceny: ${podglad.unrated} (liczone jako 50).` : "")}
      jak="każde pytanie ma trudność od 1 (bardzo łatwe) do 100 (bardzo trudne). Na start to ocena Claude, potem koryguje ją to, jak uczniowie odpowiadają: pytanie, w którym często są błędy, robi się trudniejsze. Lista pytań celu jest ustalana przy zapisie i potem się nie zmienia. 1–10 bardzo łatwe, 11–25 łatwe, 26–45 średnie, 46–65 trudniejsze, 66–85 trudne, 86–100 bardzo trudne.">
      <h5>Od</h5>
      <${Suwak} id="gDiffMin" min="1" max="100" value=${s.dMin} label="Trudność od" out=${s.dMin + " · " + slowoTrudnosci(s.dMin)}
        onInput=${v => zmien({ dMin: v, dMax: Math.max(v, s.dMax), pool: null })} />
      <h5>Do</h5>
      <${Suwak} id="gDiffMax" min="1" max="100" value=${s.dMax} label="Trudność do" out=${s.dMax + " · " + slowoTrudnosci(s.dMax)}
        onInput=${v => zmien({ dMax: v, dMin: Math.min(v, s.dMin), pool: null })} />
      <h5>Tematy</h5>
      <div id="gTopics">${tematy.map(t => {
        const ile1 = podglad && podglad.topics ? (podglad.topics.find(x => x.id === t.id) || { count: 0 }).count : null;
        const zazn = !s.tematy || s.tematy.includes(t.id);
        const przelacz = on => {
          const teraz = s.tematy || tematy.map(x => x.id);
          const nowe = on ? [...teraz, t.id] : teraz.filter(x => x !== t.id);
          zmien({ tematy: nowe.length === tematy.length ? null : nowe, pool: null });
        };
        return html`<label class="chk"><input type="checkbox" value=${t.id} checked=${zazn} onChange=${e => przelacz(e.currentTarget.checked)} />${t.name}
          ${ile1 != null && zazn && html`<span class="soft"> (${ile(ile1, SLOWA.pytanie)})</span>`}</label>`;
      })}</div>
      ${podglad && podglad.examples && podglad.examples.length > 0 && !(s.tematy && !s.tematy.length) && html`<h5>Przykłady</h5>
        <ul id="gDiffEx" class="soft" style="margin:4px 0">${podglad.examples.map(x => html`<li>${bezZnacznikow(x.question)} <b>· ${x.difficulty}</b></li>`)}</ul>`}
    <//>` : html`<${ListaZestawow} area=${area} sets=${s.sets} ustaw=${v => zmien({ sets: v, pool: null })} />`}

    <h3 class="sect">Jak uczeń ćwiczy</h3>
    <${Ramka} tytul="📚 Ile pytań ćwiczy"
      teraz=${!n ? "Najpierw zaznacz zestawy w zakresie materiału." : all ? `Uczeń ćwiczy wszystkie ${ile(n, SLOWA.pytanie)}.`
        : `Uczeń ćwiczy ${ile(poolV, ["losowe pytanie", "losowe pytania", "losowych pytań"])} z ${n}.`}
      jak="suwak do samego końca = wszystkie pytania z zaznaczonych zestawów. Mniej = losowe pytania, ale zawsze te same w tym celu. Przykład: zestaw ma 20 pytań, suwak na 10 → uczeń ćwiczy stałe 10 z nich.">
      <${Suwak} id="gPool" min="1" max=${Math.max(1, n)} value=${Math.max(1, poolV)} label="Ile pytań" disabled=${!n}
        out=${!n ? "—" : all ? `wszystkie (${n})` : poolV} onInput=${v => zmien({ pool: v >= n ? null : v })} />
    <//>
    <${Ramka} tytul="✅ Kiedy pytanie jest „poznane”"
      teraz=${`Pytanie jest poznane po ${need} ${need === 1 ? "dobrej odpowiedzi" : "dobrych odpowiedziach"} pod rząd: ${"✔ ".repeat(need).trim()}`}
      jak=${html`w trybie nauki uczeń odpowiada na pytanie, aż trafi tyle razy <b>pod rząd</b>. Błąd zeruje serię. Przykład dla 3: ✔ ✔ ✘ → liczy od zera; ✔ ✔ ✔ → pytanie poznane.`}>
      <${Suwak} id="gNeed" min="1" max="10" value=${need} label="Ile dobrych odpowiedzi pod rząd" out=${need + "×"} onInput=${v => zmien({ need: v })} />
    <//>
    <${Ramka} tytul="🔀 Kolejność pytań w nauce"
      teraz=${(s.learnOrder === "kolejno" ? "Pytania po kolei jak w materiale, w rundzie na zmianę: 1, 2, 3… i od nowa."
        : s.learnOrder === "losowo" ? "Nowe pytania losowo, w rundzie też losowo." : "Nowe pytania po kolei jak w materiale, w rundzie losowo.")
        + ` W rundzie ${ile(rnd, SLOWA.pytanie)}${cnt ? `, ${ile(Math.ceil(cnt / rnd), SLOWA.runda)} na cały materiał` : ""}.`}
      jak="nauka idzie rundami. Do rundy trafiają najpierw pytania jeszcze nie poznane, a gdy wszystkie są poznane — najsłabsze. W rundzie uczeń ćwiczy te pytania na zmianę, aż każde zaliczy. Pytanie z błędem wraca po kilku innych. Przykład: 24 pytania, runda 8 → trzy rundy nowego materiału.">
      <${Wybor} name="gOrder" value=${s.learnOrder} onChange=${v => zmien({ learnOrder: v })} opcje=${[
        ["kolejno", "Po kolei — jak w materiale, w rundzie na zmianę"], ["mieszane", "Nowe po kolei, w rundzie losowo"], ["losowo", "Losowo"]]} />
      <h5>Ile pytań w jednej rundzie</h5>
      <${Suwak} id="gRound" min="2" max="30" value=${rnd} label="Ile pytań w jednej rundzie" out=${ile(rnd, SLOWA.pytanie)} onInput=${v => zmien({ roundSize: v })} />
    <//>
    <${Ramka} tytul="⭐ Kiedy pytanie jest „opanowane”"
      teraz=${`Pytanie jest opanowane, gdy ma ${lvl} ${gw(lvl)} lub więcej. Z zera to co najmniej ${lvl} ${lvl === 1 ? "dobra odpowiedź" : lvl < 5 ? "dobre odpowiedzi" : "dobrych odpowiedzi"} bez błędu.`}
      jak=${html`każde pytanie zbiera gwiazdki, od 0 do 5. Dobra odpowiedź <b>+1</b> ★, błąd <b>−2</b> ★. Przykład dla 4 gwiazdek: ✔ ✔ ✔ ✔ → ★★★★☆ opanowane; potem jeden błąd → ★★☆☆☆, trzeba odrobić. Im wyżej, tym trwalej uczeń musi umieć.`}>
      <${Suwak} id="gLevel" min="1" max="5" value=${lvl} label="Ile gwiazdek oznacza opanowane" out=${stars(lvl)} onInput=${v => zmien({ level: v })} />
    <//>
    <${Ramka} tytul="📝 Test"
      teraz=${`Test ma ${tAll ? "wszystkie " + ile(tMax, SLOWA.pytanie) : ile(tl, SLOWA.pytanie)}, ${s.testOrder === "kolejno" ? "po kolei jak w materiale" : "losowo"}.`}
      jak="nauka pokazuje każde nowe pytanie razem z odpowiedzią i ćwiczy je do skutku. Test pyta bez podpowiedzi i daje wynik w procentach. Zaznaczone = przycisk „Zrób test” jest zablokowany 🔒, dopóki wszystkie pytania nie są poznane. Suwak do końca = test ze wszystkich pytań. Przy „losowo” każdy test losuje inne pytania z celu, przy „po kolei” zawsze bierze pierwsze.">
      <${Pole} id="gLearnFirst" checked=${s.learnFirst} onChange=${v => zmien({ learnFirst: v })}>Najpierw cały materiał w nauce, potem test<//>
      <p class="now">${s.learnFirst ? `Test odblokuje się, gdy uczeń pozna w nauce wszystkie ${cnt ? ile(cnt, SLOWA.pytanie) : "pytania"}.` : "Test jest dostępny od razu, bez nauki."}</p>
      <h5>Ile pytań w teście</h5>
      <${Suwak} id="gTestLen" min="1" max=${tMax} value=${tl} label="Ile pytań w teście" out=${tAll ? `wszystkie (${tMax})` : tl}
        onInput=${v => zmien({ testLen: v >= tMax ? NIESKONCZENIE : v })} />
      <h5>Kolejność w teście</h5>
      <${Wybor} name="gTestOrder" value=${s.testOrder} onChange=${v => zmien({ testOrder: v })} opcje=${[
        ["losowo", "Losowo — za każdym razem inne pytania i kolejność"], ["kolejno", "Po kolei — jak w materiale"]]} />
    <//>
    <${Ramka} tytul="⌨️ Jak uczeń odpowiada"
      teraz=${"Nauka: " + (s.answerLearn === "wybor" ? "zawsze wybór z listy" : s.answerLearn === "wpisywanie" ? "zawsze wpisywanie"
        : `wybór z listy, a gdy pytanie ma ${tf} ${gw(tf)} lub więcej — wpisywanie`) + ". Test: "
        + (s.answerTest === "wybor" ? "zawsze wybór z listy." : s.answerTest === "wpisywanie" ? "zawsze wpisywanie." : "losowo wybór albo wpisywanie.")}
      jak="wybór z listy jest łatwiejszy — uczeń rozpoznaje dobrą odpowiedź spośród 4. Wpisywanie jest trudniejsze — trzeba ją pamiętać i napisać. Pytania ze słuchaniem, z obrazkami jako odpowiedziami i takie bez błędnych odpowiedzi w materiale zawsze mają jeden sposób (wybór albo wpisywanie).">
      <h5>W nauce</h5>
      <${Wybor} name="gAnsLearn" value=${s.answerLearn} onChange=${v => zmien({ answerLearn: v })} opcje=${[
        ["mieszane", "Najpierw wybiera z listy, potem wpisuje"], ["wybor", "Zawsze wybiera z listy"], ["wpisywanie", "Zawsze wpisuje"]]} />
      ${s.answerLearn === "mieszane" && html`<div id="gTypeFromBox"><h5>Wpisywanie od</h5>
        <${Suwak} id="gTypeFrom" min="1" max="5" value=${tf} label="Wpisywanie od ilu gwiazdek" out=${stars(tf)} onInput=${v => zmien({ typeFrom: v })} /></div>`}
      <h5>W teście</h5>
      <${Wybor} name="gAnsTest" value=${s.answerTest} onChange=${v => zmien({ answerTest: v })} opcje=${[
        ["mieszane", "Na zmianę, losowo: wybór albo wpisywanie"], ["wybor", "Zawsze wybiera z listy"], ["wpisywanie", "Zawsze wpisuje"]]} />
    <//>
    <${Ramka} tytul="🔤 Jak sprawdzać wpisaną odpowiedź" id="gMatchBox" off=${s.answerLearn === "wybor" && s.answerTest === "wybor"}
      jak="zaznaczone = taka różnica nie jest błędem. Gdy odpowiedź jest dobra, ale z literówką albo bez polskich liter, uczeń widzi poprawną pisownię. Gdy rodzic wymaga np. wielkich liter, a uczeń napisze małymi, dostaje błąd i podpowiedź „Zwróć uwagę na wielkie i małe litery”. Zawsze bez znaczenia: dodatkowe odstępy, rodzaj apostrofu, zapis liczb (2 500 = 2500) i godzin (3:15 = 3.15).">
      <${Pole} id="mCase" checked=${s.ignoreCase} onChange=${v => zmien({ ignoreCase: v })}>Wielkie i małe litery bez znaczenia<//>
      <${Pole} id="mPunct" checked=${s.ignorePunct} onChange=${v => zmien({ ignorePunct: v })}>Kropka, znak zapytania itp. na końcu bez znaczenia<//>
      <${Pole} id="mPolish" checked=${s.acceptNoPolish} onChange=${v => zmien({ acceptNoPolish: v })}>Bez polskich liter też dobrze<//>
      <${Pole} id="mTypo" checked=${s.allowTypo} onChange=${v => zmien({ allowTypo: v })}>Jedna literówka dozwolona (w słowach od 4 liter)<//>
      <div class="now">${przyklady.map((p, i) => html`${i ? html`<br />` : ""}${p}`)}</div>
    <//>
    <${Ramka} tytul="🔔 Dźwięki" id="gSoundBox" off=${!s.sounds}
      teraz=${s.sounds ? "Krótki dźwięk po każdej odpowiedzi: wesoły przy dobrej, niski przy złej." : "Bez dźwięków przy odpowiedziach."}
      jak="dźwięk od razu mówi, czy odpowiedź była dobra, zanim uczeń przeczyta komunikat. Działa w nauce i w teście.">
      <${Pole} id="gSounds" checked=${s.sounds} onChange=${v => zmien({ sounds: v })}>Efekty dźwiękowe przy dobrej i złej odpowiedzi<//>
    <//>
    ${angielski && html`<${Ramka} tytul="🎤 Wymowa" id="gSayBox" off=${!s.sayOn}
      teraz=${s.sayOn ? `Uczeń ma najwyżej ${ile(s.sayTries, SLOWA.probe)} na powiedzenie zdania, potem idzie dalej.` : "Wymowa nie jest wymagana."}
      jak="uczeń mówi zdanie do mikrofonu, a przeglądarka sprawdza, czy je rozpoznała. Rozpoznawanie czasem się myli, więc po ustawionej liczbie prób uczeń i tak może iść dalej. Mikrofon działa tylko pod adresem https.">
      <${Pole} id="gSayOn" checked=${s.sayOn} onChange=${v => zmien({ sayOn: v })}>Uczeń musi powiedzieć zdanie na głos<//>
      ${s.sayOn && html`<div id="gSayMax"><${Suwak} id="gSay" min="1" max="10" value=${s.sayTries} label="Najwięcej prób wymowy"
        out=${ile(s.sayTries, SLOWA.proba)} onInput=${v => zmien({ sayTries: v })} /></div>`}
    <//>`}
    <${Ramka} tytul="📅 Termin (opcjonalnie)" jak="np. data sprawdzianu. Uczeń widzi ją przy celu; nic się nie blokuje po terminie.">
      <input id="gDue" type="date" style="max-width:220px" aria-label="Termin" value=${s.due} onInput=${e => zmien({ due: e.currentTarget.value })} />
    <//>

    <h3 class="sect">Kiedy cel jest osiągnięty</h3>
    <p class="soft" style="margin:0 0 6px">Zaznacz warunki, które mają być spełnione. Cel jest osiągnięty, gdy spełnione są <b>wszystkie</b> zaznaczone.</p>
    <div id="gTargets">
      ${WSKAZNIKI.map(t => {
        const w = s.targets[t.id], ustaw = patch => zmien({ targets: Object.assign({}, s.targets, { [t.id]: Object.assign({}, w, patch) }) });
        return html`<${Ramka} id=${"t_" + t.id + "_row"} off=${!w.on} jak=${t.jak}
          teraz=${w.on ? t.teraz(w.v, c) : "Nie sprawdzane — zaznacz, żeby włączyć."}
          naglowek=${html`<label class="chk" style="margin:0"><input type="checkbox" id=${"t_" + t.id + "_on"} checked=${w.on}
            onChange=${e => ustaw({ on: e.currentTarget.checked })} /><span style="font-size:17px;font-weight:700">${t.tytul}</span></label>`}>
          <${Suwak} id=${"t_" + t.id} min=${t.min} max=${t.max} step=${t.step} value=${w.v} label=${t.tytul} disabled=${!w.on}
            out=${(t.id === "maxErrorPct7d" ? "≤ " : "≥ ") + w.v + t.unit} onInput=${v => ustaw({ v })} />
        <//>`;
      })}
    </div>
    <div class="row" id="gSaveRow"><button class="go" id="gSave" onClick=${zapisz}>Ustaw cel</button>
      <span id="gMsg" aria-live="polite" class=${"msg" + (msg ? (msg.ok ? " ok" : " err") : "")}>${msg ? msg.t : ""}</span></div>
    ${!wgTrudnosci && html`<${PasekZaznaczenia} area=${area} sets=${s.sets} n=${n} zapisano=${!!(msg && msg.ok)}
      ustaw=${v => zmien({ sets: v, pool: null })} onZapisz=${zapisz} />`}`;
}

/**
 * Wstawia formularz w element; wołać ponownie po zmianie materiału (tree) — stan formularza zostaje.
 * @param {HTMLElement} el
 * @param {{ tree: any[], studentId: () => string, api: (m: string, p: string, b?: unknown) => Promise<any>, poZapisie: () => void }} props
 */
export function pokazFormularzCelu(el, props) {
  render(html`<${FormularzCelu} ...${props} />`, el);
}
