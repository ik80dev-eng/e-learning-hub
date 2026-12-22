/**
 * Panel rodzica, zakładka „Cele”: nowa ścieżka nauki (R-111). Rodzic wybiera obszar i tematy; każdy zestaw tematu
 * (w kolejności z materiału, od podstaw) staje się etapem. Porcja dnia: N nowych pytań + powtórki ponad porcją.
 * Formularz liczy prognozę: ile dni przy danym tempie, a z terminem — ile nowych pytań dziennie trzeba.
 */
import { esc, ile, SLOWA } from "/apps/wspolne/ui.js";

const DZIEN = 864e5;

/**
 * @param {HTMLElement} el
 * @param {{ tree: any[], studentId: () => string, api: Function, poZapisie: () => void }} o
 */
export function pokazSciezke(el, o) {
  const obszary = o.tree.filter(a => a.topics.some(t => t.sets.some(s => s.items > 0)));
  const poprz = el.querySelector("#pAr") ? el.querySelector("#pAr").value : "";
  el.innerHTML = `
    <p class="soft" style="margin-top:0">Ścieżka prowadzi przez materiał po kolei: każdy zestaw to etap. Codziennie porcja nowych pytań z bieżącego etapu,
      a ponad nią powtórki tego, co już było. Etap przerobiony (próg opanowania) → kolejny sam się odblokowuje. Ścieżka działa obok zwykłego celu.</p>
    <div class="grid">
      <div><label for="pAr">Obszar</label><select id="pAr">${obszary.map(a => `<option value="${esc(a.id)}">${esc(a.name)}</option>`).join("")}</select></div>
      <div><label for="pName">Nazwa ścieżki</label><input id="pName" maxlength="120" placeholder="np. Architektura od podstaw"></div>
    </div>
    <label>Tematy (etapy idą w tej kolejności)</label>
    <div id="pTopics" class="ptopics"></div>
    <div class="grid">
      <div><label for="pNew">Nowe pytania dziennie</label><input id="pNew" type="number" min="1" max="50" value="10"></div>
      <div><label for="pRev">Powtórki dziennie (ponad porcją), najwyżej</label><input id="pRev" type="number" min="0" max="200" value="20"></div>
      <div><label for="pAdv">Etap przerobiony, gdy opanowane (%)</label><input id="pAdv" type="number" min="50" max="100" value="80"></div>
      <div><label for="pDue">Termin (opcjonalnie)</label><input id="pDue" type="date"></div>
    </div>
    <p id="pProg" class="now" aria-live="polite"></p>
    <div class="row"><button class="go" id="pSave">Utwórz ścieżkę</button><span class="msg" id="pMsg" aria-live="polite"></span></div>`;
  const $ = id => /** @type {HTMLInputElement} */ (el.querySelector("#" + id));
  if (poprz && obszary.some(a => a.id === poprz)) $("pAr").value = poprz;
  let nazwaRecznie = false;
  const area = () => obszary.find(a => a.id === $("pAr").value);
  const wybrane = () => [...el.querySelectorAll("#pTopics input:checked")].map(c => area().topics.find(t => t.id === c.value)).filter(Boolean);
  const etapy = () => wybrane().flatMap(t => t.sets.filter(s => s.items > 0).map(s => ({ name: s.name, setIds: [s.id], items: s.items })));
  function tematy() {
    $("pTopics").innerHTML = area().topics.filter(t => t.sets.some(s => s.items > 0)).map(t => {
      const n = t.sets.filter(s => s.items > 0), p = n.reduce((a, s) => a + s.items, 0);
      return `<label class="chk"><input type="checkbox" value="${esc(t.id)}"> ${esc(t.name)}&nbsp;<span class="soft">— ${ile(n.length, ["etap", "etapy", "etapów"])}, ${ile(p, SLOWA.pytanie)}</span></label>`;
    }).join("");
    prognoza();
  }
  function prognoza() {
    const e = etapy(), razem = e.reduce((a, s) => a + s.items, 0), n = Math.max(1, +$("pNew").value || 1);
    if (!nazwaRecznie) $("pName").value = wybrane().map(t => t.name.replace(/^.*·\s*/, "")).join(" + ");
    if (!e.length) { $("pProg").textContent = "Zaznacz co najmniej jeden temat."; return; }
    let t = `${ile(e.length, ["etap", "etapy", "etapów"])}, ${ile(razem, SLOWA.pytanie)} · przy ${n} nowych dziennie: ok. ${Math.ceil(razem / n)} dni nauki`;
    if ($("pDue").value) {
      const dni = Math.ceil((new Date($("pDue").value + "T23:59:59") - Date.now()) / DZIEN);
      t += dni > 0 ? ` · do terminu ${dni} dni → potrzeba ok. ${Math.ceil(razem / dni)} nowych dziennie` : " · termin już minął";
    }
    $("pProg").textContent = t;
  }
  $("pAr").onchange = tematy;
  $("pTopics").onchange = prognoza;
  $("pName").oninput = () => { nazwaRecznie = !!$("pName").value.trim(); };
  for (const id of ["pNew", "pDue"]) $(id).oninput = prognoza;
  $("pSave").onclick = async () => {
    const e = etapy();
    const m = $("pMsg");
    if (!e.length) { m.textContent = "Zaznacz co najmniej jeden temat."; m.className = "msg err"; return; }
    try {
      const adv = +$("pAdv").value;
      await o.api("POST", "/api/goals", {
        studentId: +o.studentId(), areaId: $("pAr").value, name: $("pName").value.trim(), dueDate: $("pDue").value || null,
        targets: { masteredPct: adv },
        path: { stages: e.map(s => ({ name: s.name, setIds: s.setIds })), newPerDay: +$("pNew").value, maxReviews: +$("pRev").value, advancePct: adv },
      });
      m.textContent = "Ścieżka utworzona ✓"; m.className = "msg ok";
      el.querySelectorAll("#pTopics input:checked").forEach(c => { c.checked = false; });
      nazwaRecznie = false; $("pName").value = ""; prognoza();
      o.poZapisie();
    } catch (x) { m.textContent = x.message; m.className = "msg err"; }
  };
  tematy();
}

/** Jedna linijka o ścieżce — do karty celu i Przeglądu. */
export function opisSciezki(p) {
  if (!p) return "";
  if (p.finished) return `🏁 Ścieżka przerobiona: wszystkie ${p.stages} etapy opanowane`;
  return `🧭 Etap ${p.stage} z ${p.stages}: ${esc(p.stageName || "")} · opanowane ${p.stageMasteredPct}% (próg ${p.advancePct}%)`
    + ` · dziś: nowe ${p.newToday}/${p.newPerDay}, powtórki ${p.reviews}`
    + (p.daysLeft != null ? ` · do końca ok. ${ile(p.daysLeft, ["dzień", "dni", "dni"])}` : "");
}
