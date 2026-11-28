// Renders the deal grid and the category chips. Pure string building: no
// framework, no network, just the deals data and the current filter state.

import { money, discountPct, saved, checkedLabel } from "./format.js";
import { verdictOf } from "./verdict.js";

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function storeClass(store) {
  return "store-" + store.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function cardHtml(deal) {
  const v = verdictOf(deal);
  const pct = discountPct(deal);
  const also = (deal.also ?? [])
    .map((a) => `<a class="also-link" href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.store)} ${money(a.price)}</a>`)
    .join(" · ");
  const note = deal.note ? `<p class="deal-note">${esc(deal.note)}</p>` : "";
  return `<article class="card" data-id="${esc(deal.id)}">
    <div class="card-top">
      <span class="store ${storeClass(deal.store)}">${esc(deal.store)}</span>
      <span class="cat">${esc(deal.category)}</span>
      <span class="pill ${v.cls}">${v.label}</span>
    </div>
    <h3 class="deal-title">${esc(deal.title)}</h3>
    <div class="price-row">
      <span class="sale">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">−${pct}%</span>
    </div>
    <p class="save-line">You save ${money(saved(deal))}</p>
    <p class="evidence">${esc(deal.evidence)}</p>
    ${note}
    ${also ? `<p class="also">Also at ${also}</p>` : ""}
    <a class="cta" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
    <p class="meta">Checked ${checkedLabel(deal.checked)} · Source: ${esc(deal.source)}</p>
  </article>`;
}

export function renderGrid(grid, deals) {
  if (deals.length === 0) {
    grid.innerHTML = `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
    return;
  }
  grid.innerHTML = deals.map(cardHtml).join("");
}

export function renderChips(wrap, categories, active) {
  const all = ["All", ...categories];
  wrap.innerHTML = all
    .map((c) => `<button type="button" class="chip${c === active ? " active" : ""}" data-cat="${esc(c)}" aria-pressed="${c === active}">${esc(c)}</button>`)
    .join("");
}
