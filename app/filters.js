// Search, filter and sort: the working controls of the finder. Every control re-runs
// over deals.js in the browser, so the list a shopper sees is always the filtered one.
// State lives in one plain object; renderList applies it in one pass.

import { percentOff } from "./format.js";
import { deals, VERDICT_RANK } from "./deals.js";

export const state = {
  query: "",
  category: "All",
  store: "All",
  minOff: 0,
  newLowsOnly: false,
  sort: "verdict",
};

export function storeList() {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function applyFilters() {
  const q = state.query.trim().toLowerCase();
  let shown = deals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (percentOff(d) < state.minOff) return false;
    if (state.newLowsOnly && d.verdict !== "NEW LOW") return false;
    if (q !== "" && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  const byDiscount = (a, b) => percentOff(b) - percentOff(a) || a.price - b.price;
  const byPrice = (a, b) => a.price - b.price;
  const byPriceDesc = (a, b) => b.price - a.price;
  const byVerdict = (a, b) =>
    VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || byDiscount(a, b);
  if (state.sort === "discount") shown.sort(byDiscount);
  else if (state.sort === "price-asc") shown.sort(byPrice);
  else if (state.sort === "price-desc") shown.sort(byPriceDesc);
  else shown.sort(byVerdict);
  return shown;
}

export function readHashQuery() {
  const params = new URLSearchParams(location.hash.replace(/^#\/?\?/, ""));
  return params.get("q") ?? "";
}
