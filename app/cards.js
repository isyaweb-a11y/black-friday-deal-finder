// Deal cards: the grid a shopper scans first. Each card shows the product, store,
// sale price, usual price, discount, verdict, check time and source, and a link out
// to the store. Cards are built from deals.js only — no network, no images.

import {
  escapeHtml,
  priceText,
  wasText,
  percentOff,
  savedAmount,
  usd,
  checkedText,
  verdictClass,
} from "./format.js";

export function dealCard(deal) {
  const off = percentOff(deal);
  const saved = savedAmount(deal);
  return `<article class="card">
  <div class="card-top">
    <span class="verdict ${verdictClass(deal.verdict)}">${escapeHtml(deal.verdict)}</span>
    <span class="off">-${off}%</span>
  </div>
  <h3><a href="#/deal/${encodeURIComponent(deal.id)}">${escapeHtml(deal.title)}</a></h3>
  <p class="store">${escapeHtml(deal.store)} &middot; ${escapeHtml(deal.category)}</p>
  <p class="price"><strong>${escapeHtml(priceText(deal))}</strong> <s>${escapeHtml(wasText(deal))}</s></p>
  <p class="save">You save ${escapeHtml(usd(saved))}${deal.per ? " a month" : ""}</p>
  <p class="evidence">${escapeHtml(deal.evidence)}</p>
  <p class="meta">Checked ${escapeHtml(checkedText(deal.checked))} &middot; ${escapeHtml(deal.source)}</p>
  <p class="actions"><a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a>
  <a class="details-link" href="#/deal/${encodeURIComponent(deal.id)}">Details</a></p>
</article>`;
}

export function dealRows(list) {
  if (list.length === 0) {
    return '<li class="empty">No deal matches those filters. Try clearing the search or picking another category.</li>';
  }
  return list.map((deal) => `<li>${dealCard(deal)}</li>`).join("");
}

export function statsBar(list) {
  const stores = new Set(list.map((d) => d.store)).size;
  const best = list.reduce((top, d) => (percentOff(d) > percentOff(top) ? d : top), list[0]);
  const average = Math.round(list.reduce((sum, d) => sum + percentOff(d), 0) / list.length);
  const lows = list.filter((d) => d.verdict === "NEW LOW").length;
  return `<p class="stats"><strong>${list.length}</strong> deals &middot; <strong>${stores}</strong> stores &middot; average <strong>${average}% off</strong> &middot; best <strong>-${percentOff(best)}%</strong> (${escapeHtml(best.title)}) &middot; <strong>${lows}</strong> new lows</p>`;
}
