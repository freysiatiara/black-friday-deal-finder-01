// DealScout app wiring: header stats, search, filters, sorting and hash routing.
// No network calls: every deal lives in data.js and is rendered locally.

import { CATEGORIES, CHECKED_LABEL, DEALS, STORES, discountPct } from './data.js';
import { findDeal, renderDetail, renderList } from './views.js';

const listEl = document.getElementById('deal-list');
const countEl = document.getElementById('result-count');
const searchEl = document.getElementById('search');
const categoryEl = document.getElementById('category');
const storeEl = document.getElementById('store');
const discountEl = document.getElementById('min-discount');
const sortEl = document.getElementById('sort');
const statsEl = document.getElementById('stats');

function fillSelect(select, options, allLabel) {
  const first = document.createElement('option');
  first.value = '';
  first.textContent = allLabel;
  select.appendChild(first);
  for (const option of options) {
    const el = document.createElement('option');
    el.value = option;
    el.textContent = option;
    select.appendChild(el);
  }
}

function renderStats() {
  const total = DEALS.length;
  const avg = Math.round(DEALS.reduce((sum, d) => sum + discountPct(d), 0) / total);
  const lows = DEALS.filter((d) => d.verdict === 'NEW LOW').length;
  statsEl.innerHTML =
    '<div class="stat"><b>' + total + '</b><span>verified deals</span></div>' +
    '<div class="stat"><b>' + avg + '%</b><span>average discount</span></div>' +
    '<div class="stat"><b>' + lows + '</b><span>all-time lows</span></div>' +
    '<div class="stat"><b>' + CATEGORIES.length + '</b><span>categories</span></div>';
}

function applyFilters() {
  const query = searchEl.value.trim().toLowerCase();
  const category = categoryEl.value;
  const store = storeEl.value;
  const minDiscount = Number(discountEl.value || 0);
  const sort = sortEl.value;

  let shown = DEALS.filter((deal) => {
    if (query && !deal.name.toLowerCase().includes(query)) return false;
    if (category && deal.category !== category) return false;
    if (store && deal.store !== store) return false;
    if (discountPct(deal) < minDiscount) return false;
    return true;
  });

  if (sort === 'discount') {
    shown = [...shown].sort((a, b) => discountPct(b) - discountPct(a));
  } else if (sort === 'price') {
    shown = [...shown].sort((a, b) => a.sale - b.sale);
  } else if (sort === 'newlow') {
    const rank = { 'NEW LOW': 0, 'STRONG PRICE': 1, 'ROUTINE SALE': 2 };
    shown = [...shown].sort((a, b) => rank[a.verdict] - rank[b.verdict] || discountPct(b) - discountPct(a));
  }

  listEl.innerHTML = renderList(shown);
  countEl.innerHTML = 'Showing ' + shown.length + ' of ' + DEALS.length +
    ' deals &middot; checked ' + CHECKED_LABEL;
}

function renderRoute() {
  const hash = window.location.hash || '#/';
  if (hash.startsWith('#/deal/')) {
    const deal = findDeal(hash.slice('#/deal/'.length));
    if (deal) {
      listEl.innerHTML = renderDetail(deal);
      countEl.innerHTML = 'Deal detail &middot; checked ' + CHECKED_LABEL;
      window.scrollTo(0, 0);
      return;
    }
  }
  applyFilters();
}

fillSelect(categoryEl, CATEGORIES, 'All categories');
fillSelect(storeEl, STORES, 'All stores');
renderStats();
renderRoute();

searchEl.addEventListener('input', applyFilters);
categoryEl.addEventListener('change', applyFilters);
storeEl.addEventListener('change', applyFilters);
discountEl.addEventListener('change', applyFilters);
sortEl.addEventListener('change', applyFilters);
window.addEventListener('hashchange', renderRoute);
