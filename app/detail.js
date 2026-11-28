// The deal detail page: everything a shopper needs to act — the price math, the
// verdict and its evidence, the check time and source, and the same product's verified
// price at other stores, so the store link is never the only option on the page.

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

function compareTable(deal) {
  const rows = [{ store: deal.store, price: deal.price, here: true }, ...(deal.alsoAt ?? [])]
    .slice()
    .sort((a, b) => a.price - b.price);
  const body = rows
    .map(
      (row) => `<tr${row.here ? ' class="here"' : ""}><td>${escapeHtml(row.store)}${row.here ? " (this deal)" : ""}</td><td>${escapeHtml(usd(row.price) + (deal.per ?? ""))}</td><td>${row.price === rows[0].price ? "Lowest" : `+${escapeHtml(usd(row.price - rows[0].price))}`}</td></tr>`,
    )
    .join("");
  return `<h2>Same product, other stores</h2>
<p>Verified prices for the same product, checked the same morning. The cheapest row wins.</p>
<table class="compare"><thead><tr><th>Store</th><th>Price</th><th>vs lowest</th></tr></thead><tbody>${body}</tbody></table>`;
}

export function dealPage(deal) {
  const off = percentOff(deal);
  const saved = savedAmount(deal);
  const compare = deal.alsoAt && deal.alsoAt.length > 0 ? compareTable(deal) : "";
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p><span class="verdict ${verdictClass(deal.verdict)}">${escapeHtml(deal.verdict)}</span>
  <span class="off">-${off}%</span></p>
  <h1>${escapeHtml(deal.title)}</h1>
  <p class="store">${escapeHtml(deal.store)} &middot; ${escapeHtml(deal.category)}</p>
  <p class="price big"><strong>${escapeHtml(priceText(deal))}</strong> <s>${escapeHtml(wasText(deal))}</s></p>
  <p class="save">You save ${escapeHtml(usd(saved))}${deal.per ? " a month" : ""} (${off}% off the usual price)</p>
  <h2>Is it really a deal?</h2>
  <p>${escapeHtml(deal.evidence)}</p>
  <dl class="facts">
    <dt>Store</dt><dd>${escapeHtml(deal.store)}</dd>
    <dt>Category</dt><dd>${escapeHtml(deal.category)}</dd>
    <dt>Sale price</dt><dd>${escapeHtml(priceText(deal))}</dd>
    <dt>Usual price</dt><dd>${escapeHtml(wasText(deal))}</dd>
    <dt>Checked</dt><dd>${escapeHtml(checkedText(deal.checked))}</dd>
    <dt>Read in</dt><dd>${escapeHtml(deal.source)}</dd>
  </dl>
  ${compare}
  <p class="actions"><a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a></p>
  <p class="note">Prices change fast on Black Friday — the store's page is the final word. This price was read on ${escapeHtml(checkedText(deal.checked))} in the source above.</p>
</article>`;
}

export function missingPage() {
  return `<h1>Not found</h1>
<p>There is no deal at this address.</p>
<p><a href="#/">See all deals</a></p>`;
}
