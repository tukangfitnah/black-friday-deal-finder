// Deal Scout wiring: search, category chips, store / discount / verdict
// filters, sorting, and the summary line. The initial state comes from the
// URL query (?q=, ?category=, ?store=, ?min=, ?verdict=, ?sort=) so any view
// can be linked to directly.

import { DEALS, CHECKED_AT } from "./deals.js";
import { money, discountPct, saved } from "./format.js";
import { verdictRank } from "./verdict.js";
import { renderGrid, renderChips } from "./render.js";

const $ = (id) => document.getElementById(id);

const CATEGORIES = [...new Set(DEALS.map((d) => d.category))].sort();
const STORES = [...new Set(DEALS.map((d) => d.store))].sort();

const state = {
  q: "",
  category: "All",
  store: "All",
  min: 0,
  verdict: "any",
  sort: "best",
};

const SORTS = {
  best: (a, b) => verdictRank(b) - verdictRank(a) || discountPct(b) - discountPct(a) || saved(b) - saved(a),
  discount: (a, b) => discountPct(b) - discountPct(a) || saved(b) - saved(a),
  saved: (a, b) => saved(b) - saved(a) || discountPct(b) - discountPct(a),
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
};

function applyFilters() {
  const q = state.q.trim().toLowerCase();
  return DEALS.filter((d) => {
    if (q && !(d.title.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))) return false;
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.min) return false;
    if (state.verdict !== "any" && d.verdict !== state.verdict) return false;
    return true;
  }).sort(SORTS[state.sort] ?? SORTS.best);
}

function render() {
  const list = applyFilters();
  renderGrid($("grid"), list);
  const focusedCat = document.activeElement?.dataset?.cat ?? null;
  renderChips($("chips"), CATEGORIES, state.category);
  if (focusedCat) document.querySelector(`#chips [data-cat="${focusedCat}"]`)?.focus();
  const totalSaved = list.reduce((s, d) => s + saved(d), 0);
  $("summary").textContent =
    `Showing ${list.length} of ${DEALS.length} deals · ${money(totalSaved)} total savings on this page`;
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.category !== "All") params.set("category", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.min) params.set("min", String(state.min));
  if (state.verdict !== "any") params.set("verdict", state.verdict);
  if (state.sort !== "best") params.set("sort", state.sort);
  const qs = params.toString();
  history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
}

function fillSelect(el, options, current) {
  el.innerHTML = options.map((o) => `<option value="${o.value}"${o.value === current ? " selected" : ""}>${o.label}</option>`).join("");
}

function readParams() {
  const p = new URLSearchParams(location.search);
  state.q = p.get("q") ?? "";
  const cat = p.get("category");
  if (cat && (cat === "All" || CATEGORIES.includes(cat))) state.category = cat;
  const store = p.get("store");
  if (store && (store === "All" || STORES.includes(store))) state.store = store;
  const min = Number(p.get("min"));
  if ([0, 25, 40, 50].includes(min)) state.min = min;
  const verdict = p.get("verdict");
  if (["any", "new-low", "strong", "good", "fair"].includes(verdict)) state.verdict = verdict;
  const sort = p.get("sort");
  if (sort && SORTS[sort]) state.sort = sort;
}

function init() {
  readParams();
  $("search").value = state.q;
  fillSelect($("store"), [{ value: "All", label: "All stores" }, ...STORES.map((s) => ({ value: s, label: s }))], state.store);
  fillSelect(
    $("min"),
    [
      { value: "0", label: "Any discount" },
      { value: "25", label: "25% off or more" },
      { value: "40", label: "40% off or more" },
      { value: "50", label: "50% off or more" },
    ],
    String(state.min),
  );
  fillSelect(
    $("verdict"),
    [
      { value: "any", label: "Any verdict" },
      { value: "new-low", label: "New lows only" },
      { value: "strong", label: "Strong deals" },
      { value: "good", label: "Good deals" },
      { value: "fair", label: "Fair deals" },
    ],
    state.verdict,
  );
  fillSelect(
    $("sort"),
    [
      { value: "best", label: "Best deals first" },
      { value: "discount", label: "Biggest % off" },
      { value: "saved", label: "Biggest $ saved" },
      { value: "low", label: "Lowest price" },
      { value: "high", label: "Highest price" },
    ],
    state.sort,
  );
  $("checked-at").textContent = new Date(CHECKED_AT).toUTCString().replace(" GMT", " UTC");
  $("search").addEventListener("input", (e) => { state.q = e.target.value; render(); });
  $("store").addEventListener("change", (e) => { state.store = e.target.value; render(); });
  $("min").addEventListener("change", (e) => { state.min = Number(e.target.value); render(); });
  $("verdict").addEventListener("change", (e) => { state.verdict = e.target.value; render(); });
  $("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("chips").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-cat]");
    if (!chip) return;
    state.category = chip.dataset.cat;
    render();
  });
  $("reset").addEventListener("click", () => {
    state.q = ""; state.category = "All"; state.store = "All"; state.min = 0; state.verdict = "any"; state.sort = "best";
    $("search").value = "";
    $("store").value = "All"; $("min").value = "0"; $("verdict").value = "any"; $("sort").value = "best";
    render();
  });
  render();
}

init();
