// View renderers for DealScout: the deal list and the per-deal detail page.
// All rendering is plain DOM strings; no network calls, no external assets.

import { CHECKED_LABEL, DEALS, discountPct, money } from './data.js';

export function verdictClass(verdict) {
  if (verdict === 'NEW LOW') return 'badge-new';
  if (verdict === 'STRONG PRICE') return 'badge-strong';
  return 'badge-routine';
}

export function verdictLabel(verdict) {
  if (verdict === 'NEW LOW') return 'NEW LOW';
  if (verdict === 'STRONG PRICE') return 'STRONG PRICE';
  return 'ROUTINE SALE';
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return (
    '<article class="card" data-id="' + escapeHtml(deal.id) + '">' +
    '<span class="badge ' + verdictClass(deal.verdict) + '">' + verdictLabel(deal.verdict) + '</span>' +
    '<h3><a href="#/deal/' + escapeHtml(deal.id) + '">' + escapeHtml(deal.name) + '</a></h3>' +
    '<p class="meta"><b>' + escapeHtml(deal.store) + '</b> &middot; ' + escapeHtml(deal.category) + '</p>' +
    '<p class="prices"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual">' + money(deal.usual) + '</span>' +
    '<span class="off">' + pct + '% off</span></p>' +
    '<p class="meta">Source: ' + escapeHtml(deal.source) + '</p>' +
    '<a class="shop-link" href="' + escapeHtml(deal.link) + '" target="_blank" rel="noopener">Shop at ' + escapeHtml(deal.store) + ' &rsaquo;</a>' +
    '<p class="checked">Checked ' + CHECKED_LABEL + '</p>' +
    '</article>'
  );
}

export function renderList(deals) {
  if (deals.length === 0) {
    return '<div class="empty"><p><strong>No deals match those filters.</strong></p>' +
      '<p>Try a different search word, category, store or discount level.</p></div>';
  }
  return '<div class="grid">' + deals.map(dealCard).join('') + '</div>';
}

export function renderDetail(deal) {
  const pct = discountPct(deal);
  const saved = deal.usual - deal.sale;
  return (
    '<div class="detail">' +
    '<a class="back" href="#/">&larr; Back to all deals</a>' +
    '<span class="badge ' + verdictClass(deal.verdict) + '">' + verdictLabel(deal.verdict) + '</span>' +
    '<h1>' + escapeHtml(deal.name) + '</h1>' +
    '<p class="meta"><b>' + escapeHtml(deal.store) + '</b> &middot; ' + escapeHtml(deal.category) + '</p>' +
    '<p class="prices"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual">usually ' + money(deal.usual) + '</span>' +
    '<span class="off">' + pct + '% off &middot; save ' + money(saved) + '</span></p>' +
    '<table class="facts">' +
    '<tr><th>Store</th><td>' + escapeHtml(deal.store) + '</td></tr>' +
    '<tr><th>Sale price</th><td>' + money(deal.sale) + '</td></tr>' +
    '<tr><th>Usual price</th><td>' + money(deal.usual) + '</td></tr>' +
    '<tr><th>Discount</th><td>' + pct + '% off (' + money(saved) + ' saved)</td></tr>' +
    '<tr><th>Price checked</th><td>' + CHECKED_LABEL + '</td></tr>' +
    '<tr><th>Source</th><td>' + escapeHtml(deal.source) + '</td></tr>' +
    '<tr><th>Verdict</th><td>' + verdictLabel(deal.verdict) + '</td></tr>' +
    '</table>' +
    '<div class="evidence"><strong>Why this verdict?</strong> ' + escapeHtml(deal.evidence) + '</div>' +
    '<p><a class="shop-link" href="' + escapeHtml(deal.link) + '" target="_blank" rel="noopener">Shop this deal at ' + escapeHtml(deal.store) + ' &rsaquo;</a></p>' +
    '<p class="checked">Prices were checked on ' + CHECKED_LABEL + ' and may have changed since. ' +
    'Always confirm the price at the store before you pay.</p>' +
    '</div>'
  );
}

export function findDeal(id) {
  return DEALS.find((d) => d.id === id) || null;
}
