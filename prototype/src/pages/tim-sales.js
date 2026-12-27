import gsap from 'gsap';
import { initLayout } from '../components/layout.js';
import { initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { SALES_TEAM, VEHICLES, DEALER } from '../data/dealer-data.js';
import { getAmbonShowroomStatus, getLastInterest, copyTextToClipboard, escapeHtml } from '../utils/human-logic.js';

initLayout('tim-sales');

const reduced = isReducedMotion();
const status = getAmbonShowroomStatus();
const last = getLastInterest();

// 1. Live WIT Status Pill
const statusMount = document.getElementById('sales-status-mount');
if (statusMount) {
  statusMount.innerHTML = `
    <span class="status-pill ${status.isOpen ? 'is-open' : 'is-closed'}">
      <i class="status-dot" aria-hidden="true"></i>
      <span>${status.badge} &middot; ${status.detail}</span>
    </span>
  `;
}

// 2. Clean Contextual Last-Viewed Chip
const heroInterest = document.getElementById('sales-hero-interest');
if (heroInterest && last) {
  const carMatch = VEHICLES.find((v) => v.id === last.id || v.name === last.name);
  heroInterest.hidden = false;
  heroInterest.innerHTML = `
    ${carMatch ? `<img src="${carMatch.stageImage}" alt="${carMatch.name}" width="76" height="44">` : ''}
    <div class="sales-interest-meta">
      <span>Terakhir Dilihat</span>
      <strong>${escapeHtml(last.summary)}</strong>
    </div>
  `;
}

// 3. Render Hierarchical Team Roster (Rank 1 Lead -> Rank 2 Senior -> Rank 3 Executive)
const grid = document.getElementById('sales-page-grid');
const tabs = Array.from(document.querySelectorAll('#sales-filter-pills .cat-tab'));
let activeTag = 'all';

function renderCardHtml(s, isLead = false) {
  if (isLead) {
    return `
      <article class="sales-lead-card" data-id="${s.id}" tabindex="0" role="button" aria-label="Buka profil ${s.name}, ${s.role}">
        <div class="sales-lead-media">
          <img src="${s.image}" alt="${s.name}" width="540" height="640" fetchpriority="high">
        </div>
        <div class="sales-lead-body">
          <span class="sales-tier-eyebrow">${s.tierLabel}</span>
          <h2>${s.name}</h2>
          <p class="sales-lead-role">${s.role}</p>
          <p class="sales-lead-area">${s.area}</p>
          <div class="sales-lead-foot">
            <span class="sales-open-cta">
              <span>Hubungi ${s.role}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
            </span>
          </div>
        </div>
      </article>
    `;
  }

  return `
    <article class="sales-tier-card tier-${s.tier}" data-id="${s.id}" tabindex="0" role="button" aria-label="Buka profil ${s.name}, ${s.role}">
      <div class="sales-tier-media">
        <img src="${s.image}" alt="${s.name}" width="520" height="620" loading="lazy">
        ${s.isSlotPlaceholder ? `<div class="sales-slot-monogram is-light-slot" aria-hidden="true"><span>${s.initials}</span><small>Slot Foto Resmi</small></div>` : ''}
      </div>
      <div class="sales-tier-body">
        <span class="sales-tier-eyebrow">${s.tierLabel}</span>
        <h3>${s.name}</h3>
        <p class="sales-tier-role">${s.role}</p>
        <p class="sales-tier-area">${s.area}</p>
      </div>
    </article>
  `;
}

function renderRoster() {
  if (!grid) return;
  const list = activeTag === 'all' ? SALES_TEAM : SALES_TEAM.filter((s) => s.tag === activeTag);

  if (activeTag === 'all') {
    const tier1 = list.filter((s) => s.tier === 1);
    const tier2 = list.filter((s) => s.tier === 2);
    const tier3 = list.filter((s) => s.tier >= 3);
    grid.innerHTML = `
      ${tier1.length ? `<div class="sales-tier-group">${tier1.map((s) => renderCardHtml(s, true)).join('')}</div>` : ''}
      ${tier2.length ? `<div class="sales-tier-row-2">${tier2.map((s) => renderCardHtml(s, false)).join('')}</div>` : ''}
      ${tier3.length ? `<div class="sales-tier-row-3">${tier3.map((s) => renderCardHtml(s, false)).join('')}</div>` : ''}
    `;
  } else {
    grid.innerHTML = `<div class="sales-tier-group">${list.map((s) => renderCardHtml(s, true)).join('')}</div>`;
  }

  const allCards = Array.from(grid.querySelectorAll('[data-id]'));
  allCards.forEach((card) => {
    const sObj = SALES_TEAM.find((x) => x.id === card.dataset.id);
    card.addEventListener('click', () => openSheet(sObj, card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSheet(sObj, card);
      }
    });
  });

  if (!reduced && allCards.length) {
    gsap.fromTo(
      allCards,
      { opacity: 0.01, y: 18 },
      { opacity: 1, y: 0, duration: 0.48, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }
}

tabs.forEach((t) => {
  t.addEventListener('click', () => {
    activeTag = t.dataset.tag;
    tabs.forEach((x) => {
      const a = x === t;
      x.classList.toggle('is-active', a);
      x.setAttribute('aria-selected', String(a));
    });
    renderRoster();
  });
});

// 4. Right-Side Editorial Concierge Slide-Over Sheet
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
        <span class="sales-spec-pill">${salesObj.tierLabel}</span>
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

sheetClose?.addEventListener('click', closeSheet);
sheetBackdrop?.addEventListener('click', closeSheet);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && sheet?.classList.contains('is-open')) {
    closeSheet();
  }
});

renderRoster();
requestAnimationFrame(() => initScrollChoreography());
