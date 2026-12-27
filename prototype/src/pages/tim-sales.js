import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { initLayout } from '../components/layout.js';
import { initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { SALES_TEAM, VEHICLES, DEALER } from '../data/dealer-data.js';
import { getAmbonShowroomStatus, getLastInterest, copyTextToClipboard, escapeHtml } from '../utils/human-logic.js';

gsap.registerPlugin(Flip);
initLayout('tim-sales');

const reduced = isReducedMotion();
const status = getAmbonShowroomStatus();
const last = getLastInterest();

// 1. Live WIT Status Pill in Dark Hero
const statusMount = document.getElementById('sales-status-mount');
if (statusMount) {
  statusMount.innerHTML = `
    <span class="status-pill ${status.isOpen ? 'is-open' : 'is-closed'}">
      <i class="status-dot" aria-hidden="true"></i>
      <span>${status.badge} &middot; ${status.detail}</span>
    </span>
  `;
}

// 2. Contextual Last-Viewed Vehicle Chip (with thumbnail!)
const heroInterest = document.getElementById('sales-hero-interest');
if (heroInterest && last) {
  const carMatch = VEHICLES.find((v) => v.id === last.id || v.name === last.name);
  heroInterest.hidden = false;
  heroInterest.innerHTML = `
    ${carMatch ? `<img src="${carMatch.stageImage}" alt="${carMatch.name}" width="92" height="54">` : ''}
    <div class="sales-interest-meta">
      <span>Terakhir Dilihat</span>
      <strong>${escapeHtml(last.summary)}</strong>
    </div>
    <a href="/kontak.html?unit=${encodeURIComponent(last.summary)}&topik=Tanya+Harga+%2F+Promo" class="btn btn-primary btn-sm">Tanya</a>
  `;
}

// 3. Render All 6 Editorial Portrait Cards Once (enables seamless GSAP Flip)
const grid = document.getElementById('sales-page-grid');
const emptyEl = document.getElementById('sales-empty');
const resetBtn = document.getElementById('sales-reset');
const countEl = document.getElementById('sales-visible-count');
const searchEl = document.getElementById('sales-search');
const pills = Array.from(document.querySelectorAll('#sales-filter-pills .sales-pill'));

let activeTag = 'all';

if (grid) {
  grid.innerHTML = SALES_TEAM.map((s) => `
    <article
      class="sales-portrait-card"
      data-id="${s.id}"
      data-tag="${s.tag}"
      data-search="${(s.name + ' ' + s.role + ' ' + s.area + ' ' + s.tag + ' ' + (s.focusModels || []).join(' ')).toLowerCase()}"
      tabindex="0"
      role="button"
      aria-label="Buka profil ${s.name}, ${s.role}"
    >
      <img src="${s.image}" alt="${s.name}" class="sales-portrait-img" width="600" height="800" loading="lazy">
      <div class="sales-portrait-scrim${s.isSlotPlaceholder ? ' is-slot' : ''}" aria-hidden="true"></div>
      ${s.isSlotPlaceholder ? `<div class="sales-slot-monogram" aria-hidden="true"><span>${s.initials}</span><small>Slot Foto Resmi</small></div>` : ''}

      <div class="sales-portrait-top">
        <span class="sales-card-idx">${s.index}</span>
        <span class="sales-spec-pill">${s.tag}</span>
      </div>

      <div class="sales-portrait-content">
        <h2 class="sales-portrait-name">${s.name}</h2>
        <p class="sales-portrait-role">${s.role}</p>
        <div class="sales-model-tags">
          ${(s.focusModels || []).map((m) => `<span>${m}</span>`).join('')}
        </div>
        <div class="sales-portrait-action-bar">
          <span class="sales-open-label">Susun Pesan</span>
          <span class="sales-arrow-circle" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="9 18 15 12 9 6"/></svg>
          </span>
        </div>
      </div>
    </article>
  `).join('');
}

const cards = grid ? Array.from(grid.querySelectorAll('.sales-portrait-card')) : [];

// Entrance choreography on initial render
if (!reduced && cards.length) {
  gsap.fromTo(
    cards,
    { opacity: 0.01, y: 26 },
    { opacity: 1, y: 0, duration: 0.68, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity' }
  );
}

// 4. GSAP Flip Filtering + Search
function applyFilter() {
  const q = (searchEl?.value || '').trim().toLowerCase();

  pills.forEach((p) => {
    const active = p.dataset.tag === activeTag;
    p.classList.toggle('is-active', active);
    p.setAttribute('aria-selected', String(active));
  });

  const state = !reduced ? Flip.getState(cards) : null;
  let visible = 0;

  cards.forEach((card) => {
    const matchTag = activeTag === 'all' || card.dataset.tag === activeTag;
    const matchQ = !q || card.dataset.search.includes(q);
    const show = matchTag && matchQ;
    card.hidden = !show;
    if (show) visible += 1;
  });

  if (grid) {
    grid.classList.toggle('is-staggered', visible >= 4);
  }
  if (countEl) countEl.textContent = `${visible} Slot Konsultan`;
  if (emptyEl) emptyEl.hidden = visible > 0;

  if (state && !reduced) {
    Flip.from(state, {
      duration: 0.52,
      ease: 'power3.out',
      stagger: 0.03,
      scale: true,
      absolute: false,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out', clearProps: 'transform,opacity' })
    });
  }
}

pills.forEach((p) => p.addEventListener('click', () => {
  activeTag = p.dataset.tag;
  applyFilter();
}));
searchEl?.addEventListener('input', applyFilter);
resetBtn?.addEventListener('click', () => {
  activeTag = 'all';
  if (searchEl) searchEl.value = '';
  applyFilter();
});

// 5. Right-Side Editorial Concierge Slide-Over Sheet
const sheet = document.getElementById('sales-sheet');
const sheetBackdrop = document.getElementById('sales-sheet-backdrop');
const sheetBody = document.getElementById('sales-sheet-body');
const sheetClose = document.getElementById('sheet-close');

const INTENTS = [
  { key: 'Tanya Harga / Promo', label: 'Minta OTR Ambon' },
  { key: 'Simulasi Kredit', label: 'Hitungan Kredit DP 25%' },
  { key: 'Jadwal Test Drive', label: 'Jadwal Test Drive' }
];

let activeCardEl = null;

function openSheet(salesObj, triggerEl) {
  if (!sheet || !sheetBackdrop || !sheetBody || !salesObj) return;
  activeCardEl = triggerEl || null;

  let chosenIntent = INTENTS[0].key;
  let chosenUnit = last?.summary || salesObj.focusModels?.[0] || 'Daihatsu Ambon';
  const unitOptions = Array.from(new Set([
    ...(last?.summary ? [last.summary] : []),
    ...(salesObj.focusModels || [])
  ]));

  function buildMessage() {
    if (chosenIntent === 'Simulasi Kredit') {
      return `Halo tim sales Daihatsu Kharisma Sentosa Ambon (${salesObj.name}), saya ingin minta simulasi kredit DP 25% untuk unit ${chosenUnit}.`;
    }
    if (chosenIntent === 'Jadwal Test Drive') {
      return `Halo tim sales Daihatsu Kharisma Sentosa Ambon (${salesObj.name}), saya ingin menjadwalkan test drive untuk unit ${chosenUnit} di showroom Passo.`;
    }
    return `Halo tim sales Daihatsu Kharisma Sentosa Ambon (${salesObj.name}), mohon informasi harga OTR Ambon dan stok untuk unit ${chosenUnit}.`;
  }

  sheetBody.innerHTML = `
    <div class="sheet-portrait-wrap">
      <img src="${salesObj.image}" alt="${salesObj.name}" width="600" height="420">
      <div class="sheet-portrait-meta">
        <span class="sales-spec-pill">${salesObj.tag}</span>
        <h2 id="sheet-name">${salesObj.name}</h2>
        <p>${salesObj.role}</p>
      </div>
    </div>

    <div class="sheet-content">
      <div class="sheet-facts">
        <div><span>Fokus</span><strong>${salesObj.area}</strong></div>
        <div><span>Bahasa</span><strong>${salesObj.languages}</strong></div>
        <div><span>Status WIT</span><strong>${status.badge} (${status.detail})</strong></div>
      </div>

      <div class="sheet-composer">
        <span class="mini-label">Pilih Keperluan</span>
        <div class="slot-pills" id="sheet-intents">
          ${INTENTS.map((it) => `
            <button type="button" class="sim-pill-btn ${it.key === chosenIntent ? 'is-active' : ''}" data-intent="${it.key}">${it.label}</button>
          `).join('')}
        </div>

        <span class="mini-label" style="margin-top:14px;">Unit Tujuan</span>
        <div class="slot-pills" id="sheet-units">
          ${unitOptions.map((u) => `
            <button type="button" class="sim-pill-btn ${u === chosenUnit ? 'is-active' : ''}" data-unit="${escapeHtml(u)}">${escapeHtml(u)}</button>
          `).join('')}
        </div>

        <span class="mini-label" style="margin-top:14px;">Pratinjau Pesan</span>
        <pre class="sales-msg-preview" id="sheet-msg-preview"></pre>
      </div>
    </div>

    <div class="sales-sheet-actions sheet-sticky-foot">
      <button type="button" class="btn btn-primary btn-full" id="sheet-copy-btn">Salin Pesan</button>
      <div class="sheet-foot-row">
        <a href="/kontak.html" class="btn btn-outline btn-sm" id="sheet-to-form">Form Kontak</a>
        <a href="${DEALER.phoneHref}" class="btn btn-outline btn-sm">${DEALER.phone}</a>
      </div>
    </div>
  `;

  const previewEl = document.getElementById('sheet-msg-preview');
  const formLink = document.getElementById('sheet-to-form');
  const copyBtn = document.getElementById('sheet-copy-btn');

  function syncComposer() {
    if (previewEl) previewEl.textContent = buildMessage();
    if (formLink) {
      formLink.href = `/kontak.html?topik=${encodeURIComponent(chosenIntent)}&unit=${encodeURIComponent(chosenUnit)}`;
    }
  }
  syncComposer();

  sheetBody.querySelectorAll('#sheet-intents .sim-pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      chosenIntent = btn.dataset.intent;
      sheetBody.querySelectorAll('#sheet-intents .sim-pill-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      syncComposer();
    });
  });

  sheetBody.querySelectorAll('#sheet-units .sim-pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      chosenUnit = btn.dataset.unit;
      sheetBody.querySelectorAll('#sheet-units .sim-pill-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      syncComposer();
    });
  });

  copyBtn?.addEventListener('click', async () => {
    const ok = await copyTextToClipboard(buildMessage());
    copyBtn.textContent = ok ? 'Pesan Tersalin' : 'Gagal Menyalin';
    setTimeout(() => { copyBtn.textContent = 'Salin Pesan'; }, 2200);
  });

  sheetBackdrop.hidden = false;
  sheet.classList.add('is-open');
  sheet.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (window.__ksLenis) window.__ksLenis.stop();
  sheetClose?.focus();
}

function closeSheet() {
  if (!sheet || !sheetBackdrop || !sheet.classList.contains('is-open')) return;
  sheet.classList.remove('is-open');
  sheet.setAttribute('aria-hidden', 'true');
  sheetBackdrop.hidden = true;
  document.body.style.overflow = '';
  if (window.__ksLenis) window.__ksLenis.start();
  if (activeCardEl) activeCardEl.focus();
}

cards.forEach((card) => {
  const sObj = SALES_TEAM.find((x) => x.id === card.dataset.id);
  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    openSheet(sObj, card);
  });
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openSheet(sObj, card);
    }
  });
});

sheetClose?.addEventListener('click', closeSheet);
sheetBackdrop?.addEventListener('click', closeSheet);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sheet?.classList.contains('is-open')) {
    closeSheet();
  }
});

requestAnimationFrame(() => initScrollChoreography());
