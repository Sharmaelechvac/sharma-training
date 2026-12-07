/* Sharma Training — one app: Rough-in course · Code lookup · How-tos · Quizzes.
   Consolidates the Rough-In Guide, the training curriculum, the Education
   how-to lessons and the NEC Field Book. All lesson content is loaded from
   the original data files, copied verbatim (docs/data/). Presentation only
   is new: sharma-kit v1.3 shell, SK.stack screens, navy/gold, 18px type.
   Ask the NEC runs on-device against the Field Book's own page data —
   no server, no key. */
import { LANG, t, tf } from "./i18n.js";
async function imp(esPath, enPath) { if (LANG === "es") { try { return await import(esPath); } catch (e) {} } return import(enPath); }
const { TOPICS, ANSWERS, GLOSSARY, BANNER, REVIEWED, LIC } = await imp("./data/guide/guide.es.js", "./data/guide/guide.js");
const { ROUGHIN_PAGES, ROUGHIN_GROUPS, ROUGHIN_ANSWERS } = await imp("./data/guide/roughin.es.js", "./data/guide/roughin.js");
const { MODULES, PASS_PCT } = await imp("./data/guide/curriculum.es.js", "./data/guide/curriculum.js");
const { diagram } = await imp("./data/guide/diagrams.es.js", "./data/guide/diagrams.js");

const $esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const LOGO = `<a class="sk-header__logo" href="#/course"><img src="https://sharma-kit.sharma-crew.workers.dev/assets/logo-white-header.png" alt="Sharma Electric &amp; HVAC" width="103" height="20"></a>`;
const backBtn = (href, label) => `<a class="sk-header__btn sk-header__back" data-back href="${href}"><svg class="sk-icon"><use href="#i-chevron-left"/></svg>${label}</a>`;

/* ---------------- NEC data (lazy, mirrors the NEC app's file layout) ---------------- */
const NEC_BASE = "data/nec/";
const CHAP_DEFS = [
  { book: "book/c1", lookup: "book/c1-lookup", quiz: "book/c1-quiz", checklists: "book/c1-checklists" },
  { book: "book/c2", lookup: "book/c2-lookup", quiz: "book/c2-quiz", checklists: "book/c2-checklists" },
  { book: "book/c3", lookup: "book/c3-lookup", quiz: "book/c3-quiz", checklists: "book/c3-checklists" },
  { book: "book/c4", lookup: "book/c4-lookup", quiz: "book/c4-quiz", checklists: "book/c4-checklists" },
  { book: "book/c5", lookup: "book/c5-lookup", quiz: "book/c5-quiz", checklists: "book/c5-checklists" },
  { book: "book/c6", lookup: "book/c6-lookup", quiz: "book/c6-quiz", checklists: "book/c6-checklists" },
  { book: "book/c7", lookup: "book/c7-lookup", quiz: "book/c7-quiz", checklists: "book/c7-checklists" },
  { book: "book/c8", lookup: "book/c8-lookup", quiz: "book/c8-quiz", checklists: "book/c8-checklists" },
  { book: "book/c9", lookup: "book/c9-lookup", quiz: "book/c9-quiz", checklists: "book/c9-checklists" },
];
const NEC = { index: null, books: {}, top: null, v1: null, _p: {} };
async function loadJSON(name) {
  if (LANG === "es") { try { const r = await fetch(NEC_BASE + name + ".es.json?v=3"); if (r.ok) return await r.json(); } catch (e) {} }
  try { const r = await fetch(NEC_BASE + name + ".json?v=3"); if (r.ok) return await r.json(); } catch (e) {}
  return null;
}
function lightEntry(ix) {
  return { book: { chapter: ix.chapter, chapter_title: ix.chapter_title, nec_edition: ix.nec_edition || "", jurisdiction: ix.jurisdiction || "", sections: (ix.sections || []).map(s => ({ id: s.id, title: s.title, section: s.section || "", chapter: s.chapter || ix.chapter, c23: !!s.c23 })) }, lookup: [], quiz: [], checklists: [], _light: true, _quizCount: ix.quizCount || 0, _ckCount: ix.ckCount || 0 };
}
async function ensureIndex() {
  if (!NEC.index) { const ix = await loadJSON("book-index"); NEC.index = (ix || []).map(lightEntry).sort((a, b) => a.book.chapter - b.book.chapter); }
  return NEC.index;
}
function ensureChapter(n) {
  if (NEC._p[n]) return NEC._p[n];
  const d = CHAP_DEFS[n - 1]; if (!d) return Promise.resolve(null);
  NEC._p[n] = Promise.all([loadJSON(d.book), loadJSON(d.lookup), loadJSON(d.quiz), loadJSON(d.checklists)]).then(([bk, bl, bq, bc]) => {
    if (bk && bk.sections) NEC.books[n] = { book: bk, lookup: bl || [], quiz: bq || [], checklists: bc || [] };
    return NEC.books[n] || null;
  });
  return NEC._p[n];
}
async function ensureTop() {
  if (!NEC.top) {
    const [l, c, q, s, t] = await Promise.all([loadJSON("lookup"), loadJSON("checklists"), loadJSON("quiz"), loadJSON("sharma-rules"), loadJSON("calc-tables")]);
    NEC.top = { lookup: l, checklists: c, quiz: q, rules: s, tables: t };
  }
  return NEC.top;
}
async function ensureV1() {
  if (!NEC.v1) {
    const [l, q, c, s] = await Promise.all([loadJSON("v1/lookup"), loadJSON("v1/quiz"), loadJSON("v1/checklists"), loadJSON("v1/sharma-rules")]);
    NEC.v1 = { lookup: l || [], quiz: q || [], checklists: c || [], rules: s || [] };
  }
  return NEC.v1;
}
function bookSectionLight(id) {
  for (const e of NEC.index || []) { const s = e.book.sections.find(x => x.id === id); if (s) return { ch: e.book.chapter, s }; }
  return null;
}
async function bookSectionFull(id) {
  const hit = bookSectionLight(id); if (!hit) return null;
  const e = await ensureChapter(hit.ch); if (!e) return null;
  const s = e.book.sections.find(x => x.id === id);
  return s ? { ch: hit.ch, s } : null;
}
const learned = new Set(JSON.parse(localStorage.getItem("nec-learned") || "[]"));
const favs = new Set(JSON.parse(localStorage.getItem("nec-favs") || "[]"));
/* Permit-date edition switch (Mike Holt round 2, D4): one app-wide setting.
   Florida permits applied for on or after Dec 31, 2026 are on NEC 2023
   (FBC 9th Edition); before that, NEC 2020. The setting flips the page
   order, the calculators and the quizzes to the governing edition. */
function necEdition() {
  try { const s = JSON.parse(localStorage.getItem("nec-edition") || "null"); if (s && (s.ed === "2020" || s.ed === "2023")) return s; } catch (e) {}
  return { ed: new Date() >= new Date(2026, 11, 31) ? "2023" : "2020", date: "" };
}
function setEdition(ed, date) { try { localStorage.setItem("nec-edition", JSON.stringify({ ed, date: date || "" })); } catch (e) {} }
const ED = () => necEdition().ed;
const editionFromDate = (d) => (d && d >= "2026-12-31") ? "2023" : "2020";
function saveLearned() { localStorage.setItem("nec-learned", JSON.stringify([...learned])); }
function saveFavs() { localStorage.setItem("nec-favs", JSON.stringify([...favs])); }

/* ---------------- shared block renderer (guide + rough-in pages) ---------------- */
function sectionHtml(sec) {
  if (sec.type === "link") {
    const note = sec.note ? `<p class="tr-note">${$esc(sec.note)}</p>` : "";
    return `<a class="tr-btn tr-btn--ghost" href="${$esc(sec.href)}" target="_blank" rel="noopener">${$esc(sec.label)}</a>${note}`;
  }
  if (sec.type === "lead") return `<p class="tr-lead">${$esc(sec.text)}</p>`;
  if (sec.type === "diagram") return diagram(sec.id);
  if (sec.type === "note") return `<div class="tr-notebox">${$esc(sec.text)}</div>`;
  if (sec.type === "do") return `<div class="tr-do"><b>${t("Do")}</b><ul>${sec.items.map(i => `<li>${$esc(i)}</li>`).join("")}</ul></div>`;
  if (sec.type === "never") return `<div class="tr-never"><b>${t("Never")}</b><ul>${sec.items.map(i => `<li>${$esc(i)}</li>`).join("")}</ul></div>`;
  if (sec.type === "table") {
    const head = `<thead><tr>${sec.headers.map(h => `<th>${$esc(h)}</th>`).join("")}</tr></thead>`;
    const rows = `<tbody>${sec.rows.map(r => `<tr>${r.map((c, ci) => `<td data-th="${$esc(sec.headers[ci] || "")}">${$esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>`;
    return `${sec.caption ? `<div class="tr-tablecap">${$esc(sec.caption)}</div>` : ""}<div class="tr-tablewrap"><table class="tr-grid">${head}${rows}</table></div>`;
  }
  return "";
}
const blocksHtml = (page) => (page.sections || []).map(sectionHtml).join("");
const trimAt = (s, n) => { const t = String(s || ""); return t.length <= n ? t : t.slice(0, n).replace(/\s+\S*$/, "") + "…"; };
const askCard = `<a class="tr-ask" href="#/ask"><b>${t("Ask the NEC")}</b><span>${t("Type a question or a section number — it searches the Field Book's 728 pages, the look-ups and the guides, right on this device.")}</span><div class="go">${t("Ask a question")}</div></a>`;
/* SHARMA360 watermark (Sanjay 2026-11-25: every app carries the logo, small,
   on its first page). The kit stackview is position:fixed, so a shell footer
   can never show — the mark closes the landing views themselves: Course
   (the app's first page) and Code (the NEC Field Book landing). */
const wmFooter = `<div class="tr-foot"><span class="tr-foot__chip"><span class="tr-foot__by">Powered by</span><img src="assets/sharma360-logo-reversed.png?v=2" alt="SHARMA360" style="height:18px;width:auto"></span></div>`;

/* ---------------- Course (Rough-In Guide + training curriculum) ---------------- */
function courseRootHtml() {
  const scores = JSON.parse(localStorage.getItem("training-module-scores") || "{}");
  const mods = MODULES.map(m => {
    const sc = scores[m.id];
    return `<a class="tr-card" href="#/course/module/${m.id}"><span class="tr-card__t">${tf("Module {n} — {title}", { n: m.number, title: $esc(m.title) })}${sc ? `<span class="tr-pill ${sc.pct >= PASS_PCT ? "tr-pill--ok" : "tr-pill--warn"}">${sc.pct}%</span>` : ""}</span><span class="tr-card__s">${$esc(m.recap)}</span><span class="tr-card__m">${tf("{q} questions · {p}% to pass", { q: m.quiz.length, p: PASS_PCT })}</span></a>`;
  }).join("");
  const groups = ROUGHIN_GROUPS.map(g => {
    const cards = g.ids.map(id => ROUGHIN_PAGES.find(p => p.id === id)).filter(Boolean).map(p =>
      `<a class="tr-card" href="#/course/page/${p.id}"><span class="tr-card__t">${$esc(p.title)}</span><span class="tr-card__s">${$esc(p.blurb)}</span></a>`).join("");
    return `<div class="tr-sec">${$esc(g.title)}</div>${cards}`;
  }).join("");
  const pp = JSON.parse(localStorage.getItem("training-path-progress") || "{}");
  const pdone = Object.keys(pp).length;
  const pathCard = `<div class="tr-sec">${t("New here?")}</div><a class="tr-card" href="#/path"><span class="tr-card__t">${t("New Hire Path")}</span><span class="tr-card__s">${pdone ? tf("{d} of 60 days done", { d: pdone }) : t("12 weeks · 60 days · about an hour a day")}</span><span class="tr-card__m">${t("Lesson, two Field Book topics, and a doubled quiz every day")}</span></a>`;
  return `<div class="tr-wrap"><div class="sk-pagehead"><div><h1 class="sk-title">${t("Rough-In Course")}</h1><p class="sk-note">${t("For helpers and apprentices — Sharma residential new construction")}</p></div></div>
  ${askCard}
  ${pathCard}
  <p class="tr-reviewed">${$esc(REVIEWED)}</p>
  <div class="tr-sec">${t("Training modules")}</div>${mods}
  <div class="tr-sec">${t("Residential rough-in, step by step")}</div>${groups}
  <p class="tr-note">${$esc(LIC)}</p>${wmFooter}</div>`;
}
function coursePageHtml(id) {
  const p = ROUGHIN_PAGES.find(x => x.id === id);
  if (!p) return `<div class="tr-wrap"><h1 class="tr-h1">${t("Page not found")}</h1><p class="tr-note">${t("That rough-in page is not in the guide.")}</p></div>`;
  return `<div class="tr-wrap"><h1 class="tr-h1">${$esc(p.title)}</h1><p class="tr-reviewed">${$esc(REVIEWED)}</p><div class="tr-body">${blocksHtml(p)}</div></div>`;
}
function courseModuleHtml(id) {
  const m = MODULES.find(x => x.id === id);
  if (!m) return `<div class="tr-wrap"><h1 class="tr-h1">${t("Module not found")}</h1></div>`;
  const topic = TOPICS.find(t => t.id === m.topicId);
  return `<div class="tr-wrap"><div class="tr-kicker">${t("Module")} ${m.number}</div><h1 class="tr-h1">${$esc(m.title)}</h1>
  <div class="tr-banner">${$esc(BANNER)}</div>
  <p class="tr-lead">${$esc(m.recap)}</p>
  ${topic ? `<a class="tr-card" href="#/howtos/topic/${topic.id}"><span class="tr-card__t">${t("Read: ") + $esc(topic.title)}</span><span class="tr-card__s">${$esc(topic.blurb)}</span></a>` : ""}
  <a class="tr-btn" href="#/quiz/mod:${m.id}">${tf("Start the quiz — {q} questions", { q: m.quiz.length })}</a>
  <p class="tr-note">${tf("{p}% to pass. Scores save on this phone only.", { p: PASS_PCT })}</p></div>`;
}

/* ---------------- Code (NEC Field Book) ---------------- */
const skel = `<div class="tr-wrap"><div class="sk-skel" style="margin:14px 0"></div><div class="sk-skel" style="margin:14px 0"></div><div class="sk-skel" style="margin:14px 0"></div></div>`;
function keyNums(t) { const m = [...String(t.summary || "").matchAll(/(\d+(?:\.\d+)?\s?(?:ft|in|%|VA|A\b|AWG))/g)].map(x => x[1].replace(/\s+/g, " ").trim()); return [...new Set(m)].slice(0, 4); }
function steps(t) { return String(t.summary || "").split(/(?<=\.)\s+/).filter(x => x.trim()).slice(0, 4); }

async function codeRootFill(page) {
  await ensureIndex();
  const chCards = NEC.index.map(e => {
    const secs = e.book.sections;
    const done = secs.filter(s => learned.has(s.id)).length;
    return `<a class="tr-card" href="#/code/ch/${e.book.chapter}"><span class="tr-card__t">${tf("Chapter {n} — {title}", { n: e.book.chapter, title: $esc(e.book.chapter_title) })}</span><span class="tr-card__s">${tf("{n} pages", { n: secs.length })}${done ? tf(" · {d} learned", { d: done }) : ""}</span></a>`;
  }).join("");
  const edNow = necEdition();
  page.html(`<div class="tr-wrap"><div class="sk-pagehead"><div><h1 class="sk-title">${t("Code Lookup")}</h1><p class="sk-note">${edNow.ed === "2023" ? t("NEC 2023 · Florida Building Code, 9th Edition — the Sharma Field Book, 728 pages") : t("NEC 2020 · Florida Building Code, 8th Edition — the Sharma Field Book, 728 pages")}</p></div></div>
  ${askCard}
  <div class="tr-card"><span class="tr-card__t">${t("Code edition for this job")}</span><span class="tr-card__s">${edNow.ed === "2023" ? t("NEC 2023 governs — pages show the 2023 change first, calculators and quizzes follow 2023.") : t("NEC 2020 governs — the book reads in 2020 order.")}</span>
  <div class="tr-field"><label>${t("Permit application date")}</label><input id="ed-date" type="date" value="${edNow.date || ""}"></div>
  <button class="tr-chip ${edNow.ed === "2020" ? "on" : ""}" id="ed-2020" type="button">NEC 2020</button>
  <button class="tr-chip ${edNow.ed === "2023" ? "on" : ""}" id="ed-2023" type="button">NEC 2023</button>
  <span class="tr-card__s">${t("Permits applied for on or after Dec 31, 2026 are on NEC 2023 (FBC 9th Edition).")}</span></div>
  <div class="tr-sec">${t("Field Book — chapter by chapter")}</div>${chCards}
  <div class="tr-sec">${t("Fast answers")}</div>
  <a class="tr-card" href="#/code/lookup"><span class="tr-card__t">${t("Look Up")}</span><span class="tr-card__s">${t("The most-used topics and questions, answered plain")}</span></a>
  <a class="tr-card" href="#/code/2023"><span class="tr-card__t">${t("2023 changes")}</span><span class="tr-card__s">${t("Every Field Book page where the NEC 2023 rule differs from 2020")}</span></a>
  <a class="tr-card" href="#/code/rules"><span class="tr-card__t">${t("Sharma Rules")}</span><span class="tr-card__s">${t("Stricter than code — how we do it")}</span></a>
  <a class="tr-card" href="#/code/tools"><span class="tr-card__t">${t("Tools — calculators")}</span><span class="tr-card__s">${t("Box fill, conduit fill, voltage drop, ampacity, load calc")}</span></a>
  <a class="tr-card" href="#/code/job/depth"><span class="tr-card__t">${t("Burial depth finder")}</span><span class="tr-card__s">${t("Burial depth, by location and method — Table 300.5")}</span></a>
  <a class="tr-card" href="#/code/job/fails"><span class="tr-card__t">${t("Failed an inspection?")}</span><span class="tr-card__s">${t("Search the recorded fails by the inspector's words — rule, fix and a copy-ready reinspection note")}</span></a>
  <a class="tr-card" href="#/code/job/planner"><span class="tr-card__t">${t("Room planner — GFCI, AFCI, receptacles")}</span><span class="tr-card__s">${t("Room by room: what protection, what receptacles, what circuits — by edition, with the Sharma rules")}</span></a>
  <a class="tr-card" href="#/code/glossary"><span class="tr-card__t">${t("Glossary — English / Español")}</span><span class="tr-card__s">${t("Trade words in both languages — la pastilla, el apagador, el contacto, next to the book words")}</span></a>
  <a class="tr-card" href="#/code/checklists"><span class="tr-card__t">${t("Checklists")}</span><span class="tr-card__s">${t("Room and inspection checklists")}</span></a>
  ${favs.size ? `<a class="tr-card" href="#/code/saved"><span class="tr-card__t">${t("Saved")}</span><span class="tr-card__s">${tf(favs.size === 1 ? "{n} saved page" : "{n} saved pages", { n: favs.size })}</span></a>` : ""}
  ${wmFooter}</div>`);
  const edDate = page.el.querySelector("#ed-date");
  if (edDate) edDate.onchange = () => { setEdition(editionFromDate(edDate.value), edDate.value); codeRootFill(page); };
  const b20 = page.el.querySelector("#ed-2020"), b23 = page.el.querySelector("#ed-2023");
  if (b20) b20.onclick = () => { setEdition("2020", ""); codeRootFill(page); };
  if (b23) b23.onclick = () => { setEdition("2023", ""); codeRootFill(page); };
}
function chHtml(n) {
  const e = (NEC.index || []).find(x => x.book.chapter === n);
  if (!e) return skel;
  const full = NEC.books[n];
  const qaCount = full ? (full.lookup || []).length : 0;
  const top = `<div class="tr-sec">${t("Chapter topics")}</div>
  ${qaCount ? `<a class="tr-card" href="#/code/chlookup/${n}"><span class="tr-card__t">${t("Chapter Q&A")}</span><span class="tr-card__s">${tf("{n} questions", { n: qaCount })}</span></a>` : ""}
  <a class="tr-card" href="#/quiz/ch${n}"><span class="tr-card__t">${tf("Chapter {n} quiz", { n })}</span><span class="tr-card__s">${tf("{n} questions", { n: e._quizCount || 0 })}</span></a>
  <a class="tr-card" href="#/code/checklists"><span class="tr-card__t">${t("Checklists")}</span><span class="tr-card__s">${tf("{n} checks", { n: e._ckCount || 0 })}</span></a>
  <div class="tr-card"><span class="tr-card__t">${t("Offline")}</span><span class="tr-card__s" id="offstate"></span><button class="tr-chip" id="offbtn" type="button">${t("Save this chapter for offline")}</button></div>
  <div class="tr-sec">${t("Field Book pages")}</div><button class="tr-chip" id="c23btn" type="button">${t("2023 changes only")}</button>`;
  // Group the pages under their article, the way the book's own TOC does.
  const groups = []; const byKey = new Map();
  const artTitle = {};
  for (const s of e.book.sections) { if (/^C\d+-ART-\d+$/.test(s.id)) artTitle[s.id.split("-").pop()] = s.title; }
  for (const s of e.book.sections) {
    let key, label;
    const m = s.id.match(/^C\d+-(?:ART-)?(\d{3})/);
    if (m) { key = "a" + m[1]; label = artTitle[m[1]] || tf("Article {n}", { n: +m[1] }); }
    else if (/-ANNEX/.test(s.id)) { key = "annex"; label = t("Annexes"); }
    else if (/-FILL-/.test(s.id)) { key = "fill"; label = t("Worked examples"); }
    else if (n === 9 || /-Table/.test(s.id)) { key = "tables"; label = t("Tables"); }
    else { key = "more"; label = t("More pages"); }
    if (!byKey.has(key)) { const g = { label, rows: [] }; byKey.set(key, g); groups.push(g); }
    byKey.get(key).rows.push(s);
  }
  const ed23 = ED() === "2023";
  const body = groups.map(g => {
    const rows = ed23 ? [...g.rows].sort((x, y) => (y.c23 ? 1 : 0) - (x.c23 ? 1 : 0)) : g.rows;
    return `<div class="tr-sec">${$esc(g.label)}</div>` + rows.map(s => `<a class="tr-card" data-pagecard="1"${s.c23 ? ' data-c23="1"' : ""} href="#/code/page/${s.id}"><span class="tr-card__t">${$esc(s.title)}</span><span class="tr-card__s">NEC ${$esc(s.section || "")}${s.c23 ? " · " + t("2023 change") : ""}${learned.has(s.id) ? " · " + t("Learned") : ""}</span></a>`).join("");
  }).join("");
  return `<div class="tr-wrap"><h1 class="tr-h1">${tf("Chapter {n} — {title}", { n, title: $esc(e.book.chapter_title) })}</h1><p class="tr-note">${tf("{n} pages · {j}", { n: e.book.sections.length, j: $esc(e.book.jurisdiction || "") })}</p>${top}${body}</div>`;
}
function offlineState() { try { return JSON.parse(localStorage.getItem("nec-offline") || "{}"); } catch (e) { return {}; } }
async function chapterOfflineUrls(n) {
  const base = "data/nec/book/";
  const files = ["c" + n + ".json", "c" + n + ".es.json", "c" + n + "-lookup.json", "c" + n + "-lookup.es.json", "c" + n + "-quiz.json", "c" + n + "-quiz.es.json", "c" + n + "-checklists.json", "c" + n + "-checklists.es.json"];
  const urls = files.map(f => base + f);
  const figs = new Set();
  for (const f of ["c" + n + ".json", "c" + n + ".es.json"]) {
    try {
      const r = await fetch(base + f); if (!r.ok) continue;
      const d = await r.json();
      for (const s of d.sections || []) for (const fig of s.figures || []) { const src = typeof fig === "string" ? fig : fig.src; if (src) figs.add("data/nec/" + src); }
    } catch (e) {}
  }
  return urls.concat([...figs]);
}
function wireOffline(page, n) {
  const btn = page.el.querySelector("#offbtn"), st = page.el.querySelector("#offstate");
  if (!btn || !st) return;
  const render = () => {
    const rec = offlineState()[n];
    if (rec) { st.textContent = tf("Offline ready ✓ — saved {d} ({n} files, pages, Q&A, quiz, checklists and figures, English and Spanish)", { d: new Date(rec.at).toLocaleDateString(), n: rec.files }); btn.textContent = t("Save again"); }
    else { st.textContent = t("The chapter text is already saved. Save the figures, Q&A, quiz and checklists too, so the whole chapter works with no signal."); btn.textContent = t("Save this chapter for offline"); }
  };
  // If the saved copy was evicted from the cache, drop the badge and offer the save again.
  const rec = offlineState()[n];
  if (rec && window.caches) {
    caches.open("nec-data-v1").then(c => c.match(new URL("data/nec/book/c" + n + "-quiz.json", location.href).href, { ignoreSearch: true })).then(hit => { if (!hit) { const s = offlineState(); delete s[n]; localStorage.setItem("nec-offline", JSON.stringify(s)); render(); } }).catch(() => {});
  }
  render();
  btn.onclick = async () => {
    btn.disabled = true;
    const urls = await chapterOfflineUrls(n);
    let done = 0, failed = 0;
    const queue = urls.slice();
    const worker = async () => { while (queue.length) { const u = queue.shift(); try { const r = await fetch(u); if (!r.ok) failed++; } catch (e) { failed++; } done++; if (done % 10 === 0 || done === urls.length) st.textContent = tf("Saving… {d} of {n}", { d: done, n: urls.length }); } };
    await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
    btn.disabled = false;
    if (failed && done - failed < urls.length * 0.9) { st.textContent = tf("Save stopped — {f} files did not load. Check the signal and try again.", { f: failed }); return; }
    const s = offlineState(); s[n] = { at: Date.now(), files: urls.length }; localStorage.setItem("nec-offline", JSON.stringify(s));
    render();
  };
}
function wireC23Toggle(page) {
  const btn = page.el.querySelector("#c23btn");
  if (!btn) return;
  let on = false;
  btn.onclick = () => {
    on = !on;
    btn.classList.toggle("on", on);
    const cards = [...page.el.querySelectorAll("[data-pagecard]")];
    cards.forEach(c => { c.style.display = on && !c.dataset.c23 ? "none" : ""; });
    page.el.querySelectorAll(".tr-sec").forEach(h => {
      let n = h.nextElementSibling, any = false, has = false;
      while (n && !n.classList.contains("tr-sec")) {
        if (n.dataset && n.dataset.pagecard) { has = true; if (n.style.display !== "none") any = true; }
        n = n.nextElementSibling;
      }
      if (has) h.style.display = on && !any ? "none" : "";
    });
  };
}
async function changesFill(page) {
  await ensureIndex();
  let total = 0;
  const body = (NEC.index || []).map(e => {
    const rows = e.book.sections.filter(s => s.c23);
    if (!rows.length) return "";
    total += rows.length;
    return `<div class="tr-sec">${tf("Chapter {n} — {title}", { n: e.book.chapter, title: $esc(e.book.chapter_title) })}</div>` + rows.map(s => `<a class="tr-card" href="#/code/page/${s.id}"><span class="tr-card__t">${$esc(s.title)}</span><span class="tr-card__s">NEC ${$esc(s.section || "")}</span></a>`).join("");
  }).join("");
  page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("2023 changes")}</h1><p class="tr-note">${tf("{n} Field Book pages where the NEC 2023 rule differs from the 2020 rule. FBC 9th Edition adopts NEC 2023 for permits applied for on or after Dec 31, 2026.", { n: total })}</p>${body}</div>`);
}
async function chapterLookupFill(page, n) {
  const e = await ensureChapter(n);
  const ix = (NEC.index || []).find(x => x.book.chapter === n);
  if (!e || !(e.lookup || []).length) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Topic not found")}</h1></div>`); return; }
  const cards = e.lookup.map(x => `<a class="tr-card" href="#/code/lookup/${x.id}"><span class="tr-card__t">${$esc(x.question || "")}</span><span class="tr-card__s">${tf("Chapter {n} · NEC {r}", { n, r: $esc(x.nec_ref || "") })}</span></a>`).join("");
  page.html(`<div class="tr-wrap"><h1 class="tr-h1">${tf("Chapter {n} — {title}", { n, title: $esc(ix ? ix.book.chapter_title : (e.book.chapter_title || "")) })}</h1><p class="tr-note">${tf("{n} questions", { n: e.lookup.length })}</p>${cards}</div>`);
}
function paras(text, lead) {
  const blocks = String(text || "").split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
  let first = true;
  return blocks.map(b => {
    const lines = b.split(/\n/).map(x => x.trim()).filter(Boolean);
    let out = "", run = [];
    const flushP = () => { if (run.length) { out += `<p${lead && first ? ` class="tr-lead"` : ""}>${run.map(l => $esc(l)).join("<br>")}</p>`; run = []; first = false; } };
    let i = 0;
    while (i < lines.length) {
      if (lines[i].startsWith("• ")) {
        flushP();
        const items = [];
        while (i < lines.length && lines[i].startsWith("• ")) { items.push(lines[i].slice(2)); i++; }
        out += `<ul class="tr-vals">${items.map(x => `<li>${$esc(x)}</li>`).join("")}</ul>`;
      } else { run.push(lines[i]); i++; }
    }
    flushP();
    return out;
  }).join("");
}
/* ---------------- Rich Field Book pages (Mike 2026-11-26: "Graphics are everything") ----------------
   Optional page fields, all rendered as escaped text or sandboxed <img>:
   figures[{src,alt,caption,w,h}] (src must be fig/cN/<name> under data/nec/; .svg figures get an
   .es.svg Spanish twin, raster photos/diagrams (.jpg/.png/.webp) use the same file in both languages), tables[{caption,headers,rows,note}],
   why_it_exists, inspection_fails[], exam_trap, page_quiz[{question,choices,answer_index,explain_plain,nec_ref}],
   edition_note, code_refs[], uncertain[]. Pages without them render exactly as before.
   Phase B (2026-11-30): the same figures[] field + figHtml component also render on
   chapter Look Up answers (lookupFill), chapter quiz questions (normQ/startQuiz) and
   checklists (checklistFill — group figures under the title, item figures under each check). */
const FIG_OK = /^fig\/c[1-9]\/[A-Za-z0-9._()\-]+\.(?:svg|jpe?g|png|webp)$/;
function figHtml(f) {
  if (!f || !FIG_OK.test(String(f.src || ""))) return "";
  const u = NEC_BASE + f.src + "?v=1";
  const wh = (+f.w > 0 && +f.h > 0) ? ` width="${+f.w}" height="${+f.h}"` : "";
  if (LANG === "es" && /\.svg$/.test(String(f.src))) {
    const uEs = NEC_BASE + String(f.src).replace(/\.svg$/, ".es.svg") + "?v=1";
    return `<figure class="tr-fig"><a href="${$esc(uEs)}" target="_blank" rel="noopener"><img src="${$esc(uEs)}" onerror="this.onerror=null;this.src='${$esc(u)}'" alt="${$esc(f.alt || "")}"${wh} loading="lazy" decoding="async"></a>${f.caption ? `<figcaption>${$esc(f.caption)}<span class="tr-fig__zoom">${t("Tap to enlarge")}</span></figcaption>` : ""}</figure>`;
  }
  return `<figure class="tr-fig"><a href="${$esc(u)}" target="_blank" rel="noopener"><img src="${$esc(u)}" alt="${$esc(f.alt || "")}"${wh} loading="lazy" decoding="async"></a>${f.caption ? `<figcaption>${$esc(f.caption)}<span class="tr-fig__zoom">${t("Tap to enlarge")}</span></figcaption>` : ""}</figure>`;
}
/* Phone-width table stacking (Sanjay, 2026-11-26): at <=480px, a book table
   wider than its container renders as stacked cards (header label: value per
   line, via the data-th attributes the table renderer emits) instead of
   hiding columns behind a sideways swipe. Desktop rendering is unchanged. */
function stackWideTables(root) {
  if (!root || window.innerWidth > 480) return;
  root.querySelectorAll(".tr-tablewrap").forEach(w => {
    const tbl = w.querySelector("table.tr-grid");
    if (tbl && tbl.scrollWidth > w.clientWidth + 2) w.classList.add("tr-stack");
  });
}
window.addEventListener("resize", () => stackWideTables(document));
function richTableHtml(tb) {
  if (!tb || !Array.isArray(tb.headers) || !Array.isArray(tb.rows)) return "";
  return sectionHtml({ type: "table", caption: tb.caption, headers: tb.headers, rows: tb.rows }) + (tb.note ? `<p class="tr-note">${$esc(tb.note)}</p>` : "");
}
function pageQuizHtml(qs) {
  return qs.map(q => {
    const ai = q.answer_index | 0, L = i => String.fromCharCode(65 + i);
    return `<div class="tr-pq"><p class="tr-pq__q">${$esc(q.question || "")}</p><ol class="tr-pq__c">${(q.choices || []).map((c, ci) => `<li><b>${L(ci)}</b> ${$esc(c)}</li>`).join("")}</ol><details><summary>${t("Show answer")}</summary><p><b>${L(ai)}. ${$esc((q.choices || [])[ai] || "")}</b> ${$esc(q.explain_plain || "")}${q.nec_ref ? ` <span class="tr-cite">NEC ${$esc(q.nec_ref)}</span>` : ""}</p></details></div>`;
  }).join("");
}
const listBox = (cls, title, items) => (Array.isArray(items) && items.length) ? `<div class="${cls}"><b>${title}</b><ul>${items.map(i => `<li>${$esc(i)}</li>`).join("")}</ul></div>` : "";
const edChanged = s => { const n = String(s.edition_note || ""); return !/No NEC 2023 change found|No se encontró ningún cambio/.test(n) && !!(s.nec2023_change || /^(NEC 2023 CHANGE|CAMBIO NEC 2023)/.test(n)); };
async function bookPageFill(page, id) {
  await ensureIndex();
  const hit = await bookSectionFull(id);
  if (!hit) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Page not found")}</h1><p class="tr-note">${t("That Field Book page is not loaded.")}</p></div>`); return; }
  const s = hit.s;
  const SRD = await loadJSON("sharma-rules");
  const sharmaBoxes = ((SRD && SRD.rules) || []).filter(r => (r.sections || []).some(p => (s.section || "") === p || (s.section || "").startsWith(p))).map(r => `<div class="tr-sharma"><b>${$esc(r.id)} — ${$esc(r.title)}</b>${paras(r.text)}</div>`).join("");
  const edBox = s.edition_note ? (edChanged(s) ? `<div class="tr-ed23"><b>${t("NEC 2023 — what changed")}</b>${paras(s.edition_note)}</div>` : `<div class="tr-ed"><b>${t("2020 vs 2023")}</b>${paras(s.edition_note)}</div>`) : "";
  const edTop = ED() === "2023" && edChanged(s);
  const figs = Array.isArray(s.figures) ? s.figures : [];
  const rel = (s.related_ids || []).map(r => bookSectionLight(r)).filter(Boolean).map(r => `<a class="tr-card" href="#/code/page/${r.s.id}"><span class="tr-card__t">${$esc(r.s.title)}</span><span class="tr-card__s">NEC ${$esc(r.s.section || "")}</span></a>`).join("");
  page.html(`<div class="tr-wrap">
  <div class="tr-kicker">${tf("Chapter {n} · NEC {s}", { n: hit.ch, s: $esc(s.section || "") })}</div>
  <h1 class="tr-h1">${$esc(s.title)}${s.verified === false ? `<span class="tr-pill tr-pill--warn">${t("Not yet verified")}</span>` : `<span class="tr-pill tr-pill--ok">${t("Verified")}</span>`}</h1>
  ${figs.length ? figHtml(figs[0]) : ""}
  ${edTop ? edBox : ""}
  <div class="tr-body">${paras(s.plain_explanation, true)}
  ${s.why_it_exists ? `<div class="tr-why"><b>${t("Why it exists")}</b>${paras(s.why_it_exists)}</div>` : ""}
  ${(Array.isArray(s.tables) ? s.tables : []).map(richTableHtml).join("")}
  ${figs.slice(1).map(figHtml).join("")}
  ${edTop ? "" : edBox}
  ${s.on_the_job ? `<div class="tr-job"><b>${t("On the job")}</b>${paras(s.on_the_job)}</div>` : ""}
  ${listBox("tr-never", t("Inspection fails"), s.inspection_fails)}
  ${s.exam_trap ? `<div class="tr-trap"><b>${t("Exam trap")}</b>${paras(s.exam_trap)}</div>` : ""}
  ${Array.isArray(s.page_quiz) && s.page_quiz.length ? `<div class="tr-sec">${t("Quick quiz")}</div>${pageQuizHtml(s.page_quiz)}` : ""}
  ${s.sharma_note ? `<div class="tr-notebox"><b>${t("Sharma note")}</b>${paras(s.sharma_note)}</div>` : ""}
  ${sharmaBoxes}
  ${s.florida_note ? `<div class="tr-fla"><b>${t("Florida")}</b>${paras(s.florida_note)}</div>` : ""}
  ${Array.isArray(s.code_refs) && s.code_refs.length ? `<p class="tr-cite tr-refs">${t("Code references")}: NEC ${s.code_refs.map($esc).join(" · ")}</p>` : ""}
  <button class="tr-btn tr-btn--ghost" id="twin-btn">${LANG === "es" ? "View in English" : "Ver en español"}</button><div id="twin-out"></div>
  ${listBox("tr-notebox tr-check", t("Check in print"), s.uncertain)}
  </div>
  <div class="tr-rowbtns">
    <button class="tr-markbtn ${learned.has(s.id) ? "on" : ""}" data-learned="${s.id}">${learned.has(s.id) ? t("Learned") : t("Mark as learned")}</button>
    <button class="tr-markbtn ${favs.has(s.id) ? "on" : ""}" data-fav="${s.id}">${favs.has(s.id) ? t("Saved") : t("Save page")}</button>
  </div>
  ${rel ? `<div class="tr-sec">${t("Related pages")}</div>${rel}` : ""}
  <div class="tr-rowbtns" style="margin-top:14px">
    ${s.prev_id ? `<a class="tr-btn tr-btn--ghost" href="#/code/page/${s.prev_id}">${t("Previous page")}</a>` : "<span style='flex:1'></span>"}
    ${s.next_id ? `<a class="tr-btn" href="#/code/page/${s.next_id}">${t("Next page")}</a>` : "<span style='flex:1'></span>"}
  </div></div>`);
  stackWideTables(page.el);
  requestAnimationFrame(() => stackWideTables(page.el));
  const twinBtn = page.el.querySelector("#twin-btn");
  if (twinBtn) twinBtn.onclick = async () => {
    const out = page.el.querySelector("#twin-out");
    if (!out) return;
    if (out.innerHTML) { out.innerHTML = ""; return; }
    const def = CHAP_DEFS[hit.ch - 1]; if (!def) return;
    try {
      const r = await fetch(NEC_BASE + def.book + (LANG === "es" ? "" : ".es") + ".json?v=3");
      if (!r.ok) return;
      const d = await r.json();
      const ts = (d.sections || []).find(x => x.id === id);
      if (ts) out.innerHTML = `<div class="tr-twin"><div class="tr-kicker">${LANG === "es" ? "English — the same page" : "Español — la misma página"}</div><h2>${$esc(ts.title)}</h2><div class="tr-body">${paras(ts.plain_explanation, true)}${ts.on_the_job ? `<div class="tr-job"><b>${LANG === "es" ? "On the job" : "En la obra"}</b>${paras(ts.on_the_job)}</div>` : ""}</div></div>`;
    } catch (e) {}
  };
  page.el.querySelectorAll("[data-learned]").forEach(b => b.onclick = () => { const k = b.dataset.learned; learned.has(k) ? learned.delete(k) : learned.add(k); saveLearned(); bookPageFill(page, id); });
  page.el.querySelectorAll("[data-fav]").forEach(b => b.onclick = () => { const k = b.dataset.fav; favs.has(k) ? favs.delete(k) : favs.add(k); saveFavs(); bookPageFill(page, id); });
}
async function lookupListFill(page) {
  const [top, v1] = await Promise.all([ensureTop(), ensureV1()]);
  await Promise.all([1, 2, 3, 4, 5, 6, 7, 8, 9].map(ensureChapter));
  const seen = new Set(); const topics = [];
  for (const t of [...((top.lookup && top.lookup.topics) || []), ...(v1.lookup || [])]) { if (t && t.id && !seen.has(t.id)) { seen.add(t.id); topics.push(t); } }
  const topicCards = topics.map(t => `<a class="tr-card" href="#/code/topic/${t.id}"><span class="tr-card__t">${$esc(t.title || t.question || "")}</span><span class="tr-card__s">${$esc(t.cite || t.nec_ref || "")}</span></a>`).join("");
  let qa = "";
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    const e = NEC.books[n]; if (!e || !(e.lookup || []).length) continue;
    qa += `<div class="tr-sec">${tf("Chapter {n} — {title}", { n, title: $esc(e.book.chapter_title || "") })} · ${e.lookup.length}</div>`;
    qa += e.lookup.map(x => `<a class="tr-card" href="#/code/lookup/${x.id}"><span class="tr-card__t">${$esc(x.question || "")}</span><span class="tr-card__s">${tf("Chapter {n} · NEC {r}", { n, r: $esc(x.nec_ref || "") })}</span></a>`).join("");
  }
  page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Look Up")}</h1><p class="tr-note">${t("Start with Ask the NEC for anything specific — these are the standing answers.")}</p>${askCard}<div class="tr-sec">${t("Most-used topics")}</div>${topicCards}<div class="tr-sec">${t("Questions by chapter")}</div>${qa}</div>`);
}
async function topicFill(page, id) {
  const [top, v1] = await Promise.all([ensureTop(), ensureV1()]);
  const tp = [...((top.lookup && top.lookup.topics) || []), ...(v1.lookup || [])].find(x => x.id === id);
  if (!tp) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Topic not found")}</h1></div>`); return; }
  const nums = keyNums(tp).map(n => `<span class="tr-pill">${$esc(n)}</span>`).join("");
  const st = steps(tp).map(s => `<li>${$esc(s)}</li>`).join("");
  page.html(`<div class="tr-wrap"><div class="tr-kicker">${$esc(tp.cite || tp.nec_ref || "Look Up")}</div><h1 class="tr-h1">${$esc(tp.title || tp.question || "")}</h1>
  ${(Array.isArray(tp.figures) ? tp.figures : []).map(figHtml).join("")}
  ${nums ? `<p>${nums}</p>` : ""}<div class="tr-body"><p class="tr-lead">${$esc(tp.summary || tp.answer_plain || "")}</p>${st ? `<div class="tr-sec">${t("Steps")}</div><ul>${st}</ul>` : ""}</div></div>`);
}
async function lookupFill(page, id) {
  const n = parseInt((id.match(/^C(\d)/) || [])[1] || "0", 10);
  if (n) await ensureChapter(n);
  let item = null, ch = n;
  if (!item) for (const k of Object.keys(NEC.books)) { const f = (NEC.books[k].lookup || []).find(x => x.id === id); if (f) { item = f; ch = +k; break; } }
  if (!item) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Answer not found")}</h1></div>`); return; }
  page.html(`<div class="tr-wrap"><div class="tr-kicker">${tf("Chapter {n} · NEC {s}", { n: ch, s: $esc(item.nec_ref || "") })}</div><h1 class="tr-h1">${$esc(item.question || "")}</h1>
  ${(Array.isArray(item.figures) ? item.figures : []).map(figHtml).join("")}
  <div class="tr-body"><p class="tr-lead">${$esc(item.answer_plain || "")}</p></div>
  ${(item.aliases || []).length ? `<p class="tr-note">${t("Also asked as: ") + item.aliases.map($esc).join(" · ")}</p>` : ""}</div>`);
}
async function rulesFill(page) {
  const [top, v1] = await Promise.all([ensureTop(), ensureV1()]);
  const seen = new Set(); const rules = [];
  for (const r of [...((top.rules && top.rules.rules) || []), ...(v1.rules || [])]) { if (r && r.id && !seen.has(r.id)) { seen.add(r.id); rules.push(r); } }
  page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Sharma Rules — how we do it")}</h1><p class="tr-note">${t("The code is the floor. These are Sharma's own rules on top of it — when a Sharma rule and the code differ, follow the stricter one and ask your foreman if you are not sure.")}</p>
  ${rules.map(r => `<div class="tr-card"><span class="tr-card__t">${$esc(r.title || "")} <span class="tr-pill">${$esc(r.id || "")}</span></span><span class="tr-card__s" style="color:var(--tr-ink)">${$esc(r.text || "")}</span></div>`).join("")}</div>`);
}
async function checklistsFill(page) {
  const top = await ensureTop();
  await Promise.all([1, 2, 3, 4, 5, 6, 7, 8, 9].map(ensureChapter));
  let cards = "";
  ((top.checklists && top.checklists.rooms) || []).forEach((r, i) => {
    cards += `<a class="tr-card" href="#/code/checklist/top:${i}"><span class="tr-card__t">${$esc(r.room || t("Room"))}</span><span class="tr-card__s">${tf("{n} checks", { n: (r.items || []).length })}</span></a>`;
  });
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    const e = NEC.books[n]; if (!e) continue;
    (e.checklists || []).forEach((g, i) => {
      cards += `<a class="tr-card" href="#/code/checklist/ch${n}:${i}"><span class="tr-card__t">${$esc(g.room || g.title || t("Checklist"))}</span><span class="tr-card__s">${tf("Chapter {n} · {c} checks", { n, c: (g.items || []).length })}</span></a>`;
    });
  }
  page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Checklists")}</h1><p class="tr-note">${t("Check a room or a system before you call it in. Ticks save on this phone only.")}</p>${cards}</div>`);
}
async function checklistFill(page, key) {
  const top = await ensureTop();
  let title = "", items = [], groupFigs = [];
  if (key.startsWith("top:")) {
    const r = ((top.checklists && top.checklists.rooms) || [])[+key.slice(4)];
    if (r) { title = r.room || "Checklist"; items = (r.items || []).map(t => ({ text: typeof t === "string" ? t : t.text, ref: "", figures: [] })); }
  } else {
    const m = key.match(/^ch(\d):(\d)$/); if (m) { const e = await ensureChapter(+m[1]); const g = e && (e.checklists || [])[+m[2]]; if (g) { title = g.room || g.title || "Checklist"; groupFigs = Array.isArray(g.figures) ? g.figures : []; items = (g.items || []).map(t => ({ text: t.text || "", ref: t.nec_ref || "", figures: Array.isArray(t.figures) ? t.figures : [] })); } }
  }
  const storeKey = "training-checks:" + key;
  const done = new Set(JSON.parse(localStorage.getItem(storeKey) || "[]"));
  const render = () => {
    page.html(`<div class="tr-wrap"><h1 class="tr-h1">${$esc(title)}</h1><p class="tr-note">${tf("{d} of {n} checked", { d: done.size, n: items.length })}</p>
    ${groupFigs.map(figHtml).join("")}
    ${items.map((it, i) => `<label class="tr-check"><input type="checkbox" data-ck="${i}" ${done.has(i) ? "checked" : ""}><span>${$esc(it.text)}${it.ref ? ` <span class="tr-cite">(${ $esc(it.ref)})</span>` : ""}${(it.figures || []).map(figHtml).join("")}</span></label>`).join("")}</div>`);
    page.el.querySelectorAll("[data-ck]").forEach(c => c.onchange = () => { const i = +c.dataset.ck; c.checked ? done.add(i) : done.delete(i); localStorage.setItem(storeKey, JSON.stringify([...done])); });
  };
  render();
}
async function savedFill(page) {
  await ensureIndex();
  const cards = [...favs].map(id => { const hit = bookSectionLight(id); return hit ? `<a class="tr-card" href="#/code/page/${id}"><span class="tr-card__t">${$esc(hit.s.title)}</span><span class="tr-card__s">NEC ${$esc(hit.s.section || "")}</span></a>` : ""; }).join("");
  page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Saved pages")}</h1>${cards || `<p class="tr-note">${t("Nothing saved yet — tap “Save page” on any Field Book page.")}</p>`}</div>`);
}

/* ---------------- Tools — calculators (ported from the NEC app, logic unchanged) ---------------- */
async function depthFill(page) {
  const top = await ensureTop();
  const T = top.tables;
  const D = T && T.table300_5;
  if (!D) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Burial depth finder")}</h1><p class="tr-note">${t("Calculator tables did not load.")}</p></div>`); return; }
  const q = (s) => page.el.querySelector(s);
  const locOpts = D.rows.map((r, i) => `<option value="${i}">${$esc(r.label)}</option>`).join("");
  const methOpts = D.columns.map((c, i) => `<option value="${i}">${$esc(c.short)}</option>`).join("");
  const today = necEdition().date || new Date().toISOString().slice(0, 10);
  page.html(`<div class="tr-wrap">
  <h1 class="tr-h1">${t("Burial depth finder")} <span class="tr-cite">300.5</span></h1>
  <p class="tr-note">${t("Minimum cover from Table 300.5 — pick the location and the wiring method, and set the permit date: permits applied for on or after Dec 31, 2026 are on the NEC 2023 table, 300.5(A). Every depth in the 2023 table is the same as 2020.")}</p>
  <div class="tr-field"><label>${t("Location")}</label><select id="dp-loc">${locOpts}</select></div>
  <div class="tr-field"><label>${t("Wiring method")}</label><select id="dp-meth">${methOpts}</select></div>
  <div class="tr-field"><label>${t("Permit application date")}</label><input id="dp-date" type="date" value="${today}"></div>
  <div id="dp-out"></div>
  <div class="tr-sec">${t("Feeding an island or a slab stub-up")}</div>
  <div class="tr-card"><span class="tr-card__m">${t("Under a building or a slab, the feed runs in a raceway to the Table 300.5 row for that location — never NM cable or loose conductors in the fill under the slab. Protect stub-ups where they leave the concrete from physical damage (300.5(D)), and seal a raceway that can carry moisture to live parts (300.5(G)).")}</span></div>
  <div class="tr-sec">${t("Table notes that change the answer")}</div>
  ${D.notes.map(n => `<div class="tr-card"><span class="tr-card__m">${$esc(n)}</span></div>`).join("")}
  <p class="tr-note">${$esc(D.source)}</p>
  ${wmFooter}</div>`);
  const render = () => {
    const ri = +q("#dp-loc").value, ci = +q("#dp-meth").value;
    const cell = D.rows[ri].cells[ci];
    const d2023 = (q("#dp-date").value || "") >= "2026-12-31";
    const tab = d2023 ? "300.5(A)" : "300.5";
    const depth = cell.v === 0 ? t("0 in — no cover required") : tf("{n} in of cover", { n: cell.v });
    const bits = [];
    if (cell.sub) bits.push($esc(cell.sub));
    if (cell.alt) bits.push($esc(cell.alt));
    if (cell.fn) bits.push(tf("Table footnotes {fn} apply — see the notes below", { fn: cell.fn }));
    q("#dp-out").innerHTML = `<div class="tr-card"><span class="tr-card__t" style="font-size:26px">${depth}</span>${bits.length ? `<span class="tr-card__s">${bits.join(" · ")}</span>` : ""}<span class="tr-card__s">${tf("NEC {ed} Table {tab} — {row} × {col}", { ed: d2023 ? "2023" : "2020", tab, row: $esc(D.rows[ri].label), col: $esc(D.columns[ci].full) })}</span></div>
    ${(D.rows[ri].must || []).map(m => `<div class="tr-card"><span class="tr-card__m">${$esc(m)}</span></div>`).join("")}
    ${d2023 && ci === 2 ? `<div class="tr-card"><span class="tr-card__m">${t("2023: Column 3 also covers electrical metallic tubing (EMT) — directly buried EMT must comply with 358.10 (Table 300.5(A), Note 6).")}</span></div>` : ""}`;
  };
  ["#dp-loc", "#dp-meth", "#dp-date"].forEach(s => { q(s).addEventListener("change", render); });
  q("#dp-date").addEventListener("change", () => { const v = q("#dp-date").value; if (v) setEdition(editionFromDate(v), v); });
  render();
}
let FAILS_IDX = null;
async function failsIndex() {
  if (FAILS_IDX) return FAILS_IDX;
  const out = [];
  for (let n = 1; n <= 9; n++) {
    const ch = await ensureChapter(n);
    if (!ch || !ch.book) continue;
    for (const s of ch.book.sections || []) {
      for (const f of s.inspection_fails || []) out.push({ fail: f, id: s.id, title: s.title, section: s.section || "", rule: (s.plain_explanation || "").split("\n")[0] });
    }
  }
  FAILS_IDX = out;
  return out;
}
async function failsFill(page) {
  const q = (s) => page.el.querySelector(s);
  let real = [];
  try { const r = await fetch("data/nec/fl-fails.json?v=1"); if (r.ok) real = (await r.json()).fails || []; } catch (e) {}
  page.html(`<div class="tr-wrap">
  <h1 class="tr-h1">${t("Failed an inspection?")}</h1>
  <p class="tr-note">${t("Type what the inspector wrote, a few words of it, or the NEC section number. The finder searches every recorded inspection fail in the Field Book and gives you the rule, the page, and a reinspection note you can copy.")}</p>
  <div class="tr-field"><label>${t("Inspector's words or section number")}</label><input id="ff-q" type="text" placeholder="${t("e.g. no bushing where the cord passes, or 422.16")}"></div>
  <button class="tr-chip" id="ff-go" type="button">${t("Search the fails")}</button>
  <div id="ff-out" style="margin-top:12px"></div>
  ${wmFooter}</div>`);
  const noteFor = (fail, section, title) => [t("REINSPECTION NOTE"), tf("Job: {x}", { x: "____________" }), tf("Item called out: {fail}", { fail }), tf("Status: corrected per NEC {section} ({title}). Ready for reinspection.", { section, title })].join("\n");
  const cardFor = (r, tag) => {
    const note = noteFor(r.fail, r.section, r.title);
    return `<div class="tr-card"><span class="tr-card__t">${$esc(r.fail)}</span>
    <span class="tr-card__s">${$esc(r.section)} — ${$esc(r.title)}${tag ? " · " + tag : ""}</span>
    <span class="tr-card__m">${$esc(r.rule || "")}</span>
    <a class="tr-card" href="#/code/page/${r.id}"><span class="tr-card__t">${t("Open the Field Book page")}</span></a>
    <div class="tr-sec">${t("Reinspection note")}</div>
    <p class="tr-note" style="white-space:pre-line">${$esc(note)}</p>
    <button class="tr-chip ff-copy" type="button" data-note="${$esc(note)}">${t("Copy the note")}</button></div>`;
  };
  const run = async () => {
    const out = q("#ff-out");
    out.innerHTML = `<p class="tr-note">${t("Searching…")}</p>`;
    const idx = await failsIndex();
    const raw = (q("#ff-q").value || "").trim().toLowerCase();
    if (!raw) { out.innerHTML = `<p class="tr-note">${tf("Searching {n} recorded fails. Type the inspector's words or a section number.", { n: idx.length })}</p>`; return; }
    const secMatch = raw.match(/^\d{3}(\.\d+)?/);
    const toks = raw.split(/[^a-z0-9.]+/).filter(w => w.length >= 3);
    const score = (text, sec) => {
      let sc = 0;
      if (secMatch && sec && sec.startsWith(secMatch[0])) sc += 10;
      const hay = text.toLowerCase();
      for (const w of toks) if (hay.includes(w)) sc += 1;
      return sc;
    };
    const realHits = real.map(r => ({ ...r, sc: score((r.text || "") + " " + (r.section || ""), r.section) })).filter(r => r.sc > 0)
      .map(r => cardFor({ fail: r.text, section: r.section || "", title: r.page_title || "", rule: r.fix || "", id: r.page_id || "" }, t("Sharma — real fail") + (r.job ? " · " + $esc(r.job) : "") + (r.ahj ? " · " + $esc(r.ahj) : "")));
    const hits = idx.map(r => ({ ...r, sc: score(r.fail + " " + r.title + " " + r.section, r.section) })).filter(r => r.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 12);
    out.innerHTML = (realHits.join("") + hits.map(r => cardFor(r, "")).join("")) ||
      `<p class="tr-note">${t("No recorded fail matches. Try fewer words, or the section number alone.")}</p>`;
    out.querySelectorAll(".ff-copy").forEach(b => { b.onclick = async () => { try { await navigator.clipboard.writeText(b.dataset.note); b.textContent = t("Copied"); } catch (e) { b.textContent = t("Copy failed — long-press the note to copy it"); } }; });
  };
  q("#ff-go").onclick = run;
  q("#ff-q").addEventListener("keydown", (e) => { if (e.key === "Enter") run(); });
  failsIndex().then(idx => { const out = q("#ff-out"); if (out && !out.innerHTML) out.innerHTML = `<p class="tr-note">${tf("Searching {n} recorded fails. Type the inspector's words or a section number.", { n: idx.length })}</p>`; });
}
async function plannerFill(page) {
  const [P, SR] = await Promise.all([loadJSON("planner"), loadJSON("sharma-rules")]);
  if (!P || !P.rooms) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Room planner")}</h1><p class="tr-note">${t("The planner data did not load.")}</p></div>`); return; }
  const rules = {}; for (const r of (SR && SR.rules) || []) rules[r.id] = r;
  const ed = ED();
  const pick = (e) => e[ed] || e.both || e["2020"] || "";
  const protBlock = (label, e) => `<div class="tr-card"><span class="tr-card__t">${label}: ${e.req ? t("Required") : t("Not required")} <span class="tr-cite">NEC ${$esc(e.cite)}</span></span><span class="tr-card__m">${$esc(pick(e))}</span>${e.both && e["2023"] ? "" : (ed === "2020" && e["2023"] ? `<span class="tr-card__s">${t("2023:")} ${$esc(e["2023"])}</span>` : "")}</div>`;
  page.html(`<div class="tr-wrap">
  <h1 class="tr-h1">${t("Room planner — GFCI, AFCI, receptacles")}</h1>
  <p class="tr-note">${tf("Pick a room. Protection and placement follow the edition in use: NEC {ed} (set on the Code Lookup home). Sharma rules for the room ride along.", { ed })}</p>
  <div class="tr-field"><label>${t("Room")}</label><select id="pl-room">${P.rooms.map((r, i) => `<option value="${i}">${$esc(r.name)}</option>`).join("")}</select></div>
  <div id="pl-out"></div>
  <div class="tr-sec">${t("Every room")}</div>
  ${(P.global || []).map(g => `<div class="tr-card"><span class="tr-card__m">${$esc(g)}</span></div>`).join("")}
  ${wmFooter}</div>`);
  const q = (s) => page.el.querySelector(s);
  const render = () => {
    const r = P.rooms[+q("#pl-room").value];
    const sharma = (r.sharma || []).map(id => rules[id]).filter(Boolean).map(x => `<div class="tr-sharma"><b>${$esc(x.id)} — ${$esc(x.title)}</b><p>${$esc(x.text)}</p></div>`).join("");
    q("#pl-out").innerHTML = `
    ${protBlock("GFCI", r.gfci)}
    ${protBlock("AFCI", r.afci)}
    ${r.receptacles && r.receptacles.length ? `<div class="tr-sec">${t("Receptacles")}</div>` + r.receptacles.map(x => `<div class="tr-card"><span class="tr-card__m">${$esc(x)}</span></div>`).join("") : ""}
    ${r.circuits && r.circuits.length ? `<div class="tr-sec">${t("Circuits")}</div>` + r.circuits.map(x => `<div class="tr-card"><span class="tr-card__m">${$esc(x)}</span></div>`).join("") : ""}
    ${r.lighting ? `<div class="tr-sec">${t("Lighting")}</div><div class="tr-card"><span class="tr-card__m">${$esc(r.lighting)}</span></div>` : ""}
    ${sharma ? `<div class="tr-sec">${t("Sharma rules for this room")}</div>${sharma}` : ""}`;
  };
  q("#pl-room").addEventListener("change", render);
  render();
}
async function glossaryFill(page) {
  const G = await loadJSON("glossary");
  const terms = (G && G.terms) || [];
  page.html(`<div class="tr-wrap">
  <h1 class="tr-h1">${t("Glossary — English / Español")}</h1>
  <p class="tr-note">${t("The words the trade uses, in both languages — including the crew words (la pastilla, el apagador, el contacto) next to the book words. Type to filter.")}</p>
  <div class="tr-field"><input id="gl-q" type="search" placeholder="${t("Filter terms")}" style="width:100%"></div>
  <div id="gl-out"></div>
  ${wmFooter}</div>`);
  const q = (s) => page.el.querySelector(s);
  const render = () => {
    const needle = (q("#gl-q").value || "").toLowerCase();
    const rows = terms.filter(x => !needle || x.en.toLowerCase().includes(needle) || x.es.toLowerCase().includes(needle));
    q("#gl-out").innerHTML = rows.map(x => `<div class="tr-card"><span class="tr-card__t">${$esc(x.en)}${x.ref ? ` <span class="tr-cite">NEC ${$esc(x.ref)}</span>` : ""}</span><span class="tr-card__m">${$esc(x.es)}</span></div>`).join("") || `<p class="tr-note">${t("No term matches.")}</p>`;
  };
  q("#gl-q").addEventListener("input", render);
  render();
}
async function toolsFill(page) {
  const top = await ensureTop();
  const T = top.tables;
  if (!T) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Tools")}</h1><p class="tr-note">${t("Calculator tables did not load.")}</p></div>`); return; }
  const q = (s) => page.el.querySelector(s);
  const num = (s) => { const v = parseFloat(q(s).value); return isNaN(v) ? 0 : v; };
  const sel = (s) => q(s).value;
  const awgs = Object.keys(T.circularMils);
  const opts = (arr, v) => arr.map(a => `<option ${a === v ? "selected" : ""}>${a}</option>`).join("");
  const emtSizes = Object.keys((T.conduitFillEMT || T.conduitAreas40pct.EMT));
  const matOpts = `<option value="copper">${t("Copper")}</option><option value="aluminum">${t("Aluminum")}</option><option value="cca">${t("Copper-clad aluminum (CCA)")}</option>`;
  page.html(`<div class="tr-wrap">
  <h1 class="tr-h1">${t("Tools — calculators for the job")}</h1>
  <p class="tr-note">${tf("Edition in use: NEC {ed} — set by the permit date on the Code Lookup home. The burial depth finder takes its own permit date, which starts from that setting.", { ed: ED() })}</p>
  <p class="tr-note">${t("EMT fill here covers 1/2 in through 2 in, THHN through 2 AWG. Ampacity is the Table 310.16 temperature column only — no ambient correction and no adjustment for more than three current-carrying conductors. Box fill and conduit fill do not change with copper, aluminum, or CCA; the metal only changes the size you already chose.")}</p>
  <div class="tr-sec">${t("Job tools")}</div>
  <a class="tr-card" href="#/code/job/depth"><span class="tr-card__t">${t("Burial depth finder")}</span><span class="tr-card__s">${t("Burial depth, by location and method — Table 300.5")}</span></a>
  <a class="tr-card" href="#/code/job/fails"><span class="tr-card__t">${t("Failed an inspection?")}</span><span class="tr-card__s">${t("Search the recorded fails by the inspector's words — rule, fix and a copy-ready reinspection note")}</span></a>
  <a class="tr-card" href="#/code/job/planner"><span class="tr-card__t">${t("Room planner — GFCI, AFCI, receptacles")}</span><span class="tr-card__s">${t("Room by room: what protection, what receptacles, what circuits — by edition, with the Sharma rules")}</span></a>
  <div class="tr-card"><span class="tr-card__t">${t("Box fill")} <span class="tr-cite">314.16</span></span>
    <div class="tr-field"><label>${t("Wire size (AWG) — one size for every conductor in this count, including the largest ground")}</label><select id="bf-awg">${opts(["14", "12", "10", "8", "6"], "12")}</select></div>
    <div class="tr-field"><label>${t("Conductors entering the box (count each insulated conductor; do NOT count grounds here — use the grounds field)")}</label><input id="bf-cond" type="number" value="6" min="0"></div>
    <div class="tr-field"><label>${t("Devices (switches / receptacles)")}</label><input id="bf-dev" type="number" value="1" min="0"></div>
    <div class="tr-field"><label>${t("Internal cable clamps?")}</label><select id="bf-clamp"><option value="0">${t("No / external")}</option><option value="1">${t("Yes (counts as 1)")}</option></select></div>
    <div class="tr-field"><label>${t("Equipment grounding conductors entering the box (count) — 2020 rule 314.16(B)(5): the first four together take ONE allowance; each ground past four adds a QUARTER allowance")}</label><input id="bf-egc" type="number" value="2" min="0"></div>
    <div class="tr-field"><label>${t("Box volume (cu in — printed inside the box)")}</label><input id="bf-box" type="number" value="22.5" step="0.5"></div>
    <button class="tr-btn" id="bf-go">${t("Calculate box fill")}</button><div id="bf-out"></div></div>
  <div class="tr-card"><span class="tr-card__t">${t("Circuit sizer")} <span class="tr-cite">310.16 · 240.4 · 250.122 · Ch. 9 Table 8</span></span>
    <p class="tr-note">${t("One screen: the load, the run and the metal — the tool picks the wire, the breaker and the ground, then grows the wire until the voltage drop is inside your limit. 75°C ampacity, no ambient or bundling corrections.")}</p>
    <div class="tr-field"><label>${t("Load (amps)")}</label><input id="sz-i" type="number" value="32" step="0.5"></div>
    <div class="tr-field"><label>${t("Circuit voltage")}</label><input id="sz-v" type="number" value="240"></div>
    <div class="tr-field"><label>${t("System")}</label><select id="sz-ph"><option value="1">${t("Single-phase")}</option><option value="3">${t("Three-phase")}</option></select></div>
    <div class="tr-field"><label>${t("One-way length (ft)")}</label><input id="sz-l" type="number" value="120"></div>
    <div class="tr-field"><label>${t("Material")}</label><select id="sz-mat">${matOpts}</select></div>
    <div class="tr-field"><label>${t("Voltage drop limit (%)")}</label><input id="sz-pct" type="number" value="3" step="0.5"></div>
    <button class="tr-btn" id="sz-go">${t("Size the circuit")}</button><div id="sz-out"></div></div>
  <div class="tr-card"><span class="tr-card__t">${t("Conduit fill")} <span class="tr-cite">Ch. 9 Tables 1, 4, 5</span></span>
    <p class="tr-note">${t("EMT, PVC Schedule 40 and 80, ENT, FMC and LFMC, 1/2 in through 4 in (ENT stops at 2 in). THHN / THWN-2 and XHHW-2, 14 AWG through 4/0. Copper, aluminum, and CCA use the same area.")}</p>
    <div class="tr-field"><label>${t("Raceway")}</label><select id="cf-race">${Object.keys(T.conduitAreas || {}).map(r => `<option>${r}</option>`).join("")}</select></div>
    <div class="tr-field"><label>${t("Raceway size")}</label><select id="cf-size"></select></div>
    <div class="tr-field"><label>${t("Conductor type")}</label><select id="cf-type">${Object.keys(T.conductorAreas || {}).map(r => `<option>${r}</option>`).join("")}</select></div>
    <div class="tr-field"><label>${t("Wire size")}</label><select id="cf-awg">${opts(Object.keys((T.conductorAreas || {})["THHN / THWN-2"] || T.conductorAreasTHHN), "12")}</select></div>
    <div class="tr-field"><label>${t("How many conductors (grounds count too)")}</label><input id="cf-n" type="number" value="3" min="1"></div>
    <button class="tr-btn" id="cf-go">${t("Calculate conduit fill")}</button><div id="cf-out"></div></div>
  <div class="tr-card"><span class="tr-card__t">${t("Voltage drop")} <span class="tr-cite">210.19 / 215.2 notes · Ch. 9 Table 8</span></span>
    <div class="tr-field"><label>${t("Material")}</label><select id="vd-mat">${matOpts}</select></div>
    <div class="tr-field"><label>${t("Wire size (AWG)")}</label><select id="vd-awg">${opts(awgs, "12")}</select></div>
    <div class="tr-field"><label>${t("Load (amps)")}</label><input id="vd-i" type="number" value="16" step="0.5"></div>
    <div class="tr-field"><label>${t("One-way length (ft)")}</label><input id="vd-l" type="number" value="75"></div>
    <div class="tr-field"><label>${t("Circuit voltage")}</label><input id="vd-v" type="number" value="120"></div>
    <div class="tr-field"><label>${t("System")}</label><select id="vd-ph"><option value="1">${t("Single-phase")}</option><option value="3">${t("Three-phase")}</option></select></div>
    <button class="tr-btn" id="vd-go">${t("Calculate voltage drop")}</button><div id="vd-out"></div></div>
  <div class="tr-card"><span class="tr-card__t">${t("Wire ampacity")} <span class="tr-cite">Table 310.16 · 240.4(D) · 334.80 · 110.14(C)</span></span>
    <p class="tr-note">${t("75°C column, 30°C ambient, not more than three current-carrying conductors. No bundling adjustment and no ambient correction in this tool.")}</p>
    <div class="tr-field"><label>${t("Material")}</label><select id="am-mat">${matOpts}</select></div>
    <div class="tr-field"><label>${t("Wire size (AWG)")}</label><select id="am-awg">${opts(Object.keys(T.ampacity75C.copper), "12")}</select></div>
    <button class="tr-btn" id="am-go">${t("Look up ampacity")}</button><div id="am-out"></div></div>
  <div class="tr-card"><span class="tr-card__t">${t("Residential load calc")} <span class="tr-cite">220.82 optional method</span></span>
    <p class="tr-note">${t("For a dwelling on one 120/240 V or 120/208 V service or feeder of 100 A or more. Fixed-appliance nameplates go inside the 10 kVA demand split. Heating and cooling are not added together.")}</p>
    <div class="tr-field"><label>${t("Living area (sq ft) — outside dimensions, not porches, garages, or unused space")}</label><input id="lc-sf" type="number" value="1800"></div>
    <div class="tr-field"><label>${t("Small-appliance branch circuits (1,500 VA each)")}</label><input id="lc-sa" type="number" value="2" min="0"></div>
    <div class="tr-field"><label>${t("Laundry branch circuits (1,500 VA each)")}</label><input id="lc-ld" type="number" value="1" min="0"></div>
    <div class="tr-field"><label>${t("Fastened appliance nameplates (VA) — range, dryer, water heater, and other fastened loads. These sit inside the 10 kVA / 40% split.")}</label><input id="lc-app" type="number" value="12000"></div>
    <div class="tr-field"><label>${t("Heating type for 220.82(C)")}</label><select id="lc-mode">
      <option value="space-lt4" selected>${t("Electric space heat, fewer than 4 separately controlled units (65%)")}</option>
      <option value="space-4">${t("Electric space heat, 4 or more separately controlled units (40%)")}</option>
      <option value="hp">${t("Heat pump, no supplemental heat (100%)")}</option>
      <option value="hp-strips">${t("Heat pump plus strips that can run together (100% compressor + 65% strips)")}</option>
      <option value="none">${t("No electric heat")}</option>
    </select></div>
    <div class="tr-field"><label>${t("Heat or heat-pump compressor (VA)")}</label><input id="lc-heat" type="number" value="10000"></div>
    <div class="tr-field"><label>${t("Supplemental strips (VA) — used only for heat pump plus strips")}</label><input id="lc-strips" type="number" value="0"></div>
    <div class="tr-field"><label>${t("Air conditioning / cooling nameplate (VA), counted at 100%")}</label><input id="lc-ac" type="number" value="7200"></div>
    <div class="tr-field"><label>${t("Service conductor material")}</label><select id="lc-mat">${matOpts}</select></div>
    <button class="tr-btn" id="lc-go">${t("Calculate service load")}</button><div id="lc-out"></div></div></div>`);
  q("#bf-go").onclick = () => { const per = T.boxFillVolumePerConductor[sel("#bf-awg")];
    const egcN = num("#bf-egc"); const egcF = egcN === 0 ? 0 : egcN <= 4 ? 1 : 1 + 0.25 * (egcN - 4);
    const total = per * (num("#bf-cond") + 2 * num("#bf-dev") + num("#bf-clamp") + egcF);
    const box = num("#bf-box");
    q("#bf-out").innerHTML = `<div class="tr-result">${tf("Required volume: {total} cu in (grounds allowance: {egc} × {per} cu in)", { total: "<b>" + total.toFixed(2) + "</b>", egc: egcF, per })}<br>${tf("Box volume: {box} cu in", { box: "<b>" + box + "</b>" })} → ${total <= box ? `<b class="ok-t">${t("FITS")}</b>` : `<b class="no-t">${t("TOO SMALL")}</b>${t(" — use a bigger box or a box extension")}`}<br><span class="tr-flag">${t("Copper, aluminum, and CCA do not change this volume — 314.16 charges the AWG, not the metal. This count assumes every conductor and the largest ground are the size selected. A smaller ground, a mixed size, or a fixture stud or hickey (one allowance each) is not in this number.")}</span></div>`; };
  const cfSizes = () => { const race = sel("#cf-race"); const rows = (T.conduitAreas || {})[race] || {}; q("#cf-size").innerHTML = Object.keys(rows).map(s => `<option ${s === "3/4" ? "selected" : ""}>${s}</option>`).join(""); };
  if (q("#cf-race")) { cfSizes(); q("#cf-race").addEventListener("change", cfSizes); }
  q("#cf-go").onclick = () => {
    const race = sel("#cf-race"), size = sel("#cf-size"), each = (T.conductorAreas[sel("#cf-type")] || {})[sel("#cf-awg")], n = num("#cf-n");
    const row = ((T.conduitAreas || {})[race] || {})[size];
    if (!row || !each) { q("#cf-out").innerHTML = `<div class="tr-result">${t("That combination is not in the tables loaded.")}</div>`; return; }
    const p40 = row.p40, p53 = row.p53, p31 = row.p31;
    const allow = n <= 1 ? p53 : n === 2 ? p31 : p40;
    const pct = n <= 1 ? 53 : n === 2 ? 31 : 40;
    const used = each * n;
    const note7 = allowArea => { const raw = allowArea / each; const base = Math.floor(raw + 1e-9); const frac = raw - base; return { raw, maxN: frac >= 0.8 - 1e-6 ? base + 1 : base }; };
    const here = note7(allow), at40 = note7(p40);
    const fits = n <= here.maxN;
    const note = (fits && used > allow + 1e-6) ? `<br>${t("Chapter 9 Note 7 permits this count: the remainder is 0.8 or more, so the next whole number is allowed.")}` : "";
    q("#cf-out").innerHTML = `<div class="tr-result">${tf("Conductors take {used} sq in. Allowed at {pct}% (Chapter 9, Table 1): {allow} sq in", { used: "<b>" + used.toFixed(3) + "</b>", pct, allow: "<b>" + allow.toFixed(3) + "</b>" })} → ${fits ? `<b class="ok-t">${t("FITS")}</b>` : `<b class="no-t">${t("OVERFILLED")}</b>${t(" — upsize the conduit")}`}${note}<br>${tf("Note 7 maximum of this size at {pct}%: {max}. At 40% (three or more conductors): {max40}.", { pct, max: "<b>" + here.maxN + "</b>", max40: "<b>" + at40.maxN + "</b>" })}<br><span class="tr-flag">${t("Same area for copper, aluminum, or CCA. Nipples 24 in or shorter may use 60% fill (Table 1, Note 4), and that note also skips the 310.15(C)(1) adjustment — this tool does not apply the 60% figure.")}</span></div>`; };
  q("#sz-go").onclick = async () => {
    const I = num("#sz-i"), V = num("#sz-v"), L = num("#sz-l"), mat = sel("#sz-mat"), target = num("#sz-pct") || 3;
    const f = sel("#sz-ph") === "3" ? 1.732 : 2;
    const order = ["14", "12", "10", "8", "6", "4", "3", "2", "1", "1/0", "2/0", "3/0", "4/0"];
    const CM = Object.assign({}, T.circularMils, { "250": 250000, "300": 300000, "350": 350000, "400": 400000, "500": 500000, "600": 600000, "700": 700000, "750": 750000, "800": 800000, "1250": 1250000 });
    const amp = (T.ampacity75C || {})[mat === "copper" ? "copper" : "aluminum"] || {};
    const caps = (T.smallConductorCaps || {})[mat === "copper" ? "copper" : "aluminum"] || {};
    const R8 = (T.table8Resistance || {})[mat] || {};
    const breakers = T.standardBreakers || [15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175, 200, 225, 250, 300, 350, 400];
    const out = q("#sz-out");
    if (!I || !V || !L) { out.innerHTML = `<div class="tr-result">${t("Enter the load, the voltage and the length.")}</div>`; return; }
    const breaker = breakers.find(b => b >= I);
    if (!breaker) { out.innerHTML = `<div class="tr-result">${t("That load is beyond this tool — it sizes circuits up to a 400 A breaker.")}</div>`; return; }
    const limit = (s) => caps[s] != null ? caps[s] : amp[s];
    let wi = order.findIndex(s => amp[s] >= I && limit(s) >= breaker);
    if (wi < 0) { out.innerHTML = `<div class="tr-result">${t("No wire in the loaded tables carries that load on one run — split the load or parallel conductors (310.10(G)) and size each run.")}</div>`; return; }
    const minWire = order[wi];
    const dropAt = (s) => f * L * I * R8[s] / 1000;
    let vd = dropAt(order[wi]);
    while (100 * vd / V > target && wi < order.length - 1) { wi++; vd = dropAt(order[wi]); }
    const wire = order[wi];
    const vdPct = 100 * vd / V;
    const egcRow = (T.table250_122 || []).find(r => r.a >= breaker) || (T.table250_122 || []).slice(-1)[0];
    let egc = mat === "copper" ? egcRow.cu : egcRow.al;
    let egcNote = "";
    if (CM[wire] > CM[minWire]) {
      const need = CM[egc] * CM[wire] / CM[minWire];
      const egcOrder = ["14", "12", "10", "8", "6", "4", "3", "2", "1", "1/0", "2/0", "3/0", "4/0", "250", "350", "400", "500", "600", "750", "800", "1250"];
      const up = egcOrder.find(s => CM[s] >= need);
      if (up && up !== egc) { egc = up; egcNote = tf(" The ground is upsized with the wire, as 250.122(B) requires — the ungrounded conductors grew from {a} to {b}, so the ground grows in the same proportion.", { a: minWire, b: wire }); }
    }
    const matLabel = mat === "copper" ? t("copper") : mat === "aluminum" ? t("aluminum") : t("copper-clad aluminum (CCA)");
    const rowNote = (breaker > 20 && breaker < 60) ? `<br><span class="tr-flag">${t("Table 250.122 as printed jumps from the 20 A row to the 60 A row — a breaker between them takes the 60 A row.")}</span>` : "";
    out.innerHTML = `<div class="tr-result">${tf("Wire: {w} AWG {m}", { w: "<b>" + wire + "</b>", m: matLabel })}<br>${tf("Breaker: {b} A", { b: "<b>" + breaker + "</b>" })}${caps[wire] != null ? " " + tf("(240.4(D) caps a {w} AWG {m} conductor at {c} A)", { w: wire, m: matLabel, c: caps[wire] }) : ""}<br>${tf("Ground (EGC): {e} AWG {m}", { e: "<b>" + egc + "</b>", m: matLabel })}<br>${tf("Voltage drop at {w} AWG: {vd} V — {p}% of {v} V", { w: wire, vd: "<b>" + vd.toFixed(1) + "</b>", p: vdPct.toFixed(1), v: V })}${vdPct > target ? " " + tf("— still over your {t}% limit at 4/0; a shorter run, a higher voltage, or parallel runs are the remaining moves.", { t: target }) : ""}<br><span class="tr-flag">${tf("Ampacity from the 75°C column of Table 310.16; CCA reads the aluminum column and takes the aluminum 240.4(D) caps. Ground from Table 250.122 at the {r} A row; the printed aluminum column also covers CCA.", { r: egcRow.a })}${egcNote}</span>${rowNote}</div>`;
    const SRD2 = await loadJSON("sharma-rules");
    const want = ["S-10"]; if (sel("#sz-ph") === "1" && V <= 127) want.push("S-07");
    const boxes = ((SRD2 && SRD2.rules) || []).filter(r => want.includes(r.id)).map(r => `<div class="tr-sharma"><b>${$esc(r.id)} — ${$esc(r.title)}</b>${paras(r.text)}</div>`).join("");
    if (boxes) out.insertAdjacentHTML("beforeend", boxes);
  };
  q("#vd-go").onclick = () => { const mat = sel("#vd-mat"), start = sel("#vd-awg"), I = num("#vd-i"), L = num("#vd-l"), V = num("#vd-v");
    const f = sel("#vd-ph") === "3" ? 1.732 : 2;
    const R8 = (T.table8Resistance || {})[mat] || {};
    const dropFor = a => { const R = R8[a]; if (R) return f * L * I * R / 1000; const K = mat === "copper" ? 12.9 : 21.2; return f * K * I * L / T.circularMils[a]; };
    const vd = dropFor(start); const pct = 100 * vd / V;
    let size = start;
    const bySize = [...awgs].sort((x, y) => T.circularMils[x] - T.circularMils[y]);
    for (const a of bySize) { if (R8[a] && 100 * dropFor(a) / V <= 3) { size = a; break; } }
    const basis = mat === "cca" ? t("CCA resistance is calculated, not tabulated: Chapter 9, Table 8 copper values scaled by the ASTM B566 Class 10 conductivity floor (62.9% IACS minimum). Source: Copperweld, Copper-Clad Aluminum (CCA) 10% Reference Guide REFR-CW-0004-002-US-12.2023 (conductor per ASTM B566). Treat the result as a maximum-resistance estimate.") : R8[start] ? tf("Chapter 9, Table 8, stranded uncoated, 75°C ({r} Ω per 1,000 ft)", { r: R8[start] }) : t("approximate K (12.9 copper, 21.2 aluminum) because no Table 8 value is loaded for this size");
    const rec = pct <= 3 ? t("Within the 3% recommendation in the informational notes to 210.19 and 215.2. That note is not an NEC maximum.") : tf("Above the 3% recommendation in the informational notes to 210.19 and 215.2 (not an NEC maximum). Smallest loaded size at or under 3% on this run: {size} AWG.", { size });
    q("#vd-out").innerHTML = `<div class="tr-result">${tf("Voltage drop: {vd} V ({pct}%)", { vd: "<b>" + vd.toFixed(2) + "</b>", pct: pct.toFixed(1) })} — ${basis}<br>${rec}<br><span class="tr-flag">${t("Table 8 here is DC resistance, not the Table 9 impedance used for a long large feeder. Florida commercial work: FBC Energy Conservation C405.5.3 sizes feeders and branch circuits together for 5% total drop. Solid wire is slightly lower resistance than this stranded value.")}</span></div>`; };
  q("#am-go").onclick = () => { const mat = sel("#am-mat"), a = sel("#am-awg");
    const key = mat === "copper" ? "copper" : "aluminum";
    const label = mat === "cca" ? t("copper-clad aluminum (CCA)") : mat;
    const amp = T.ampacity75C[key][a];
    const amp60 = (T.ampacity60C && T.ampacity60C[key] || {})[a];
    const cap = (T.smallConductorCaps[key] || {})[a];
    if (!amp) { q("#am-out").innerHTML = `<div class="tr-result">${tf("No 75°C Table 310.16 value for {a} AWG {label}. 14 AWG aluminum and 14 AWG CCA are not in that column.", { a, label })}</div>`; return; }
    const cca = mat === "cca" ? `<br>${t("Copper-clad aluminum uses the aluminum column of Table 310.16. The table has no CCA column. 240.4(D) applies the aluminum small-conductor caps to CCA.")}` : "";
    const col60 = amp60 ? `<br>${tf("60°C column: {amp}A. Under 110.14(C), equipment 100A or less, and terminations on 14 AWG through 1 AWG, use the 60°C column unless the termination is marked for 75°C.", { amp: amp60 })}` : "";
    const nm = amp60 ? `<br>${tf("334.80: NM cable's final ampacity cannot exceed the 60°C column ({amp}A), even when the conductors are rated 90°C.", { amp: amp60 })}` : "";
    const capLine = cap ? `<br>${tf("240.4(D) small-conductor cap: breaker not over {cap}A.", { cap })}` : `<br>${t("240.4(D) does not cap this size.")}`;
    q("#am-out").innerHTML = `<div class="tr-result">${tf("{a} AWG {label} — Table 310.16, 75°C column: {amp}A (30°C ambient, not more than three current-carrying conductors).", { a: "<b>" + a + "</b>", label, amp: "<b>" + amp + "</b>" })}${cca}${col60}${nm}${capLine}<br><span class="tr-flag">${t("This tool does not apply ambient correction or the 310.15(C)(1) adjustment for more than three current-carrying conductors.")}</span></div>`; };
  q("#lc-go").onclick = () => {
    const sf = num("#lc-sf"), appVA = num("#lc-app"), heat = num("#lc-heat"), strips = num("#lc-strips"), ac = num("#lc-ac");
    const sa = 1500 * num("#lc-sa"), ld = 1500 * num("#lc-ld"), light = 3 * sf;
    const general = light + sa + ld + appVA;
    const demand = Math.min(general, 10000) + 0.4 * Math.max(general - 10000, 0);
    const mode = sel("#lc-mode");
    let heatVA = 0, heatWhy = t("No electric heat counted");
    if (mode === "space-lt4") { heatVA = 0.65 * heat; heatWhy = t("Electric space heat, fewer than 4 separately controlled units, at 65%"); }
    else if (mode === "space-4") { heatVA = 0.40 * heat; heatWhy = t("Electric space heat, 4 or more separately controlled units, at 40%"); }
    else if (mode === "hp") { heatVA = heat; heatWhy = t("Heat pump with no supplemental heat, at 100%"); }
    else if (mode === "hp-strips") { heatVA = heat + 0.65 * strips; heatWhy = t("Heat-pump compressor at 100% plus supplemental strips at 65%"); }
    const hvac = Math.max(heatVA, ac);
    const hvacWhy = heatVA >= ac ? heatWhy : t("Air conditioning at 100%");
    const total = demand + hvac, amps = total / 240;
    const svc = [100, 110, 125, 150, 175, 200, 225, 250, 300, 350, 400].find(s => s >= amps) || ">400";
    const lcMat = sel("#lc-mat");
    const row12 = (T.table310_12 || {})[String(svc)];
    const matLabel = lcMat === "copper" ? t("Copper") : lcMat === "aluminum" ? t("Aluminum") : t("Copper-clad aluminum (CCA)");
    const conductorLine = row12 ? tf("Service conductor for a {svc} A service in {mat}: {size} (Table 310.12 — CCA reads the aluminum column)", { svc, mat: matLabel, size: lcMat === "copper" ? row12.copper : row12.aluminum }) : t("Over 400 A — size the service conductors from Table 310.16 instead.");
    const cca14 = lcMat === "cca" ? `<br>${t("NEC 2023 adds 240.4(D)(3): 14 AWG copper-clad aluminum is capped at a 10 A breaker.")}` : "";
    const fmt = n => Math.round(n).toLocaleString();
    q("#lc-out").innerHTML = `<div class="tr-result">${tf("Lighting, 3 VA/sq ft: {v} VA", { v: "<b>" + fmt(light) + "</b>" })}<br>${tf("Small-appliance + laundry: {v} VA", { v: "<b>" + fmt(sa + ld) + "</b>" })}<br>${tf("Fastened appliances: {v} VA", { v: "<b>" + fmt(appVA) + "</b>" })}<br>${tf("General load before demand: {v} VA", { v: "<b>" + fmt(general) + "</b>" })}<br>${tf("220.82(B): first 10 kVA at 100% and the remainder at 40%: {v} VA", { v: "<b>" + fmt(demand) + "</b>" })}<br>${tf("220.82(C), larger of heat and cooling — {why}: {v} VA (heat side {heat} VA, cooling {ac} VA; they are not added)", { why: hvacWhy, v: "<b>" + fmt(hvac) + "</b>", heat: fmt(heatVA), ac: fmt(ac) })}<br>${tf("Total: {total} VA = {amps} A at 240 V", { total: "<b>" + fmt(total) + "</b>", amps: amps.toFixed(1) })}<br>${tf("Next standard size in this list: {svc} A", { svc: "<b>" + svc + "</b>" })}<br>${conductorLine}${cca14}<br><span class="tr-flag">${t("Optional method only, for a dwelling on one 120/240 V or 120/208 V set of conductors rated 100 A or more. The other 220.82(C) choices (thermal storage, and a controller that keeps the compressor and the strips from running together) are not separate buttons — pick the matching type above. Confirm against the printed section before the service is ordered.")}</span></div>`; };
}

/* ---------------- Ask the NEC — on-device search over the book's own data ----------------
   The old feature POSTed to /api/ask on a worker that no longer exists, so on
   the GitHub edition the route was stubbed off / dead. This version needs no
   server: it searches the Field Book's 728 pages plus the look-up topics,
   quick answers and guides (data/ask-index.json + the guide modules).
   v2 (2026-11-26, Sanjay): plain-English questions — stopwords dropped, trade
   synonyms and amp values expanded, the best match presented as an answer
   card with its NEC citation, and an honest not-covered gate (prices and
   other non-code topics say so instead of returning junk matches). Book and
   lookup index entries carry no href, so it is built here from the id. */
let ASK_IDX = null, ASK_FULL = false;
function askWithGuides(base) {
  base.forEach(e => { if (!e.h) e.h = e.k === "book" ? "#/code/page/" + e.id : e.k === "lookup" ? "#/code/lookup/" + e.id : "#/ask"; });
  const guide = [];
  TOPICS.forEach(t => guide.push({ k: "guide", id: t.id, t: t.title, r: LANG === "es" ? "Guía de instalación preliminar" : "Rough-In Guide", x: (t.blurb || "") + " " + (t.tags || []).join(" "), tags: t.tags || [], h: "#/howtos/topic/" + t.id }));
  ROUGHIN_PAGES.forEach(p => guide.push({ k: "guide", id: p.id, t: p.title, r: LANG === "es" ? "Curso de instalación preliminar" : "Rough-In Course", x: (p.blurb || "") + " " + (p.tags || []).join(" "), tags: p.tags || [], h: "#/course/page/" + p.id }));
  ANSWERS.concat(ROUGHIN_ANSWERS || []).forEach(a => guide.push({ k: "answer", id: a.id, t: a.title, r: LANG === "es" ? "Respuesta rápida" : "Quick answer", x: a.answer || "", tags: a.tags || [], h: "#/howtos/answer/" + a.id }));
  return base.concat(guide);
}
async function askFetch(name) {
  try { const r = await fetch("data/" + name + "?v=3"); if (r.ok) return await r.json(); } catch (e) {}
  return [];
}
async function ensureAskIdx() {
  if (ASK_IDX) return ASK_IDX;
  // D11: open on the lite index (trimmed text, ~0.5 MB), then swap in the
  // full 2.6 MB index in the background for full-text ranking and snippets.
  let base = [];
  if (LANG === "es") base = await askFetch("ask-index-lite.es.json");
  if (!base.length) base = await askFetch("ask-index-lite.json");
  if (!base.length) { base = await askFetch(LANG === "es" ? "ask-index.es.json" : "ask-index.json"); ASK_FULL = true; }
  ASK_IDX = askWithGuides(base);
  if (!ASK_FULL) (async () => {
    let full = [];
    if (LANG === "es") full = await askFetch("ask-index.es.json");
    if (!full.length) full = await askFetch("ask-index.json");
    if (full.length) { ASK_IDX = askWithGuides(full); ASK_FULL = true; }
  })();
  return ASK_IDX;
}
const ASK_STOP = new Set(("what whats do does did is are was were be been a an the of for to in on at by with from or and as it its this that i you me my your we they them he she his her our their how when where which who why can could should would shall will may might must have has had not no yes if then than so such into over under about there here any all each other more most only own same need needs needed requirement requirements far many much per nec code say says said").split(" "));
const ASK_GENERIC = new Set(("size sized sizing wire wires cable conductor conductors ampacity circuit circuits breaker breakers load loads service panel panels receptacle receptacles outlet outlets plug plugs switch switches disconnect box boxes fill ground grounding neutral conduit pipe raceway").split(" "));
const ASK_OUT = new Set(("cost costs price prices pricing buy buying purchase purchases order orders ordering cheap expensive quote quotes bid bids salary wage wages hire hiring phone email address hours appointment appointments schedule scheduling delivery ship shipping rent rental").split(" "));
const ASK_SYN = {
  wire: ["conductor", "ampacity"], wires: ["conductor", "ampacity"], cable: ["conductor", "raceway"],
  size: ["sizing", "ampacity"], sized: ["sizing"], sizing: ["size", "ampacity"],
  range: ["cooking", "220.55"], stove: ["range", "cooking", "220.55"], oven: ["range", "cooking"], cooktop: ["range", "cooking", "220.55"],
  gfci: ["ground-fault", "ground fault", "210.8"], gfi: ["gfci", "ground-fault"],
  afci: ["arc-fault", "210.12"],
  garage: ["garages", "210.8"], garages: ["garage"],
  bathroom: ["bathrooms", "210.8"], bathrooms: ["bathroom"],
  kitchen: ["countertop", "210.52"], laundry: ["210.8", "dryer"],
  dryer: ["laundry", "220.54"], washer: ["laundry"],
  pool: ["680", "bonding"], spa: ["680"], tub: ["680", "bathtub"],
  ev: ["electric vehicle", "625"], charger: ["625", "electric vehicle"], charging: ["625"],
  smoke: ["detector"], detector: ["smoke alarm"],
  panel: ["panelboard", "service"], breaker: ["overcurrent", "circuit breaker"],
  outlet: ["receptacle"], outlets: ["receptacles", "receptacle"], plug: ["receptacle"],
  apart: ["spacing", "210.52"], spacing: ["apart"],
  disconnect: ["disconnecting"], grounding: ["250", "bonding"], bonding: ["250", "grounding"], ground: ["grounding", "250"],
  neutral: ["grounded conductor"], box: ["314"], fill: ["314.16", "volume"],
  conduit: ["raceway"], pipe: ["conduit", "raceway"],
  motor: ["430"], hvac: ["440", "air conditioning"], condenser: ["440", "disconnect"],
  generator: ["702", "445"], solar: ["690"], pv: ["690"],
  service: ["230"], meter: ["230", "service"], receptacle: ["210.52", "outlet"],
  can: ["recessed", "luminaire"], cans: ["recessed", "luminaire"], recessed: ["luminaire"],
  ufer: ["250.52", "concrete-encased"], rod: ["250.52", "ground rod"], rods: ["250.52"],
  tamper: ["406.12"], clearance: ["110.26", "working space"], working: ["110.26"],
  spider: ["590", "temporary"],
  schedule: ["408.4", "directory"], directory: ["408.4"],
  whip: ["440", "disconnect"], disconnects: ["disconnecting"],
  jumper: ["250", "bonding"],
  island: ["210.52", "countertop"], peninsula: ["210.52", "countertop"],
  vanity: ["210.52", "bathroom"], mirror: ["210.52", "bathroom"]
};
const ASK_SYN_ES = {
  profundidad: ["300.5", "enterrado", "zanja"], zanja: ["300.5", "profundidad", "enterrado"], enterrado: ["300.5", "profundidad"],
  tuberia: ["canalizacion", "conduit"], tubo: ["canalizacion", "conduit"], conducto: ["canalizacion"],
  pastilla: ["interruptor", "breaker", "240.4"], apagador: ["interruptor", "404"],
  contacto: ["tomacorriente", "receptaculo"], enchufe: ["tomacorriente", "receptaculo"], tomacorriente: ["receptaculo", "210.52"],
  tierra: ["puesta a tierra", "250"], neutro: ["conductor puesto a tierra", "200"],
  cable: ["conductor"], alambre: ["conductor"], caja: ["314"], tablero: ["408", "panel"],
  cocina: ["210.52", "210.8"], bano: ["210.8", "210.52"], lavanderia: ["210.8", "secadora"], secadora: ["lavanderia", "210.8"],
  piscina: ["680"], alberca: ["680"], generador: ["445", "702"], planta: ["generador", "445"],
  medidor: ["230", "acometida"], acometida: ["230"], carga: ["220"], voltaje: ["caida", "210.19"],
  humo: ["alarma", "210.12"], ventilador: ["422"], estufa: ["220.55"], calentador: ["422"]
};
const askFold = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "");
function askRank(idx, raw) {
  if (LANG === "es") raw = askFold(raw);
  const q = String(raw || "").toLowerCase().trim();
  if (!q) return { out: false, results: [] };
  const toks = q.replace(/[^a-z0-9.\s]/g, " ").split(/\s+/).filter(Boolean);
  const content = toks.filter(t => !ASK_STOP.has(t) && t.length >= 2);
  const out = content.some(t => ASK_OUT.has(t));
  const refTerm = (q.match(/\d{3}\.\d+/) || [])[0] || (content.length === 1 ? (q.match(/\d{3}/) || [])[0] : null);
  const fullRef = (q.match(/\d{3}\.\d+(?:\.\d+)?(?:\([a-z0-9]+\))*/i) || [])[0] || null;
  const ampM = q.match(/(\d{2,3})\s*-?\s*(?:a|amp|amps|ampere|amperes)\b/);
  const extra = new Set();
  for (const t of content) { (ASK_SYN[t] || []).forEach(s => extra.add(s)); if (LANG === "es") (ASK_SYN_ES[t] || []).forEach(s => extra.add(s)); if (t.endsWith("s")) (ASK_SYN[t.slice(0, -1)] || []).forEach(s => extra.add(s)); }
  if (ampM) { extra.add(ampM[1] + "-amp"); extra.add(ampM[1] + " amp"); extra.add(ampM[1] + " ampere"); extra.add(ampM[1] + "a"); }
  const refHit = (ref, s) => ref === s || (/^\d+(\.\d+)*$/.test(s) && ref.startsWith(s));
  const subjects = content.filter(t => !ASK_GENERIC.has(t) && !/\d/.test(t));
  const variants = t => { const v = [t]; if (t.endsWith("e")) { v.push(t.slice(0, -1) + "ing"); v.push(t.slice(0, -1) + "ed"); } if (t.endsWith("s")) v.push(t.slice(0, -1)); else v.push(t + "s"); return v; };
  const dwellQ = content.some(t => ["garage", "garages", "bathroom", "bathrooms", "kitchen", "laundry", "basement", "bedroom", "bedrooms", "dwelling", "house", "home", "residential"].includes(t))
    && !content.some(t => ["commercial", "restaurant", "store", "shop", "business", "office", "warehouse", "retail"].includes(t));
  const scored = [];
  for (const e of idx) {
    let title = (e.t || "").toLowerCase(), text = (e.x || "").toLowerCase(), ref = String(e.r || "").toLowerCase();
    let tags = (e.tags || []).join(" ").toLowerCase();
    if (LANG === "es") { title = askFold(title); text = askFold(text); tags = askFold(tags); }
    let score = 0, hits = 0, anchored = false;
    if (fullRef && ref === fullRef) { score += 80; anchored = true; }
    else if (refTerm && refHit(ref, refTerm)) { score += 40; anchored = true; }
    if (title.includes(q)) score += 25;
    for (const t of content) {
      let f = false;
      const vs = variants(t);
      if (vs.some(v => title.includes(v))) { score += 10; f = true; anchored = true; }
      if (vs.some(v => tags.includes(v))) { score += 6; f = true; }
      if (refHit(ref, t)) { score += 12; f = true; anchored = true; }
      if (vs.some(v => text.includes(v))) { score += 2; f = true; }
      if (f) hits++;
    }
    if (dwellQ) {
      if (/dwelling|house|residential/.test(title) || /^210\.8\(a\)|^210\.12\(a\)|^210\.52/.test(ref)) score += 8;
      if (title.includes("commercial")) score -= 8;
    }
    for (const s of extra) {
      if (title.includes(s)) score += 6;
      else if (refHit(ref, s)) score += 10;
      else if (text.includes(s)) score += 1;
    }
    const coverage = content.length ? hits / content.length : 0;
    if (coverage === 1 && content.length >= 2) score += 15;
    else if (coverage >= 0.75 && content.length >= 3) score += 8;
    let subjectHit = !subjects.length;
    if (subjects.length) {
      subjectHit = subjects.some(t => title.includes(t) || tags.includes(t) || text.includes(t) || refHit(ref, t)
        || (ASK_SYN[t] || []).some(s => title.includes(s) || text.includes(s) || refHit(ref, s)));
      if (!subjectHit) score = Math.round(score * 0.5);
      else {
        // The subject in the title is the strongest aboutness signal. A
        // compound the question did not name (range HOOD vs range) earns half.
        for (const t of subjects) {
          const v = variants(t).find(x => title.includes(x));
          if (!v) continue;
          const after = title.slice(title.indexOf(v) + v.length).match(/^\s+([a-z]+)/);
          score += (after && !content.includes(after[1])) ? 6 : 12;
          break;
        }
      }
    }
    if (score > 0) scored.push({ e, score, coverage, anchored, subjectHit, hits });
  }
  scored.sort((a, b) => b.score - a.score || b.coverage - a.coverage);
  return { out, results: scored.slice(0, 12) };
}
function askLead(e) {
  const text = String(e.x || "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  if (text.length <= 340) return $esc(text);
  const cut = text.slice(0, 340);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf(" • "));
  if (stop > 180) return $esc(cut.slice(0, stop + 1));
  return $esc(trimAt(text, 320)) + "…";
}
function askSnippet(e, raw) {
  const text = e.x || ""; if (!text) return "";
  const terms = String(raw || "").toLowerCase().split(/\s+/).filter(t => t.length > 2);
  let pos = -1;
  for (const t of terms) { const i = text.toLowerCase().indexOf(t); if (i >= 0 && (pos < 0 || i < pos)) pos = i; }
  if (pos < 0) return $esc(trimAt(text, 150));
  const start = Math.max(0, pos - 60);
  return (start ? "…" : "") + $esc(text.slice(start, pos + 110)) + "…";
}
const KIND_LABEL = { book: "Field Book", lookup: "Look Up", topic: "Look Up", rule: "Sharma Rule", guide: "Guide", answer: "Quick answer" };
async function buildAsk(page) {
  page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Ask the NEC")}</h1>
  <p class="tr-note">${t("Answers come from Sharma's own Field Book — all 728 pages — plus the look-ups, quick answers and guides. It runs on this device; nothing is sent anywhere. Always confirm against the official NEC, the plans and your foreman.")}</p>
  <input class="tr-search" id="ask-q" type="search" placeholder="${t("Try: GFCI bathroom, box fill, 210.52, smoke alarms…")}" autocomplete="off">
  <button class="tr-btn" id="ask-go">${t("Search the book")}</button>
  <div class="tr-chiprow">${(LANG === "es" ? ["GFCI baño", "llenado de caja", "310.16 ampacidad", "ubicación de detectores de humo", "desconectador del servicio", "unión equipotencial de piscina"] : ["GFCI bathroom", "box fill", "310.16 ampacity", "smoke alarm placement", "service disconnect", "pool bonding"]).map(x => `<button class="tr-chip" data-chip="${x}">${x}</button>`).join("")}</div>
  <p class="tr-note"><a href="#/code/2023">${t("See every 2023 change")}</a></p>
  <div id="ask-out"><p class="tr-note">${t("Loading the book index…")}</p></div></div>`);
  const idx = await ensureAskIdx();
  const out = page.el.querySelector("#ask-out");
  if (out) out.innerHTML = `<p class="tr-note">${tf("Ready — {n} pages and answers indexed.", { n: idx.length.toLocaleString() })}</p>`;
  const run = async () => {
    const v = page.el.querySelector("#ask-q").value;
    if (/^\s*(nec\s*)?2023(\s*(change|changes|edition))?\s*$/i.test(v || "")) {
      out.innerHTML = `<a class="tr-answer" href="#/code/2023"><span class="tr-answer__k">${t("Answer — from the Field Book")}</span><span class="tr-answer__t">${t("2023 changes")}</span><span class="tr-answer__x">${t("Every Field Book page where the NEC 2023 rule differs from 2020 — the full list, by chapter.")}</span><span class="tr-answer__go">${t("Open the full page")} ›</span></a>`;
      return;
    }
    const r = askRank(ASK_IDX || idx, v);
    const card = e => `<a class="tr-card" href="${e.h}"><span class="tr-card__t">${$esc(e.t)}</span><span class="tr-card__s">${t(KIND_LABEL[e.k] || e.k)}${e.r ? " · NEC " + $esc(e.r) : ""}</span><span class="tr-card__m">${askSnippet(e, v)}</span></a>`;
    if (r.out) {
      out.innerHTML = `<div class="tr-card"><span class="tr-card__t">${t("Not in the book")}</span><span class="tr-card__s">${t("The Field Book covers code — not prices, buying or scheduling. For that, ask the office. For a code question, try a section number (like 210.52) or different words — this search never guesses.")}</span></div>`;
      return;
    }
    const top = r.results[0];
    const rescued = top && top.subjectHit && top.anchored && top.score >= 20 && top.hits >= 2;
    if (!top || (top.score < 28 && !rescued) || (!top.anchored && top.coverage < 0.75) || (!top.subjectHit && top.coverage < 0.75)) {
      out.innerHTML = `<div class="tr-card"><span class="tr-card__t">${t("No match in the book")}</span><span class="tr-card__s">${t("Try a section number (like 210.52) or different words. If it is not in the book, check the printed NEC or ask your foreman — this search never guesses.")}</span></div>`;
      return;
    }
    const a = top.e, rest = r.results.slice(1).map(s => s.e);
    out.innerHTML = `<a class="tr-answer" href="${a.h}"><span class="tr-answer__k">${t("Answer — from the Field Book")}${a.r ? " · NEC " + $esc(a.r) : ""} · ${t(KIND_LABEL[a.k] || a.k)}</span><span class="tr-answer__t">${$esc(a.t)}</span><span class="tr-answer__x">${askLead(a)}</span><span class="tr-answer__go">${t("Open the full page")} ›</span></a>`
      + (rest.length ? `<div class="tr-sec">${t("Also in the book")}</div>` + rest.map(card).join("") : "");
  };
  page.el.querySelector("#ask-go").onclick = run;
  page.el.querySelector("#ask-q").addEventListener("keydown", (ev) => { if (ev.key === "Enter") run(); });
  page.el.querySelectorAll("[data-chip]").forEach(c => c.onclick = () => { page.el.querySelector("#ask-q").value = c.dataset.chip; run(); });
}

/* ---------------- How-Tos (guide topics, quick answers, diagram lessons, glossary) ---------------- */
const HOWTO_LESSONS = [
  { dir: "overhead", title: "Overhead Service — the Sharma TUG", sub: "Service drop, mast, meter and panel, step by step" },
  { dir: "meter-main-combo", title: "Meter-Main Combo — Underground (TUG)", sub: "The underground service lesson with the Typical Details set" },
  { dir: "stacked", title: "Stacked Combo Lesson", sub: "Stacked meter-main arrangement, worked through" },
  { dir: "subpanel", title: "Subpanel Lesson", sub: "Feeders, grounding and neutrals for subpanels" },
];
function howtosRootHtml() {
  const topics = TOPICS.map(t => `<a class="tr-card" href="#/howtos/topic/${t.id}"><span class="tr-card__t">${$esc(t.title)}</span><span class="tr-card__s">${$esc(t.blurb)}</span></a>`).join("");
  const lessons = HOWTO_LESSONS.map(l => `<a class="tr-card" href="howtos/${l.dir}/${LANG === "es" ? "index.es.html" : ""}"><span class="tr-card__t">${$esc(t(l.title))}</span><span class="tr-card__s">${$esc(t(l.sub))}</span></a>`).join("");
  return `<div class="tr-wrap"><div class="sk-pagehead"><div><h1 class="sk-title">${t("How-Tos")}</h1><p class="sk-note">${t("Cheat sheets, quick answers and worked lessons")}</p></div></div>
  <div class="tr-banner">${$esc(BANNER)}</div>
  <div class="tr-sec">${t("Diagram lessons")}</div>${lessons}
  <div class="tr-sec">${t("Cheat sheets")}</div>${topics}
  <a class="tr-card" href="#/howtos/answers"><span class="tr-card__t">${t("Quick answers")}</span><span class="tr-card__s">${tf("{n} short answers to the questions helpers ask most", { n: ANSWERS.concat(ROUGHIN_ANSWERS || []).length })}</span></a>
  <a class="tr-card" href="#/howtos/glossary"><span class="tr-card__t">${t("Glossary")}</span><span class="tr-card__s">${tf("{n} trade words, defined plain", { n: GLOSSARY.length })}</span></a></div>`;
}
function howtoTopicHtml(id) {
  const t = TOPICS.find(x => x.id === id);
  if (!t) return `<div class="tr-wrap"><h1 class="tr-h1">${t("Topic not found")}</h1></div>`;
  return `<div class="tr-wrap"><h1 class="tr-h1">${$esc(t.title)}</h1><div class="tr-banner">${$esc(BANNER)}</div><div class="tr-body">${blocksHtml(t)}</div></div>`;
}
function answersHtml() {
  const cards = ANSWERS.concat(ROUGHIN_ANSWERS || []).map(a => `<a class="tr-card" href="#/howtos/answer/${a.id}"><span class="tr-card__t">${$esc(a.title)}</span><span class="tr-card__s">${$esc(trimAt(a.answer, 110))}</span></a>`).join("");
  return `<div class="tr-wrap"><h1 class="tr-h1">${t("Quick answers")}</h1><div class="tr-banner">${$esc(BANNER)}</div>${cards}</div>`;
}
function answerHtml(id) {
  const a = ANSWERS.concat(ROUGHIN_ANSWERS || []).find(x => x.id === id);
  if (!a) return `<div class="tr-wrap"><h1 class="tr-h1">${t("Answer not found")}</h1></div>`;
  const topic = TOPICS.find(t => t.id === a.topic);
  return `<div class="tr-wrap"><h1 class="tr-h1">${$esc(a.title)}</h1><div class="tr-banner">${$esc(BANNER)}</div>
  <div class="tr-body"><p class="tr-lead">${$esc(a.answer)}</p></div>
  ${topic ? `<a class="tr-card" href="#/howtos/topic/${topic.id}"><span class="tr-card__t">${t("Read more: ") + $esc(topic.title)}</span><span class="tr-card__s">${$esc(topic.blurb)}</span></a>` : ""}</div>`;
}
function glossaryHtml() {
  const rows = GLOSSARY.map(g => `<div class="tr-card"><span class="tr-card__t">${$esc(g.term)}</span><span class="tr-card__s" style="color:var(--tr-ink)">${$esc(g.def)}</span></div>`).join("");
  return `<div class="tr-wrap"><h1 class="tr-h1">${t("Glossary")}</h1><div class="tr-banner">${$esc(BANNER)}</div>${rows}</div>`;
}

/* ---------------- Quizzes ---------------- */
function normQ(q, src) {
  return {
    q: q.q || q.question || "",
    choices: q.choices || [],
    answer: (q.answer != null ? q.answer : q.answer_index),
    explain: q.explain || q.why || q.explain_plain || "",
    cite: q.cite || q.nec_ref || "",
    figures: Array.isArray(q.figures) ? q.figures : [],
    src,
  };
}
async function quizBank(bank) {
  if (bank.startsWith("mod:")) {
    const m = MODULES.find(x => x.id === bank.slice(4));
    return m ? { title: tf("Module {n} — {title}", { n: m.number, title: m.title }), qs: m.quiz.map(q => normQ(q, "module")), module: m } : null;
  }
  if (bank.startsWith("nh:")) {
    const path = await ensurePath();
    const day = path && path.days.find(d => d.id === bank.slice(3));
    if (!day) return null;
    let qs = [];
    for (const src of day.quiz) {
      if (src.m) {
        const m = MODULES.find(x => x.id === src.m);
        if (m) { const from = src.from || 0; qs = qs.concat(m.quiz.slice(from, src.n != null ? from + src.n : undefined).map(q => normQ(q, "module"))); }
      } else if (src.c) {
        const e = await ensureChapter(src.c);
        if (e) { let pool = e.quiz || []; if (src.a) pool = pool.filter(q => src.a.includes(String(q.article))); qs = qs.concat(pool.slice(0, src.n != null ? src.n : pool.length).map(q => normQ(q, "chapter"))); }
      }
    }
    const ix = path.days.indexOf(day);
    return { title: tf("Week {w} — {title}", { w: day.week, title: day.title }), qs, pathDay: day, nextDay: path.days[ix + 1] || null };
  }
  if (bank === "nec") {
    const top = await ensureTop();
    return { title: t("NEC practice quiz"), qs: ((top.quiz && top.quiz.questions) || []).map(q => normQ(q, "nec")) };
  }
  if (bank.startsWith("ch")) {
    const n = +bank.slice(2);
    const e = await ensureChapter(n);
    return e ? { title: tf("Chapter {n} quiz", { n }), chapter: n, qs: (e.quiz || []).map(q => normQ(q, "chapter")) } : null;
  }
  return null;
}
async function quizzesRootFill(page) {
  await ensureIndex();
  const scores = JSON.parse(localStorage.getItem("training-module-scores") || "{}");
  const mods = MODULES.map(m => {
    const sc = scores[m.id];
    return `<a class="tr-card" href="#/quiz/mod:${m.id}"><span class="tr-card__t">${$esc(m.title)}${sc ? `<span class="tr-pill ${sc.pct >= PASS_PCT ? "tr-pill--ok" : "tr-pill--warn"}">${sc.pct}%</span>` : ""}</span><span class="tr-card__s">${tf("Module {n} · {q} questions · {p}% to pass", { n: m.number, q: m.quiz.length, p: PASS_PCT })}</span></a>`;
  }).join("");
  const top = await ensureTop();
  const necCount = ((top.quiz && top.quiz.questions) || []).length;
  const chaps = NEC.index.map(e => `<a class="tr-card" href="#/quiz/ch${e.book.chapter}"><span class="tr-card__t">${tf("Chapter {n} — {title}", { n: e.book.chapter, title: $esc(e.book.chapter_title) })}</span><span class="tr-card__s">${tf("{n} questions", { n: e._quizCount || 0 })}</span></a>`).join("");
  page.html(`<div class="tr-wrap"><div class="sk-pagehead"><div><h1 class="sk-title">${t("Quizzes")}</h1><p class="sk-note">${t("Practice on this phone — scores save on the device only")}</p><p class="sk-note">${tf("Edition in use: NEC {ed} — in 2023 mode, chapter-quiz answers also show the 2023 change for the section.", { ed: ED() })}</p></div></div>
  <div class="tr-sec">${t("Exam prep — Florida Master Electrician")}</div>
  <a class="tr-card" href="#/exam"><span class="tr-card__t">${t("Timed mocks, weak areas, tab map, speed drill")}</span><span class="tr-card__s">${t("Business 50 questions / 2½ hours · Technical 100 / 5 hours · 75% to pass (DBPR booklet, Feb 2026)")}</span></a>
  <div class="tr-sec">${t("Training modules")}</div>${mods}
  <div class="tr-sec">${t("Code quizzes")}</div>
  <a class="tr-card" href="#/quiz/nec"><span class="tr-card__t">${t("NEC practice quiz")}</span><span class="tr-card__s">${tf("{n} questions from the most-used topics", { n: necCount })}</span></a>
  ${chaps}</div>`);
}
function startQuiz(page, bank) {
  page.html(skel);
  quizBank(bank).then(b => {
    if (!b || !b.qs.length) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Quiz unavailable")}</h1><p class="tr-note">${t("No questions loaded for this quiz.")}</p></div>`); return; }
    const state = { i: 0, score: 0, answered: false };
    const render = () => {
      if (state.i >= b.qs.length) {
        const pct = Math.round(100 * state.score / b.qs.length);
        if (b.module) {
          const scores = JSON.parse(localStorage.getItem("training-module-scores") || "{}");
          scores[b.module.id] = { pct, when: new Date().toISOString() };
          localStorage.setItem("training-module-scores", JSON.stringify(scores));
        }
        if (b.pathDay) {
          const store = JSON.parse(localStorage.getItem("training-path-progress") || "{}");
          store[b.pathDay.id] = { pct, score: state.score, total: b.qs.length, when: new Date().toISOString() };
          localStorage.setItem("training-path-progress", JSON.stringify(store));
        }
        page.html(`<div class="tr-wrap"><h1 class="tr-h1">${$esc(b.title)}</h1>
        <p class="tr-score">${tf("{s} of {n} — {p}%", { s: state.score, n: b.qs.length, p: pct })}</p>
        ${b.module ? `<p class="tr-note">${pct >= PASS_PCT ? t("Passed. Nice work.") : tf("Not yet — {p}% to pass. Review the module and try again.", { p: PASS_PCT })}</p>` : b.pathDay ? `<p class="tr-note">${t("Day complete — the quiz is the proof. Your score is saved in the path.")}</p>` : `<p class="tr-note">${t("Practice only — no pass mark on this one.")}</p>`}
        ${b.pathDay ? `<a class="tr-btn" href="#/path/day/${b.pathDay.id}">${t("Back to this day")}</a>${b.nextDay ? `<a class="tr-btn tr-btn--ghost" href="#/path/day/${b.nextDay.id}">${t("Next day")}</a>` : `<a class="tr-btn tr-btn--ghost" href="#/path">${t("Back to the path")}</a>`}` : `<a class="tr-btn" href="#/quiz/${bank}">${t("Retake the quiz")}</a>
        <a class="tr-btn tr-btn--ghost" href="#/quizzes">${t("All quizzes")}</a>`}</div>`);
        return;
      }
      const q = b.qs[state.i];
      page.html(`<div class="tr-wrap"><p class="tr-note">${tf("Question {i} of {n} · {title}", { i: state.i + 1, n: b.qs.length, title: $esc(b.title) })}</p>
      <h1 class="tr-h1" style="font-size:23px">${$esc(q.q)}</h1>
      ${(q.figures || []).map(figHtml).join("")}
      <div id="qz-choices">${q.choices.map((c, ci) => `<button class="tr-choice" data-ci="${ci}">${$esc(c)}</button>`).join("")}</div>
      <div id="qz-explain"></div></div>`);
      state.answered = false;
      page.el.querySelectorAll("[data-ci]").forEach(btn => btn.onclick = () => {
        if (state.answered) return;
        state.answered = true;
        const ci = +btn.dataset.ci, right = ci === q.answer;
        if (right) state.score++;
        page.el.querySelectorAll("[data-ci]").forEach(x => {
          const xi = +x.dataset.ci;
          if (xi === q.answer) x.classList.add("right");
          else if (xi === ci) x.classList.add("wrong");
          x.disabled = true;
        });
        page.el.querySelector("#qz-explain").innerHTML = `<div class="tr-explain"><b>${right ? t("Correct.") : t("Not quite.")}</b>${q.explain ? `<br>${$esc(q.explain)}` : ""}${q.cite ? `<br><span class="tr-cite">NEC ${$esc(q.cite)}</span>` : ""}</div>
        <button class="tr-btn" id="qz-next">${state.i + 1 >= b.qs.length ? t("See the score") : t("Next question")}</button>`;
        page.el.querySelector("#qz-next").onclick = () => { state.i++; render(); page.el.scrollTop = 0; };
        if (ED() === "2023" && b.chapter && q.cite) {
          ensureChapter(b.chapter).then(ch => {
            if (!ch || !ch.book) return;
            const sec = (ch.book.sections || []).find(s => s.section === q.cite || (s.section || "").startsWith(q.cite + "(") || (s.section || "").startsWith(q.cite + " "));
            if (!sec || !edChanged(sec)) return;
            const host = page.el.querySelector("#qz-explain .tr-explain");
            if (!host) return;
            const note = String(sec.edition_note || "").replace(/^(NEC 2023 CHANGE|CAMBIO NEC 2023)[:\s]*/i, "").split("\n")[0].slice(0, 300);
            const div = document.createElement("div");
            div.className = "tr-ed23";
            div.innerHTML = `<b>${t("NEC 2023 — what changed")}</b><p>${$esc(note)}</p>`;
            host.after(div);
          }).catch(() => {});
        }
      });
    };
    render();
  });
}

/* ---------------- New Hire Path (12 weeks × 5 days, intensive) ----------------
   One hour a day, Mon–Fri: a 30-minute anchor lesson, TWO Field Book topics,
   the depth layers of those pages (why it exists / exam trap / inspection
   fails) on the day screen itself, and a doubled quiz drawn from the module
   and chapter banks. The quiz is the completion proof — a day counts done
   when its quiz is taken; Friday's quiz is cumulative for the week.
   Progress (days, scores, streak) saves on this device only, the same
   pattern as module scores and checklist ticks.
   Data: data/path.json, with data/path.es.json as its full Spanish twin. */
let PATH = null;
async function ensurePath() {
  if (PATH) return PATH;
  let d = null;
  if (LANG === "es") { try { const r = await fetch("data/path.es.json?v=1"); if (r.ok) d = await r.json(); } catch (e) {} }
  if (!d) { try { const r = await fetch("data/path.json?v=1"); if (r.ok) d = await r.json(); } catch (e) {} }
  PATH = d;
  return PATH;
}
const pathProg = () => JSON.parse(localStorage.getItem("training-path-progress") || "{}");
const DOWS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
function pathStreak(days, prog) {
  let last = -1;
  days.forEach((d, i) => { if (prog[d.id]) last = i; });
  if (last < 0) return 0;
  let s = 0;
  for (let i = last; i >= 0 && prog[days[i].id]; i--) s++;
  return s;
}
function lessonTarget(L) {
  if (!L) return null;
  if (L.k === "mod") { const m = MODULES.find(x => x.id === L.id); return m ? { href: "#/course/module/" + m.id, title: tf("Module {n} — {title}", { n: m.number, title: m.title }), kind: t("Training module") } : null; }
  if (L.k === "page") { const p = ROUGHIN_PAGES.find(x => x.id === L.id); return p ? { href: "#/course/page/" + p.id, title: p.title, kind: t("Rough-in page") } : null; }
  if (L.k === "howto") { const tp = TOPICS.find(x => x.id === L.id); return tp ? { href: "#/howtos/topic/" + tp.id, title: tp.title, kind: t("Guide topic") } : null; }
  if (L.k === "lesson") { const l = HOWTO_LESSONS.find(x => x.dir === L.id); return l ? { href: "howtos/" + l.dir + "/" + (LANG === "es" ? "index.es.html" : ""), title: t(l.title), kind: t("Diagram lesson") } : null; }
  if (L.k === "book") { const hit = bookSectionLight(L.id); return hit ? { href: "#/code/page/" + L.id, title: hit.s.title, kind: t("Field Book page") } : null; }
  return null;
}
async function topicTarget(tp) {
  if (tp.k === "page") { const hit = bookSectionLight(tp.id); return hit ? { href: "#/code/page/" + tp.id, title: hit.s.title, sub: "NEC " + (hit.s.section || "") } : null; }
  const [top, v1] = await Promise.all([ensureTop(), ensureV1()]);
  const it = [...((top.lookup && top.lookup.topics) || []), ...(v1.lookup || [])].find(x => x.id === tp.id);
  return it ? { href: "#/code/topic/" + tp.id, title: it.title || it.question || tp.id, sub: it.cite || it.nec_ref || "" } : null;
}
async function pathRootFill(page) {
  const path = await ensurePath();
  if (!path) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("New Hire Path")}</h1><p class="tr-note">${t("The path did not load.")}</p></div>`); return; }
  const prog = pathProg();
  const days = path.days;
  const doneCount = days.filter(d => prog[d.id]).length;
  const cur = days.find(d => !prog[d.id]);
  let html = `<div class="tr-wrap"><div class="sk-pagehead"><div><h1 class="sk-title">${t("New Hire Path")}</h1><p class="sk-note">${t("One hour a day, Monday to Friday: a 30-minute lesson, two Field Book topics, and a doubled quiz. A day counts as done when its quiz is taken — the quiz is the proof.")}</p></div></div>
  <div class="tr-card"><span class="tr-card__t">${tf("{d} of {n} days done", { d: doneCount, n: days.length })}</span><span class="tr-card__s">${tf("Day streak: {s}", { s: pathStreak(days, prog) })}</span><div class="tr-bar"><div class="tr-bar__fill" style="width:${Math.round(100 * doneCount / days.length)}%"></div></div></div>
  ${cur ? `<a class="tr-btn" href="#/path/day/${cur.id}">${tf("Continue — Week {w}, {dow}", { w: cur.week, dow: t(DOWS[cur.dow - 1]) })}</a>` : `<p class="tr-note">${t("Path complete — nice work. Retake any day's quiz to sharpen up.")}</p>`}
  <a class="tr-card" href="#/path/summary"><span class="tr-card__t">${t("Weekly summary")}</span><span class="tr-card__s">${t("Days done and scores, one line per week — show your lead")}</span></a>`;
  for (const ph of path.phases) {
    html += `<div class="tr-sec">${tf("Phase {n} — {name}", { n: ph.n, name: $esc(ph.name) })}</div><p class="tr-note">${$esc(ph.sub)}</p>`;
    for (const w of ph.weeks) {
      html += `<div class="tr-sec" style="font-size:20px">${tf("Week {n}", { n: w })}</div>`;
      html += days.filter(d => d.week === w).map(d => {
        const rec = prog[d.id];
        const pill = rec ? `<span class="tr-pill ${rec.pct >= PASS_PCT ? "tr-pill--ok" : "tr-pill--warn"}">${rec.pct}%</span>` : (cur && d.id === cur.id ? `<span class="tr-pill tr-pill--warn">${t("Today")}</span>` : "");
        return `<a class="tr-card" href="#/path/day/${d.id}"><span class="tr-card__t">${t(DOWS[d.dow - 1])} — ${$esc(d.title)}${pill}</span><span class="tr-card__s">${$esc(d.focus)}</span><span class="tr-card__m">${tf("{n} quiz questions", { n: d.qn })}${d.cum ? " · " + t("Cumulative") : ""}</span></a>`;
      }).join("");
    }
  }
  html += `${wmFooter}</div>`;
  page.html(html);
}
async function pathDayFill(page, id) {
  const path = await ensurePath();
  await ensureIndex();
  const day = path && path.days.find(d => d.id === id);
  if (!day) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Day not found")}</h1></div>`); return; }
  const prog = pathProg();
  const rec = prog[day.id];
  const ix = path.days.indexOf(day);
  const prev = path.days[ix - 1], next = path.days[ix + 1];
  const L = lessonTarget(day.lesson);
  const tps = [];
  for (const tp of day.topics) tps.push(await topicTarget(tp));
  let depth = "";
  for (const depId of day.depth) {
    const hit = await bookSectionFull(depId);
    if (!hit) continue;
    const s = hit.s;
    depth += `<div class="tr-sec" style="font-size:20px">${$esc(s.title)} <span class="tr-cite">NEC ${$esc(s.section || "")}</span></div>
    ${s.why_it_exists ? `<div class="tr-why"><b>${t("Why it exists")}</b>${paras(s.why_it_exists)}</div>` : ""}
    ${listBox("tr-never", t("Inspection fails"), s.inspection_fails)}
    ${s.exam_trap ? `<div class="tr-trap"><b>${t("Exam trap")}</b>${paras(s.exam_trap)}</div>` : ""}
    <a class="tr-btn tr-btn--ghost" href="#/code/page/${s.id}">${t("Open the full page")}</a>`;
  }
  page.html(`<div class="tr-wrap">
  <div class="tr-kicker">${tf("Week {w} · {dow}", { w: day.week, dow: t(DOWS[day.dow - 1]) })}</div>
  <h1 class="tr-h1">${$esc(day.title)}</h1>
  <p class="tr-note">${$esc(day.focus)}</p>
  ${rec ? `<p><span class="tr-pill ${rec.pct >= PASS_PCT ? "tr-pill--ok" : "tr-pill--warn"}">${tf("Done — scored {p}%", { p: rec.pct })}</span></p>` : `<p class="tr-note">${t("Not done yet — take the quiz to complete this day.")}</p>`}
  <div class="tr-sec">${t("Lesson — 30 minutes")}</div>
  ${L ? `<a class="tr-card" href="${L.href}"><span class="tr-card__t">${$esc(L.title)}</span><span class="tr-card__s">${$esc(L.kind)}</span></a>` : ""}
  <div class="tr-sec">${t("Field Book — two topics, 20 minutes")}</div>
  ${tps.filter(Boolean).map(x => `<a class="tr-card" href="${x.href}"><span class="tr-card__t">${$esc(x.title)}</span><span class="tr-card__s">${$esc(x.sub || "")}</span></a>`).join("")}
  <div class="tr-sec">${t("Go deeper — why it exists, exam traps, inspection fails")}</div>
  ${depth}
  <div class="tr-sec">${t("Quiz — the proof, 10 minutes")}</div>
  ${day.cum ? `<p class="tr-note">${t("Friday quiz — cumulative for the whole week.")}</p>` : ""}
  <p class="tr-note">${tf("{n} questions, drawn from the module and chapter banks.", { n: day.qn })}</p>
  <a class="tr-btn" href="#/quiz/nh:${day.id}">${rec ? t("Retake the quiz") : t("Start the quiz")}</a>
  <div class="tr-rowbtns" style="margin-top:14px">
    ${prev ? `<a class="tr-btn tr-btn--ghost" href="#/path/day/${prev.id}">${t("Previous day")}</a>` : "<span style='flex:1'></span>"}
    ${next ? `<a class="tr-btn tr-btn--ghost" href="#/path/day/${next.id}">${t("Next day")}</a>` : "<span style='flex:1'></span>"}
  </div></div>`);
}
async function pathSummaryFill(page) {
  const path = await ensurePath();
  if (!path) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Weekly summary")}</h1><p class="tr-note">${t("The path did not load.")}</p></div>`); return; }
  const prog = pathProg();
  const days = path.days;
  const doneCount = days.filter(d => prog[d.id]).length;
  const scored = days.filter(d => prog[d.id]);
  const avg = scored.length ? Math.round(scored.reduce((a, d) => a + prog[d.id].pct, 0) / scored.length) : null;
  let rows = "";
  for (let w = 1; w <= 12; w++) {
    const wd = days.filter(d => d.week === w);
    const dn = wd.filter(d => prog[d.id]).length;
    const line = wd.map(d => `${t(DOWS[d.dow - 1]).slice(0, 3)} ${prog[d.id] ? prog[d.id].pct + "%" : "—"}`).join(" · ");
    rows += `<div class="tr-card"><span class="tr-card__t">${tf("Week {n}", { n: w })}</span><span class="tr-card__s">${tf("{d} of 5 days done", { d: dn })}</span><span class="tr-card__m">${line}</span></div>`;
  }
  page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Weekly summary")}</h1>
  <p class="tr-note">${t("Progress saves on this phone only — show this screen to your lead or to Sanjay.")}</p>
  <div class="tr-card"><span class="tr-card__t">${tf("{d} of {n} days done", { d: doneCount, n: days.length })}</span><span class="tr-card__s">${tf("Day streak: {s}", { s: pathStreak(days, prog) })}${avg != null ? " · " + tf("Average score: {p}%", { p: avg }) : ""}</span></div>
  ${rows}</div>`);
}

/* ---------------- Exam prep (Mike Holt round 2, D9/D10) ----------------
   Timed mocks on the study-guide banks (Business 690 / Technical 1,040),
   counts and times from the DBPR Candidate Information Booklet (Electrical,
   effective February 2026, Pearson VUE): Business 50 questions / 150 min,
   Technical-Safety (Unlimited) 100 questions / 300 min, open book, 75% to
   pass. Weak-area tracker aggregates every attempt by category. Tab map
   and the lookup-speed drill ride the study guide's tab/speed data. */
let EXAM_BANKS = null, EXAM_TABS = null;
async function ensureExamBanks() {
  if (!EXAM_BANKS) { try { const r = await fetch("data/exam-banks.json?v=1"); if (r.ok) EXAM_BANKS = await r.json(); } catch (e) {} }
  return EXAM_BANKS;
}
async function ensureExamTabs() {
  if (!EXAM_TABS) { try { const r = await fetch("data/exam-tabs.json?v=1"); if (r.ok) EXAM_TABS = await r.json(); } catch (e) {} }
  return EXAM_TABS;
}
const examHistory = () => JSON.parse(localStorage.getItem("exam-history") || "[]");
function examSaveAttempt(a) {
  const h = examHistory(); h.push(a); while (h.length > 50) h.shift();
  localStorage.setItem("exam-history", JSON.stringify(h));
}
function examCatAgg(part) {
  const agg = {};
  for (const a of examHistory()) {
    if (part && a.part !== part) continue;
    for (const [cat, [n, ok]] of Object.entries(a.cats || {})) {
      agg[cat] = agg[cat] || { n: 0, ok: 0, part: a.part };
      agg[cat].n += n; agg[cat].ok += ok;
    }
  }
  return Object.entries(agg).map(([cat, v]) => ({ cat, ...v, pct: v.n ? Math.round(100 * v.ok / v.n) : 0 })).sort((x, y) => x.pct - y.pct);
}
async function examRootFill(page) {
  const B = await ensureExamBanks();
  const agg = examCatAgg();
  const weak = agg.filter(x => x.n >= 5).slice(0, 3);
  const last = examHistory().slice(-1)[0];
  page.html(`<div class="tr-wrap">
  <h1 class="tr-h1">${t("Exam prep — Florida Master Electrician")}</h1>
  <p class="tr-note">${t("Two open-book sections, per the DBPR Candidate Information Booklet (Electrical, effective February 2026, administered by Pearson VUE): Business — 50 scored questions, 2½ hours; Technical/Safety (Unlimited) — 100 scored questions, 5 hours. 75% passes either section. The real exam may add unscored pilot questions.")}</p>
  ${last ? `<p class="tr-note">${tf("Last attempt: {part} — {s} of {n} ({p}%), {when}.", { part: last.part === "tech" ? t("Technical") : t("Business"), s: last.score, n: last.total, p: last.pct, when: new Date(last.when).toLocaleDateString() })}</p>` : ""}
  <a class="tr-card" href="#/exam/mock/tech"><span class="tr-card__t">${t("Technical mock — NEC 2023")}</span><span class="tr-card__s">${tf("{n} questions in the bank · full mock 100 questions / 5 hours, half mock 50 / 2½ hours", { n: B ? B.tech.length : "…" })}</span></a>
  <a class="tr-card" href="#/exam/mock/biz"><span class="tr-card__t">${t("Business & Finance mock")}</span><span class="tr-card__s">${tf("{n} questions in the bank · full mock 50 questions / 2½ hours, half mock 25 / 75 minutes", { n: B ? B.biz.length : "…" })}</span></a>
  <a class="tr-card" href="#/exam/weak"><span class="tr-card__t">${t("Weak areas")}</span><span class="tr-card__s">${weak.length ? tf("Weakest so far: {cats}", { cats: weak.map(w => `${w.cat} (${w.pct}%)`).join(" · ") }) : t("No attempts yet — your per-category scores collect here after a mock or a drill.")}</span></a>
  <a class="tr-card" href="#/exam/tabs"><span class="tr-card__t">${t("Tab map")}</span><span class="tr-card__s">${t("Where every tab goes in the four exam books — NEC 2023, NFPA 72, the Florida Contractors Manual and the OSHA volumes")}</span></a>
  <a class="tr-card" href="#/exam/speed"><span class="tr-card__t">${t("Lookup-speed drill")}</span><span class="tr-card__s">${t("Find the tab, beat the clock — the exam allows 3 minutes a question; this drill trains the find, not the answer")}</span></a>
  ${wmFooter}</div>`);
}
async function examMockSetupFill(page, part) {
  const B = await ensureExamBanks();
  if (!B) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Exam prep")}</h1><p class="tr-note">${t("The question bank did not load.")}</p></div>`); return; }
  const spec = part === "tech" ? { n: 100, min: 300, title: t("Technical mock — NEC 2023") } : { n: 50, min: 150, title: t("Business & Finance mock") };
  page.html(`<div class="tr-wrap">
  <h1 class="tr-h1">${spec.title}</h1>
  <p class="tr-note">${tf("Bank: {n} questions. Exam conditions per the DBPR booklet (Feb 2026): open book, no feedback until the end, 75% to pass. The clock runs from the first question and the mock submits itself at zero.", { n: B[part].length })}</p>
  <a class="tr-card" href="#/exam/run/${part}/full"><span class="tr-card__t">${tf("Full mock — {n} questions, {h} hours", { n: spec.n, h: spec.min / 60 })}</span><span class="tr-card__s">${t("The real shape of the section")}</span></a>
  <a class="tr-card" href="#/exam/run/${part}/half"><span class="tr-card__t">${tf("Half mock — {n} questions, {m} minutes", { n: spec.n / 2, m: spec.min / 2 })}</span><span class="tr-card__s">${t("Same clock pressure, half the sitting")}</span></a>
  ${wmFooter}</div>`);
}
function examSample(pool, n) {
  const a = pool.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a.slice(0, n);
}
async function examRunFill(page, part, size) {
  const B = await ensureExamBanks();
  if (!B) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Exam prep")}</h1><p class="tr-note">${t("The question bank did not load.")}</p></div>`); return; }
  const full = part === "tech" ? { n: 100, min: 300 } : { n: 50, min: 150 };
  const n = size === "full" ? full.n : full.n / 2;
  const totalSec = (size === "full" ? full.min : full.min / 2) * 60;
  const qs = examSample(B[part], n);
  const state = { i: 0, picks: new Array(qs.length).fill(null), left: totalSec, done: false };
  const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  let timer = null;
  const finish = () => {
    if (state.done) return; state.done = true;
    if (timer) clearInterval(timer);
    let score = 0; const cats = {};
    qs.forEach((q, i) => {
      const ok = state.picks[i] === q.answer;
      if (ok) score++;
      cats[q.cat] = cats[q.cat] || [0, 0]; cats[q.cat][0]++; if (ok) cats[q.cat][1]++;
    });
    const pct = Math.round(100 * score / qs.length);
    examSaveAttempt({ part, when: new Date().toISOString(), score, total: qs.length, pct, cats });
    const rows = Object.entries(cats).map(([cat, [cn, ok]]) => ({ cat, cn, ok, pct: Math.round(100 * ok / cn) })).sort((x, y) => x.pct - y.pct);
    page.html(`<div class="tr-wrap">
    <h1 class="tr-h1">${part === "tech" ? t("Technical mock — NEC 2023") : t("Business & Finance mock")}</h1>
    <p class="tr-score">${tf("{s} of {n} — {p}%", { s: score, n: qs.length, p: pct })}</p>
    <p class="tr-note">${pct >= 75 ? t("At or over the booklet's 75% pass line for this section.") : t("Under the booklet's 75% pass line — the weak categories below are the study list.")}</p>
    <div class="tr-sec">${t("By category")}</div>
    ${rows.map(r => `<div class="tr-card"><span class="tr-card__t">${$esc(r.cat)} — ${r.pct}%${r.pct < 70 ? ` <span class="tr-pill tr-pill--warn">${t("Weak")}</span>` : ""}</span><span class="tr-card__s">${tf("{ok} of {n} right", { ok: r.ok, n: r.cn })}</span></div>`).join("")}
    <a class="tr-btn" href="#/exam/drill/${part}">${t("Re-drill my weak categories (20 questions)")}</a>
    <a class="tr-btn tr-btn--ghost" href="#/exam">${t("Exam prep home")}</a></div>`);
  };
  const render = () => {
    const q = qs[state.i];
    page.html(`<div class="tr-wrap">
    <p class="tr-note">${tf("Question {i} of {n} · {left} left · {a} answered", { i: state.i + 1, n: qs.length, left: mmss(state.left), a: state.picks.filter(x => x !== null).length })}${state.left < 300 ? ` · <b class="no-t">${t("Under 5 minutes")}</b>` : ""}</p>
    <p class="tr-note">${$esc(q.cat)}${q.book ? " · " + $esc(q.book) : ""}</p>
    <h1 class="tr-h1" style="font-size:23px">${$esc(q.q)}</h1>
    <div id="qz-choices">${q.options.map((c, ci) => `<button class="tr-choice" data-ci="${ci}" ${state.picks[state.i] === ci ? "style=\"outline:3px solid var(--tr-navy)\"" : ""}>${$esc(c)}</button>`).join("")}</div>
    <div class="tr-rowbtns">
      ${state.i > 0 ? `<button class="tr-btn tr-btn--ghost" id="ex-prev">${t("Previous")}</button>` : "<span style='flex:1'></span>"}
      ${state.i < qs.length - 1 ? `<button class="tr-btn" id="ex-next">${t("Next")}</button>` : `<button class="tr-btn" id="ex-finish">${t("Finish and score")}</button>`}
    </div></div>`);
    page.el.querySelectorAll("[data-ci]").forEach(b => b.onclick = () => { state.picks[state.i] = +b.dataset.ci; render(); });
    const pv = page.el.querySelector("#ex-prev"); if (pv) pv.onclick = () => { state.i--; render(); };
    const nx = page.el.querySelector("#ex-next"); if (nx) nx.onclick = () => { state.i++; render(); };
    const fn = page.el.querySelector("#ex-finish"); if (fn) fn.onclick = finish;
  };
  render();
  timer = setInterval(() => {
    if (!document.contains(page.el)) { clearInterval(timer); return; }
    state.left--;
    if (state.left <= 0) { finish(); return; }
    if (state.left % 15 === 0 || state.left < 300) render();
  }, 1000);
}
async function examDrillFill(page, part) {
  const B = await ensureExamBanks();
  if (!B) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Exam prep")}</h1><p class="tr-note">${t("The question bank did not load.")}</p></div>`); return; }
  const agg = examCatAgg(part);
  const weakCats = agg.filter(x => x.pct < 80).slice(0, 3).map(x => x.cat);
  const pool = weakCats.length ? B[part].filter(q => weakCats.includes(q.cat)) : B[part];
  const qs = examSample(pool, Math.min(20, pool.length));
  const state = { i: 0, score: 0, answered: false };
  const render = () => {
    if (state.i >= qs.length) {
      page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Weak-area drill")}</h1>
      <p class="tr-score">${tf("{s} of {n} — {p}%", { s: state.score, n: qs.length, p: Math.round(100 * state.score / qs.length) })}</p>
      <p class="tr-note">${weakCats.length ? tf("Drilled: {cats}", { cats: weakCats.join(" · ") }) : t("No weak categories on record yet — this drill sampled the whole bank.")}</p>
      <a class="tr-btn" href="#/exam/weak">${t("Weak areas")}</a>
      <a class="tr-btn tr-btn--ghost" href="#/exam">${t("Exam prep home")}</a></div>`);
      return;
    }
    const q = qs[state.i];
    page.html(`<div class="tr-wrap"><p class="tr-note">${tf("Question {i} of {n} · {title}", { i: state.i + 1, n: qs.length, title: t("Weak-area drill") })}</p>
    <p class="tr-note">${$esc(q.cat)}</p>
    <h1 class="tr-h1" style="font-size:23px">${$esc(q.q)}</h1>
    <div id="qz-choices">${q.options.map((c, ci) => `<button class="tr-choice" data-ci="${ci}">${$esc(c)}</button>`).join("")}</div>
    <div id="qz-explain"></div></div>`);
    page.el.querySelectorAll("[data-ci]").forEach(b => b.onclick = () => {
      if (state.answered) return; state.answered = true;
      const pick = +b.dataset.ci, ok = pick === q.answer;
      if (ok) state.score++;
      page.el.querySelector("#qz-explain").innerHTML = `<div class="tr-result">${ok ? `<b class="ok-t">${t("Correct")}</b>` : `<b class="no-t">${t("Not quite")}</b> — ${$esc(q.options[q.answer])}`}<br>${$esc(q.why || "")}${q.cite ? `<br><span class="tr-cite">${$esc(q.cite)}</span>` : ""}<br><button class="tr-btn" id="dr-next">${state.i < qs.length - 1 ? t("Next question") : t("See the score")}</button></div>`;
      page.el.querySelector("#dr-next").onclick = () => { state.i++; state.answered = false; render(); };
    });
  };
  render();
}
async function examWeakFill(page) {
  const agg = examCatAgg();
  page.html(`<div class="tr-wrap">
  <h1 class="tr-h1">${t("Weak areas")}</h1>
  <p class="tr-note">${t("Every mock answer, grouped by the booklet's subject areas and sorted weakest first. Under 70% is flagged. The tracker lives on this device.")}</p>
  ${agg.length ? agg.map(x => `<div class="tr-card"><span class="tr-card__t">${$esc(x.cat)} — ${x.pct}%${x.pct < 70 ? ` <span class="tr-pill tr-pill--warn">${t("Weak")}</span>` : ""}</span><span class="tr-card__s">${tf("{ok} of {n} right · {part}", { ok: x.ok, n: x.n, part: x.part === "tech" ? t("Technical") : t("Business") })}</span></div>`).join("") : `<p class="tr-note">${t("No attempts yet. Run a mock and this page becomes your study list.")}</p>`}
  <a class="tr-btn" href="#/exam/drill/tech">${t("Drill Technical weak areas")}</a>
  <a class="tr-btn tr-btn--ghost" href="#/exam/drill/biz">${t("Drill Business weak areas")}</a>
  ${wmFooter}</div>`);
}
async function examTabsFill(page) {
  const T = await ensureExamTabs();
  if (!T) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Tab map")}</h1><p class="tr-note">${t("The tab map did not load.")}</p></div>`); return; }
  page.html(`<div class="tr-wrap">
  <h1 class="tr-h1">${t("Tab map")}</h1>
  <p class="tr-note">${t("The four open books and where each tab goes. Tab the physical books to this map before the exam — the drill and the mocks assume it.")}</p>
  <div class="tr-field"><label>${t("Book")}</label><select id="tm-book">${T.tabMap.map((b, i) => `<option value="${i}">${$esc(b.book)}</option>`).join("")}</select></div>
  <div id="tm-out"></div>
  ${wmFooter}</div>`);
  const q = (s) => page.el.querySelector(s);
  const render = () => {
    const b = T.tabMap[+q("#tm-book").value];
    q("#tm-out").innerHTML = b.tabs.map(x => `<div class="tr-card"><span class="tr-card__t">${$esc(x.name)}</span><span class="tr-card__s">${tf("{n} bank questions ride this tab", { n: x.count })}</span></div>`).join("");
  };
  q("#tm-book").addEventListener("change", render);
  render();
}
async function examSpeedFill(page) {
  const T = await ensureExamTabs();
  if (!T || !T.speedPool.length) { page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Lookup-speed drill")}</h1><p class="tr-note">${t("The speed pool did not load.")}</p></div>`); return; }
  page.html(`<div class="tr-wrap">
  <h1 class="tr-h1">${t("Lookup-speed drill")}</h1>
  <p class="tr-note">${t("A prompt names a tab and a citation. Start the clock, find it in the tabbed book (or picture exactly where it sits), then tap Found it. The booklet allows 3 minutes a question — train the find to under a minute and the exam pace takes care of itself.")}</p>
  <div id="sp-out"><button class="tr-btn" id="sp-go">${t("Start the drill")}</button></div>
  ${wmFooter}</div>`);
  const q = (s) => page.el.querySelector(s);
  let times = [];
  const next = () => {
    const p = T.speedPool[Math.floor(Math.random() * T.speedPool.length)];
    const t0 = Date.now();
    q("#sp-out").innerHTML = `<div class="tr-card"><span class="tr-card__t">${t("Find:")} ${$esc(p.tab)}</span><span class="tr-card__s">${$esc(p.book)} · ${$esc(p.cite)} · ${$esc(p.cat)}</span></div>
    <p class="tr-score" id="sp-clock">0.0s</p>
    <button class="tr-btn" id="sp-found">${t("Found it")}</button>
    <button class="tr-btn tr-btn--ghost" id="sp-skip">${t("Skip")}</button>`;
    const iv = setInterval(() => { const el = q("#sp-clock"); if (el) el.textContent = ((Date.now() - t0) / 1000).toFixed(1) + "s"; else clearInterval(iv); }, 100);
    q("#sp-found").onclick = () => {
      clearInterval(iv);
      const secs = (Date.now() - t0) / 1000;
      times.push(secs);
      const avg = times.reduce((a, b) => a + b, 0) / times.length;
      q("#sp-out").innerHTML = `<div class="tr-result">${tf("Found in {s}s. Session: {n} finds, average {a}s, best {b}s.", { s: secs.toFixed(1), n: times.length, a: avg.toFixed(1), b: Math.min(...times).toFixed(1) })}<br><button class="tr-btn" id="sp-go">${t("Next prompt")}</button></div>`;
      q("#sp-go").onclick = next;
    };
    q("#sp-skip").onclick = () => { clearInterval(iv); next(); };
  };
  q("#sp-go").onclick = next;
}

/* ---------------- Router on SK.stack ---------------- */
let nav = null, curRoot = null, screenStack = [];
const ROOT_TITLES = { course: "Training", code: "Code Lookup", howtos: "How-Tos", quizzes: "Quizzes", path: "New Hire Path" };
const rootTitle = (r) => t(ROOT_TITLES[r]);
function routeParts() { return (location.hash || "#/course").replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent); }
function topKey() { return screenStack.length ? screenStack[screenStack.length - 1] : curRoot; }
function buildRootContent(page, root) {
  if (root === "course") page.html(courseRootHtml());
  else if (root === "code") { page.html(skel); codeRootFill(page); }
  else if (root === "howtos") page.html(howtosRootHtml());
  else if (root === "quizzes") { page.html(skel); quizzesRootFill(page); }
  else if (root === "path") { page.html(skel); pathRootFill(page); }
}
function buildRoot(page, root) {
  page.setHeader({ lead: LOGO, title: rootTitle(root) });
  buildRootContent(page, root);
  page.refreshable(() => buildRootContent(page, root));
}
function pushScreen(key, title, backHref, backLabel, build) {
  nav.push(key, (p) => {
    p.setHeader({ lead: backBtn(backHref, backLabel), title });
    build(p);
  });
  screenStack.push(key);
}
function buildScreen(page, parts) {
  const [a, b, c] = parts;
  if (a === "course" && b === "page") page.html(coursePageHtml(c));
  else if (a === "course" && b === "module") page.html(courseModuleHtml(c));
  else if (a === "code" && b === "ch") { Promise.all([ensureIndex(), ensureChapter(+c)]).then(() => { page.html(chHtml(+c)); wireC23Toggle(page); wireOffline(page, +c); }); page.html(skel); }
  else if (a === "code" && b === "2023") { page.html(skel); changesFill(page); }
  else if (a === "code" && b === "chlookup") { page.html(skel); chapterLookupFill(page, +c); }
  else if (a === "code" && b === "page") { page.html(skel); bookPageFill(page, c); }
  else if (a === "code" && b === "lookup" && !c) { page.html(skel); lookupListFill(page); }
  else if (a === "code" && b === "lookup" && c) { page.html(skel); lookupFill(page, c); }
  else if (a === "code" && b === "topic") { page.html(skel); topicFill(page, c); }
  else if (a === "code" && b === "rules") { page.html(skel); rulesFill(page); }
  else if (a === "code" && b === "job" && c === "depth") { page.html(skel); depthFill(page); }
  else if (a === "code" && b === "job" && c === "fails") { page.html(skel); failsFill(page); }
  else if (a === "code" && b === "job" && c === "planner") { page.html(skel); plannerFill(page); }
  else if (a === "code" && b === "glossary") { page.html(skel); glossaryFill(page); }
  else if (a === "code" && b === "tools") { page.html(skel); toolsFill(page); }
  else if (a === "code" && b === "checklists") { page.html(skel); checklistsFill(page); }
  else if (a === "code" && b === "checklist") { page.html(skel); checklistFill(page, c); }
  else if (a === "code" && b === "saved") { page.html(skel); savedFill(page); }
  else if (a === "path" && b === "day") { page.html(skel); pathDayFill(page, c); }
  else if (a === "path" && b === "summary") { page.html(skel); pathSummaryFill(page); }
  else if (a === "howtos" && b === "topic") page.html(howtoTopicHtml(c));
  else if (a === "howtos" && b === "answers") page.html(answersHtml());
  else if (a === "howtos" && b === "answer") page.html(answerHtml(c));
  else if (a === "howtos" && b === "glossary") page.html(glossaryHtml());
  else if (a === "quiz") startQuiz(page, b);
  else if (a === "exam" && !b) { page.html(skel); examRootFill(page); }
  else if (a === "exam" && b === "mock") { page.html(skel); examMockSetupFill(page, c); }
  else if (a === "exam" && b === "run") { page.html(skel); examRunFill(page, c, parts[3]); }
  else if (a === "exam" && b === "drill") { page.html(skel); examDrillFill(page, c); }
  else if (a === "exam" && b === "weak") { page.html(skel); examWeakFill(page); }
  else if (a === "exam" && b === "tabs") { page.html(skel); examTabsFill(page); }
  else if (a === "exam" && b === "speed") { page.html(skel); examSpeedFill(page); }
  else page.html(`<div class="tr-wrap"><h1 class="tr-h1">${t("Not found")}</h1></div>`);
}
function screenMeta(parts) {
  const [a, b] = parts;
  if (a === "ask") return { title: t("Ask the NEC"), back: "#/" + (curRoot || "course"), label: t("Back") };
  if (a === "quiz") return { title: t("Quiz"), back: "#/quizzes", label: t("Quizzes") };
  if (a === "exam") return { title: t("Exam prep"), back: "#/quizzes", label: t("Quizzes") };
  if (a === "course") return { title: b === "module" ? t("Module") : t("Rough-In"), back: "#/course", label: t("Course") };
  if (a === "code") return { title: t("Code Lookup"), back: "#/code", label: t("Code") };
  if (a === "howtos") return { title: t("How-Tos"), back: "#/howtos", label: t("How-Tos") };
  if (a === "path") return { title: t("New Hire Path"), back: "#/path", label: t("Path") };
  return { title: t("Training"), back: "#/course", label: t("Back") };
}
function applyRoute() {
  if (!nav) return;
  const parts = routeParts();
  const first = parts[0];
  if (first === "ask" || first === "quiz" || first === "exam") {
    if (!curRoot) { curRoot = "course"; nav.root("course", (p) => buildRoot(p, "course")); }
    const key = parts.join("/");
    if (topKey() !== key) { const m = screenMeta(parts); pushScreen(key, m.title, m.back, m.label, (p) => { if (first === "ask") buildAsk(p); else if (first === "exam") buildScreen(p, parts); else startQuiz(p, parts[1]); }); }
    return;
  }
  const root = ["course", "code", "howtos", "quizzes", "path"].includes(first) ? first : "course";
  if (root !== curRoot) {
    curRoot = root;
    nav.root(root, (p) => buildRoot(p, root));
    screenStack = [];
  }
  if (parts.length <= 1) {
    if (screenStack.length) { nav.popTo(0); screenStack = []; }
    return;
  }
  const key = parts.join("/");
  if (topKey() === key) return;
  const ix = screenStack.indexOf(key);
  if (ix >= 0) { nav.popTo(ix + 1); screenStack = screenStack.slice(0, ix + 1); return; }
  const m = screenMeta(parts);
  pushScreen(key, m.title, m.back, m.label, (p) => buildScreen(p, parts));
}
function boot() {
  if (!window.SK || !SK.stack) { setTimeout(boot, 60); return; }
  nav = SK.stack("#app", { lead: LOGO, title: t("Training") });
  const ap = document.getElementById("appearance");
  if (ap && SK.scheme) SK.scheme.mountToggle(ap);
  if (!location.hash) history.replaceState(null, "", "#/course");
  applyRoute();
}
window.addEventListener("hashchange", applyRoute);
boot();
