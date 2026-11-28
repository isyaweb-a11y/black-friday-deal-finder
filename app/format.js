// Small formatting helpers for Bargain Beacon: money, discounts, check times, escaping.
// Nothing here touches the network; every value it formats comes from deals.js.

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function usd(amount) {
  const text = amount.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `$${text}`;
}

export function priceText(deal) {
  return usd(deal.price) + (deal.per ?? "");
}

export function wasText(deal) {
  return usd(deal.was) + (deal.per ?? "");
}

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedAmount(deal) {
  return deal.was - deal.price;
}

export function checkedText(iso) {
  const date = new Date(iso);
  const day = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  const time = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  });
  return `${day}, ${time} UTC`;
}

export function verdictClass(verdict) {
  return verdict.toLowerCase().replace(/ /g, "-");
}
