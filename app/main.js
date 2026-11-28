// Bargain Beacon's router and wiring: two hash routes, one list that re-renders when
// any control changes.
//
//   #/            the deal board, with search, category, store, discount and sort controls
//   #/deal/<id>   one deal, with its price check and cross-store comparison
//
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { CATEGORIES, CHECKED_AT, deals } from "./deals.js";
import { checkedText, escapeHtml } from "./format.js";
import { dealRows, statsBar } from "./cards.js";
import { dealPage, missingPage } from "./detail.js";
import { applyFilters, readHashQuery, state, storeList } from "./filters.js";

const app = document.getElementById("app");

function controlsHtml() {
  const categories = ["All", ...CATEGORIES]
    .map(
      (c) =>
        `<button type="button" class="chip${state.category === c ? " active" : ""}" data-category="${escapeHtml(c)}">${escapeHtml(c)}</button>`,
    )
    .join("");
  const stores = ["All", ...storeList()]
    .map((s) => `<option value="${escapeHtml(s)}"${state.store === s ? " selected" : ""}>${escapeHtml(s)}</option>`)
    .join("");
  return `<section class="controls" aria-label="Find deals">
  <p class="search-row"><label>Search <input id="search" type="search" placeholder="Try “headphones” or “TV”" value="${escapeHtml(state.query)}"></label></p>
  <p class="chips" role="group" aria-label="Category">${categories}</p>
  <p class="filters-row">
    <label>Store <select id="store">${stores}</select></label>
    <label>At least <select id="minoff">
      <option value="0"${state.minOff === 0 ? " selected" : ""}>any discount</option>
      <option value="25"${state.minOff === 25 ? " selected" : ""}>25% off</option>
      <option value="40"${state.minOff === 40 ? " selected" : ""}>40% off</option>
      <option value="50"${state.minOff === 50 ? " selected" : ""}>50% off</option>
    </select></label>
    <label>Sort by <select id="sort">
      <option value="verdict"${state.sort === "verdict" ? " selected" : ""}>best deals first</option>
      <option value="discount"${state.sort === "discount" ? " selected" : ""}>biggest discount</option>
      <option value="price-asc"${state.sort === "price-asc" ? " selected" : ""}>lowest price</option>
      <option value="price-desc"${state.sort === "price-desc" ? " selected" : ""}>highest price</option>
    </select></label>
    <label class="lows"><input id="lows" type="checkbox"${state.newLowsOnly ? " checked" : ""}> New lows only</label>
  </p>
</section>`;
}

function listHtml() {
  const shown = applyFilters();
  return `<h1>Black Friday deals worth your money</h1>
<p class="lede">Every price below was checked on ${escapeHtml(checkedText(CHECKED_AT))} in a deals source that names the store. The verdict on each deal says whether it is really a deal — and why.</p>
${controlsHtml()}
${statsBar(shown)}
<p class="count" aria-live="polite">Showing ${shown.length} of ${deals.length} deals</p>
<ul class="grid">${dealRows(shown)}</ul>
<section class="method">
  <h2>How we check a deal</h2>
  <p>We read the price at the store or in a deals source that names the store, on the morning of 28 November 2026, and we write down when and where. <strong>NEW LOW</strong> means the lowest price the sources have tracked for that product. <strong>STRONG DEAL</strong> is a deep cut on a product worth buying. <strong>SOLID DEAL</strong> is a fair saving. <strong>ROUTINE SALE</strong> is a small cut we would not chase. Prices move fast on Black Friday — the store page is the final word.</p>
</section>`;
}

function renderList() {
  app.innerHTML = listHtml();
  const search = document.getElementById("search");
  search.addEventListener("input", () => {
    state.query = search.value;
    refreshGrid();
  });
  app.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.category;
      renderList();
    });
  });
  document.getElementById("store").addEventListener("change", (event) => {
    state.store = event.target.value;
    renderList();
  });
  document.getElementById("minoff").addEventListener("change", (event) => {
    state.minOff = Number(event.target.value);
    renderList();
  });
  document.getElementById("sort").addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderList();
  });
  document.getElementById("lows").addEventListener("change", (event) => {
    state.newLowsOnly = event.target.checked;
    renderList();
  });
}

function refreshGrid() {
  const shown = applyFilters();
  const grid = app.querySelector(".grid");
  const count = app.querySelector(".count");
  const stats = app.querySelector(".stats");
  if (grid) grid.innerHTML = dealRows(shown);
  if (count) count.textContent = `Showing ${shown.length} of ${deals.length} deals`;
  if (stats) stats.outerHTML = statsBar(shown);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Bargain Beacon`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    const q = readHashQuery();
    if (q !== "") state.query = q;
    document.title = "Bargain Beacon — Black Friday deals, checked";
    renderList();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
