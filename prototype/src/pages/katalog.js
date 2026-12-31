import gsap from 'gsap';
import { initLayout } from '../components/layout.js';
import { initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { VEHICLES } from '../data/dealer-data.js';
import { getLang } from '../utils/i18n.js';

initLayout('katalog');

const reduced = isReducedMotion();
const params = new URLSearchParams(window.location.search);
let activeCat = params.get('cat') || 'all';
let activeTrans = 'all';
let activeSeats = 'all';
const grid = document.getElementById('catalog-grid');
const empty = document.getElementById('catalog-empty');
const search = document.getElementById('catalog-search');
const countBadge = document.getElementById('catalog-count');
const resetBtn = document.getElementById('catalog-reset');
const tabs = Array.from(document.querySelectorAll('.cat-tab'));
const transPills = Array.from(document.querySelectorAll('[data-trans]'));
const seatPills = Array.from(document.querySelectorAll('[data-seats]'));

const duelEl = document.getElementById('compare-duel');
const tbl = document.getElementById('compare-table');
const swapBtn = document.getElementById('compare-swap');
const tray = document.getElementById('compare-tray');
const trayItems = document.getElementById('compare-tray-items');
const clearBtn = document.getElementById('compare-clear');

// Active comparison pair (default Xenia vs Terios)
let compareA = 'all-new-xenia';
let compareB = 'new-terios';
let pinnedIds = [];

const preCompare = params.get('compare');
if (preCompare && VEHICLES.some((v) => v.id === preCompare)) {
  compareA = preCompare;
  if (compareB === compareA) compareB = VEHICLES.find((v) => v.id !== compareA)?.id || compareB;
  pinnedIds = [compareA];
}

function renderGrid() {
  if (!grid) return;
  const en = getLang() === 'en';
  grid.innerHTML = VEHICLES.map((v) => {
    const transLower = v.transShort.toLowerCase();
    const hasMt = transLower.includes('mt') || transLower.includes('manual');
    const hasAuto = transLower.includes('at') || transLower.includes('cvt') || transLower.includes('e-smart');
    return `
    <article
      class="katalog-card"
      data-category="${v.category}"
      data-mt="${hasMt ? '1' : '0'}"
      data-auto="${hasAuto ? '1' : '0'}"
      data-seats-num="${v.seatsNum}"
      data-search="${(v.name + ' ' + v.category + ' ' + v.engineShort + ' ' + v.transShort).toLowerCase()}"
    >
      <div class="katalog-card-top">
        <span class="katalog-cat-tag">${en ? (v.categoryEn || v.category) : v.category}</span>
        <button type="button" class="katalog-pin-btn" data-pin="${v.id}" aria-pressed="false">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          <span>${en ? 'Compare' : 'Bandingkan'}</span>
        </button>
      </div>
      <a href="/detail-mobil.html?id=${v.id}" class="katalog-stage-link">
        <div class="vw-card-stage katalog-stage">
          <div class="vw-card-backdrop vw-bg-${v.category.toLowerCase()}" style="background-image:url('${v.stageBackdrop}')" aria-hidden="true"></div>
          <span class="vw-card-shadow" aria-hidden="true"></span>
          <img src="${v.stageImage}" alt="Daihatsu ${v.name}" class="vw-card-car" width="640" height="380" loading="lazy">
        </div>
      </a>
      <div class="katalog-card-body">
        <h2 class="katalog-name"><a href="/detail-mobil.html?id=${v.id}">${v.name}</a></h2>
        <div class="katalog-specs-row">
          <span>${v.seatsShort} ${en ? 'Seats' : 'Kursi'}</span>
          <span>${en ? (v.transShortEn || v.transShort) : v.transShort}</span>
          <span>${v.engineShort}</span>
        </div>
        <p class="katalog-price">${v.priceRef > 0 ? `<strong>${v.priceLabel}*</strong>` : `<strong>${en ? (v.priceLabelEn || v.priceLabel) : v.priceLabel}</strong>`}</p>
        <div class="katalog-actions">
          <a href="/detail-mobil.html?id=${v.id}" class="btn btn-primary btn-sm katalog-act-main">
            <span>${en ? 'Details' : 'Detail'}</span>
            <span class="btn-arrow-box" aria-hidden="true">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="9 18 15 12 9 6"/></svg>
            </span>
          </a>
          ${v.priceRef > 0
            ? `<a href="/simulasi.html?model=${v.id}" class="btn btn-outline btn-sm">${en ? 'Simulator' : 'Simulasi'}</a>`
            : `<a href="/kontak.html?unit=${encodeURIComponent(v.name)}&topik=Tanya+Harga+%2F+Promo" class="btn btn-outline btn-sm">${en ? 'Ask OTR' : 'Tanya OTR'}</a>`}
        </div>
      </div>
    </article>
  `;
  }).join('');

  grid.querySelectorAll('.katalog-pin-btn').forEach((btn) => {
    btn.addEventListener('click', () => togglePin(btn.dataset.pin));
  });
}

const ICON_PLUS = '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>';
const ICON_CHECK = '<polyline points="20 6 9 17 4 12"/>';

function togglePin(id) {
  if (pinnedIds.includes(id)) {
    pinnedIds = pinnedIds.filter((x) => x !== id);
  } else {
    if (pinnedIds.length >= 2) pinnedIds.shift();
    pinnedIds.push(id);
  }
  if (pinnedIds.length === 1) {
    compareA = pinnedIds[0];
    if (compareB === compareA) {
      compareB = VEHICLES.find((v) => v.id !== compareA)?.id || compareB;
    }
  } else if (pinnedIds.length === 2) {
    compareA = pinnedIds[0];
    compareB = pinnedIds[1];
  }
  syncPinUI();
  renderCompare(true);
}

function syncPinUI() {
  const en = getLang() === 'en';
  document.querySelectorAll('.katalog-pin-btn').forEach((btn) => {
    const pinned = pinnedIds.includes(btn.dataset.pin);
    btn.classList.toggle('is-pinned', pinned);
    btn.setAttribute('aria-pressed', String(pinned));
    const label = btn.querySelector('span');
    const svg = btn.querySelector('svg');
    if (label) label.textContent = pinned ? (en ? 'Selected' : 'Dipilih') : (en ? 'Compare' : 'Bandingkan');
    if (svg) svg.innerHTML = pinned ? ICON_CHECK : ICON_PLUS;
  });

  if (!tray || !trayItems) return;
  if (!pinnedIds.length) {
    tray.hidden = true;
    return;
  }
  tray.hidden = false;
  trayItems.innerHTML = pinnedIds.map((pid) => {
    const v = VEHICLES.find((x) => x.id === pid);
    if (!v) return '';
    return `
      <span class="compare-tray-chip">
        <img src="${v.stageImage}" alt="${v.name}" width="48" height="28">
        <span>${v.name}</span>
      </span>
    `;
  }).join('');
}

function applyFilter() {
  const q = (search?.value || '').trim().toLowerCase();
  let visible = 0;
  tabs.forEach((t) => {
    const active = t.dataset.filter === activeCat;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });
  transPills.forEach((p) => p.classList.toggle('is-active', p.dataset.trans === activeTrans));
  seatPills.forEach((p) => p.classList.toggle('is-active', p.dataset.seats === activeSeats));

  const visibleCards = [];
  document.querySelectorAll('.katalog-card').forEach((c) => {
    const matchCat = activeCat === 'all' || c.dataset.category === activeCat;
    const matchTrans = activeTrans === 'all' || (activeTrans === 'mt' ? c.dataset.mt === '1' : c.dataset.auto === '1');
    const seatsNum = Number(c.dataset.seatsNum || 0);
    const matchSeats = activeSeats === 'all' || (activeSeats === '5' ? seatsNum === 5 : seatsNum >= 7);
    const matchSearch = !q || c.dataset.search.includes(q);
    const show = matchCat && matchTrans && matchSeats && matchSearch;
    c.hidden = !show;
    if (show) {
      visible += 1;
      visibleCards.push(c);
    }
  });
  if (empty) empty.hidden = visible > 0;
  if (countBadge) countBadge.textContent = getLang() === 'en' ? `${visible} Models` : `${visible} Unit`;

  if (!reduced && visibleCards.length) {
    gsap.fromTo(
      visibleCards,
      { opacity: 0.01, y: 14 },
      { opacity: 1, y: 0, duration: 0.42, stagger: 0.035, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }
}

function barRow(label, aVal, bVal, aText, bText, maxVal) {
  const aPct = aVal > 0 ? Math.max(10, Math.min(100, Math.round((aVal / maxVal) * 100))) : 0;
  const bPct = bVal > 0 ? Math.max(10, Math.min(100, Math.round((bVal / maxVal) * 100))) : 0;
  const diff = aText !== bText;
  return `
    <div class="cmp-row cmp-row-bar">
      <div class="cmp-label"><span>${label}</span>${diff ? '<i class="cmp-diff-dot" title="Berbeda"></i>' : ''}</div>
      <div class="cmp-cell">
        <strong class="cmp-metric">${aText}</strong>
        <div class="compare-bar-track"><span class="compare-bar-fill fill-a" style="width:${aPct}%"></span></div>
      </div>
      <div class="cmp-cell">
        <strong class="cmp-metric">${bText}</strong>
        <div class="compare-bar-track"><span class="compare-bar-fill fill-b" style="width:${bPct}%"></span></div>
      </div>
    </div>
  `;
}

function textRow(label, aText, bText) {
  const diff = aText !== bText;
  return `
    <div class="cmp-row">
      <div class="cmp-label"><span>${label}</span>${diff ? '<i class="cmp-diff-dot" title="Berbeda"></i>' : ''}</div>
      <div class="cmp-cell"><span>${aText}</span></div>
      <div class="cmp-cell"><span>${bText}</span></div>
    </div>
  `;
}

function renderCompare(animateCars = false) {
  if (!duelEl || !tbl) return;
  const en = getLang() === 'en';
  const a = VEHICLES.find((v) => v.id === compareA) || VEHICLES[2];
  const b = VEHICLES.find((v) => v.id === compareB) || VEHICLES[1];
  const opts = VEHICLES.map((v) => `<option value="${v.id}">${v.name}</option>`).join('');

  duelEl.innerHTML = `
    <div class="compare-side-card">
      <label for="compare-a" class="sr-only">Pilih Unit Pertama</label>
      <select id="compare-a" class="compare-dark-select">${opts}</select>
      <div class="compare-stage-mini">
        <div class="vw-card-backdrop vw-bg-${a.category.toLowerCase()}" style="background-image:url('${a.stageBackdrop}')" aria-hidden="true"></div>
        <img src="${a.stageImage}" alt="${a.name}" class="compare-car-img" width="420" height="250">
      </div>
      <div class="compare-side-foot">
        <span class="compare-side-cat">${en ? (a.categoryEn || a.category) : a.category}</span>
        <a href="/detail-mobil.html?id=${a.id}" class="btn btn-outline-light btn-sm">${en ? `${a.name} Details` : `Detail ${a.name}`}</a>
      </div>
    </div>
    <div class="compare-vs-badge" aria-hidden="true">VS</div>
    <div class="compare-side-card">
      <label for="compare-b" class="sr-only">Pilih Unit Kedua</label>
      <select id="compare-b" class="compare-dark-select">${opts}</select>
      <div class="compare-stage-mini">
        <div class="vw-card-backdrop vw-bg-${b.category.toLowerCase()}" style="background-image:url('${b.stageBackdrop}')" aria-hidden="true"></div>
        <img src="${b.stageImage}" alt="${b.name}" class="compare-car-img" width="420" height="250">
      </div>
      <div class="compare-side-foot">
        <span class="compare-side-cat">${en ? (b.categoryEn || b.category) : b.category}</span>
        <a href="/detail-mobil.html?id=${b.id}" class="btn btn-outline-light btn-sm">${en ? `${b.name} Details` : `Detail ${b.name}`}</a>
      </div>
    </div>
  `;

  const selA = document.getElementById('compare-a');
  const selB = document.getElementById('compare-b');
  if (selA) {
    selA.value = a.id;
    selA.addEventListener('change', () => {
      compareA = selA.value;
      pinnedIds = [compareA, compareB].filter((x, i, arr) => arr.indexOf(x) === i);
      syncPinUI();
      renderCompare(true);
    });
  }
  if (selB) {
    selB.value = b.id;
    selB.addEventListener('change', () => {
      compareB = selB.value;
      pinnedIds = [compareA, compareB].filter((x, i, arr) => arr.indexOf(x) === i);
      syncPinUI();
      renderCompare(true);
    });
  }

  const maxPrice = 320000000;
  const maxSeats = 11;
  const maxLength = 4600;
  const aPriceText = a.priceRef > 0 ? `${a.priceLabel}*` : (en ? (a.priceLabelEn || a.priceLabel) : a.priceLabel);
  const bPriceText = b.priceRef > 0 ? `${b.priceLabel}*` : (en ? (b.priceLabelEn || b.priceLabel) : b.priceLabel);

  tbl.innerHTML = [
    barRow(en ? 'Reference Price' : 'Harga Referensi', a.priceRef, b.priceRef, aPriceText, bPriceText, maxPrice),
    barRow(en ? 'Seating Capacity' : 'Kapasitas', a.seatsNum, b.seatsNum, en ? (a.seatsEn || a.seats) : a.seats, en ? (b.seatsEn || b.seats) : b.seats, maxSeats),
    barRow(en ? 'Body Length' : 'Panjang Bodi', a.lengthMm, b.lengthMm, `${a.lengthMm.toLocaleString('id-ID')} mm`, `${b.lengthMm.toLocaleString('id-ID')} mm`, maxLength),
    textRow(en ? 'Segment' : 'Kategori', en ? (a.categoryEn || a.category) : a.category, en ? (b.categoryEn || b.category) : b.category),
    textRow(en ? 'Engine' : 'Mesin', en ? (a.engineEn || a.engine) : a.engine, en ? (b.engineEn || b.engine) : b.engine),
    textRow(en ? 'Transmission' : 'Transmisi', en ? (a.transmissionEn || a.transmission) : a.transmission, en ? (b.transmissionEn || b.transmission) : b.transmission),
    textRow(en ? 'Fuel Type' : 'Bahan Bakar', en ? (a.fuelEn || a.fuel) : a.fuel, en ? (b.fuelEn || b.fuel) : b.fuel),
    textRow(en ? 'Dimensions L x W x H' : 'Dimensi P x L x T', a.dimensions, b.dimensions)
  ].join('');

  if (animateCars && !reduced) {
    gsap.fromTo(
      duelEl.querySelectorAll('.compare-car-img'),
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out', stagger: 0.06, clearProps: 'transform,opacity' }
    );
  }
}

swapBtn?.addEventListener('click', () => {
  [compareA, compareB] = [compareB, compareA];
  if (pinnedIds.length === 2) pinnedIds = [compareA, compareB];
  syncPinUI();
  renderCompare(true);
});

clearBtn?.addEventListener('click', () => {
  pinnedIds = [];
  syncPinUI();
});

resetBtn?.addEventListener('click', () => {
  activeCat = 'all';
  activeTrans = 'all';
  activeSeats = 'all';
  if (search) search.value = '';
  applyFilter();
});

tabs.forEach((t) => t.addEventListener('click', () => {
  activeCat = t.dataset.filter;
  applyFilter();
}));
transPills.forEach((p) => p.addEventListener('click', () => {
  activeTrans = p.dataset.trans;
  applyFilter();
}));
seatPills.forEach((p) => p.addEventListener('click', () => {
  activeSeats = p.dataset.seats;
  applyFilter();
}));
search?.addEventListener('input', applyFilter);

renderGrid();
applyFilter();
renderCompare(false);
syncPinUI();

if (preCompare) {
  requestAnimationFrame(() => {
    document.getElementById('bandingkan')?.scrollIntoView({ behavior: 'smooth' });
  });
}

window.addEventListener('ks:lang-change', () => {
  renderGrid();
  applyFilter();
  syncPinUI();
  renderCompare(false);
});

requestAnimationFrame(() => initScrollChoreography());
