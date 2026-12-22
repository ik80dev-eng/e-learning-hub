/**
 * Panel rodzica, zakładka „Przegląd” (R-109): jak idzie wybranemu uczniowi — na jednym ekranie,
 * bez szukania po Celach i Statystykach. Dane z tych samych usług co tamte zakładki: /api/stats, /api/goals,
 * /api/zgloszenia/licznik. Każdy wiersz „Do zrobienia” prowadzi do miejsca, w którym rodzic to załatwi.
 */
import { esc } from "/apps/wspolne/ui.js";
import { opisSciezki } from "/admin/sciezka.js";

const DZIEN = 864e5;
const ago = iso => {
  if (!iso) return "jeszcze nie było";
  const d = Math.floor((Date.now() - new Date(iso)) / DZIEN);
  return d <= 0 ? "dziś" : d === 1 ? "wczoraj" : d + " dni temu";
};
const dniOd = iso => iso == null ? null : Math.floor((Date.now() - new Date(iso)) / DZIEN);
const plDzien = iso => new Date(iso + "T12:00:00").toLocaleDateString("pl-PL", { weekday: "short", day: "numeric", month: "numeric" });
const odm = (n, a, b, c) => n === 1 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c;
const proc = (dobre, wszystkie) => wszystkie ? Math.round(100 * dobre / wszystkie) + "%" : "—";

/**
 * @param {HTMLElement} el kontener zakładki
 * @param {{ api: Function, studentId: () => string, studentName: () => string, nazwaObszaru: (id: string) => string,
 *           pytanie: (q: string) => string, idz: (zakladka: string, o?: object) => void }} o
 */
export async function pokazPrzeglad(el, o) {
  const uczen = o.studentId();
  el.dataset.uczen = uczen;
  if (!el.firstChild) el.innerHTML = `<section class="card"><p class="soft">Wczytuję…</p></section>`;
  let stats, cele, nowe = 0;
  try {
    [stats, cele, nowe] = await Promise.all([
      o.api("GET", "/api/stats?student=" + encodeURIComponent(uczen)),
      o.api("GET", "/api/goals?student=" + encodeURIComponent(uczen)),
      o.api("GET", "/api/zgloszenia/licznik").then(r => r.nowe || 0).catch(() => 0),
    ]);
  } catch (e) {
    el.innerHTML = `<section class="card"><p class="err">${esc(e.message)}</p></section>`;
    return;
  }
  if (el.dataset.uczen !== uczen) return;   // w międzyczasie wybrano innego ucznia
  const s = stats.summary, dni = stats.activity || [], dzis = dni[dni.length - 1] || { correct: 0, wrong: 0 };
  const tydz = dni.slice(-7), dniTydz = tydz.filter(d => d.correct + d.wrong).length;
  const biezace = cele.filter(v => v.goal.status === "aktywny");
  const imie = o.studentName();

  /* ---------- kafelki ---------- */
  const nDzis = dzis.correct + dzis.wrong;
  const kafle = [
    ["Dziś", nDzis ? `${nDzis} <small>${odm(nDzis, "odpowiedź", "odpowiedzi", "odpowiedzi")}</small>` : `0 <small>bez nauki</small>`,
      nDzis ? `skuteczność ${proc(dzis.correct, nDzis)}` : ""],
    ["Ostatnie 7 dni", `${dniTydz} <small>z 7 dni</small>`, `${s.answers7} odp. · skuteczność ${s.accuracy7 == null ? "—" : s.accuracy7 + "%"}`],
    ["Ostatnia nauka", esc(ago(s.lastAt)), ""],
    ["Opanowane", `${s.masteredPct}% <small>pytań</small>`, `${s.mastered} z ${s.items}`],
  ];

  /* ---------- 14 dni: słupki z podpisem, bez najeżdżania myszą (działa też na telefonie) ---------- */
  const ost = dni.slice(-14), max = Math.max(4, ...ost.map(d => d.correct + d.wrong));
  const slupki = ost.map((d, i) => {
    const n = d.correct + d.wrong, opis = `${plDzien(d.date)}: ${n ? `${d.correct} dobrze, ${d.wrong} źle` : "bez nauki"}`;
    return `<div class="pzd" title="${esc(opis)}" aria-label="${esc(opis)}" role="img">
      <div class="pzs"><i class="b" style="height:${100 * d.wrong / max}%"></i><i class="g" style="height:${100 * d.correct / max}%"></i></div>
      <span>${i === ost.length - 1 ? "dziś" : new Date(d.date + "T12:00:00").getDate()}</span></div>`;
  }).join("");

  /* ---------- do zrobienia ---------- */
  const zadania = [];
  if (nowe) zadania.push(["📝", `${nowe} ${odm(nowe, "nowe zgłoszenie", "nowe zgłoszenia", "nowych zgłoszeń")} pytań od uczniów`, "Przejrzyj", "material"]);
  if (!biezace.length) zadania.push(["🎯", `${esc(imie)} nie ma bieżącego celu — na starcie zobaczy prośbę o materiał`, "Ustaw cel", "goals"]);
  for (const v of biezace.filter(v => v.achieved))
    zadania.push(["🎉", `Cel „${esc(v.goal.name)}” osiągnięty — czas na następny`, "Do celu", "goals", v.goal.id]);
  for (const v of biezace) {
    const d = v.goal.dueDate ? Math.ceil((new Date(v.goal.dueDate + "T23:59:59") - Date.now()) / DZIEN) : null;
    if (!v.achieved && d != null && d <= 3)
      zadania.push(["⏳", `„${esc(v.goal.name)}”: ${d < 0 ? "termin minął" : d === 0 ? "termin dziś" : `termin za ${d} ${odm(d, "dzień", "dni", "dni")}`}, postęp ${v.progressPct}%`, "Do celu", "goals", v.goal.id]);
  }
  const przerwa = dniOd(s.lastAt);
  if (biezace.length && (przerwa == null || przerwa >= 3))
    zadania.push(["😴", przerwa == null ? "Jeszcze ani jednej odpowiedzi" : `Przerwa w nauce: ${przerwa} dni`, "", ""]);
  const pow = (s.setsByStatus || {})["do-powtorki"] || 0, ods = (s.setsByStatus || {}).odswiezyc || 0;
  if (pow) zadania.push(["🔁", `${pow} ${odm(pow, "zestaw", "zestawy", "zestawów")} do powtórki`, "Pokaż", "stats", "do-powtorki"]);
  if (ods) zadania.push(["⏰", `${ods} ${odm(ods, "zestaw", "zestawy", "zestawów")} warto odświeżyć`, "Pokaż", "stats", "odswiezyc"]);

  /* ---------- bieżące cele ---------- */
  const karty = biezace.map(v => {
    const g = v.goal;
    return `<div class="pzc">
      <div class="row" style="margin:0;justify-content:space-between"><b>${esc(g.name)}</b><span class="soft">${esc(o.nazwaObszaru(g.areaId))}</span></div>
      ${v.path ? `<div class="sciezka-op">${opisSciezki(v.path)}</div>` : ""}
      <div class="bar"><i style="width:${v.progressPct}%"></i></div>
      <div class="soft"><b style="color:var(--ink)">${v.progressPct}%</b> drogi do celu · poznane ${v.learned || 0} z ${v.poolSize}
        · test ${g.learnFirst === false || v.testUnlocked ? "🔓" : "🔒"}${g.dueDate ? ` · termin ${esc(g.dueDate)}` : ""}${v.achieved ? ' · <b class="ok">osiągnięty 🎉</b>' : ""}</div>
      <button class="lnk" data-idz="goals" data-arg="${g.id}">Szczegóły celu →</button></div>`;
  }).join("");

  /* ---------- najczęstsze błędy ---------- */
  const slabe = (stats.weak || []).slice(0, 5);

  el.innerHTML = `
    <section class="card" id="pzKarta">
      <h2>Jak idzie: <span style="color:var(--blu)">${esc(imie)}</span></h2>
      <div class="tiles" id="pzKafle">${kafle.map(([k, v, p]) => `<div class="tile"><div class="k">${k}</div><div class="v">${v}</div>${p ? `<div class="soft p">${p}</div>` : ""}</div>`).join("")}</div>
      <div class="pzdni" aria-label="Odpowiedzi w ostatnich 14 dniach">${slupki}</div>
      <div class="legend"><span><i style="background:var(--s-good)"></i>dobrze</span><span><i style="background:var(--s-bad)"></i>źle</span><button class="lnk" data-idz="stats" data-arg="">Wszystkie statystyki →</button></div>
    </section>
    <section class="card">
      <h2>Do zrobienia</h2>
      <ul class="pzz" id="pzZadania">${zadania.length ? zadania.map(([i, t, b, z, a]) =>
        `<li><span class="i">${i}</span><span class="t">${t}</span>${b ? `<button data-idz="${z}" data-arg="${a == null ? "" : esc(String(a))}">${b}</button>` : ""}</li>`).join("")
        : `<li><span class="i">👍</span><span class="t">Wszystko gra — nic nie czeka na Ciebie.</span></li>`}</ul>
    </section>
    <section class="card">
      <h2>Bieżące cele</h2>
      <div id="pzCele">${karty || `<p class="soft">Brak bieżących celów.</p>`}</div>
    </section>
    <section class="card">
      <h2>Najczęstsze błędy</h2>
      <div id="pzBledy">${!slabe.length ? `<p class="soft">Nie ma pytań z błędami do powtórki 👍</p>` :
        `<ul class="pzb">${slabe.map(x => `<li><span>${o.pytanie(x.question)}</span><span class="soft">→</span> <b>${o.pytanie(x.answer)}</b>
          <span class="soft">· ${esc(x.setName)} · błędy ${x.bad}</span></li>`).join("")}</ul>
        <button class="lnk" data-idz="stats" data-arg="">Wszystkie pytania do powtórki →</button>`}</div>
    </section>`;
  el.onclick = e => {
    const b = e.target.closest("[data-idz]");
    if (b) o.idz(b.dataset.idz, b.dataset.arg || "");
  };
}
