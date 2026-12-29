import gsap from 'gsap';
import { initLayout } from '../components/layout.js';
import { initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { SALES_TEAM, VEHICLES, DEALER, buildWhatsAppUrl } from '../data/dealer-data.js';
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

// 3. Render 2-Zone Editorial Team Roster (Full-Width Lead Spotlight + Flush 3-Column Row)
const grid = document.getElementById('sales-page-grid');
const tabs = Array.from(document.querySelectorAll('#sales-filter-pills .cat-tab'));
let activeTag = 'all';

function renderSpotlightCard(s) {
  const modelsHtml = (s.focusModels || [])
    .map((m) => `<span class="sales-model-chip">${escapeHtml(m)}</span>`)
    .join('');
  const servicesText = (s.services || []).join(' · ');

  return `
    <article class="sales-spotlight-card" data-sales-card="${s.id}">
      <div class="sales-spotlight-media">
        <img src="${s.image}" alt="${escapeHtml(s.name)}" width="640" height="760" fetchpriority="high">
        <div class="sales-card-badges">
          <span class="sales-idx-pill">${s.index}</span>
          <span class="sales-sample-pill">${escapeHtml(s.sampleLabel || 'Slot Contoh')}</span>
        </div>
      </div>

      <div class="sales-spotlight-body">
        <div class="sales-spotlight-top">
          <span class="sales-tier-eyebrow">${escapeHtml(s.tierLabel)} &middot; ${escapeHtml(s.tag)}</span>
          <h2>${escapeHtml(s.name)}</h2>
          <p class="sales-spotlight-role">${escapeHtml(s.role)}</p>
          <p class="sales-spotlight-desc">${escapeHtml(s.area)}</p>
        </div>

        <div class="sales-spotlight-matrix">
          <div class="sales-matrix-cell">
            <span>Wilayah Layanan</span>
            <strong>${escapeHtml(s.coverage || 'Kota Ambon & Passo')}</strong>
          </div>
          <div class="sales-matrix-cell">
            <span>Fokus Pendampingan</span>
            <strong>${escapeHtml(servicesText || s.tag)}</strong>
          </div>
          <div class="sales-matrix-cell">
            <span>Bahasa &amp; Jam</span>
            <strong>${escapeHtml(s.languages)} &middot; ${escapeHtml(s.responseNote)}</strong>
          </div>
        </div>

        <div class="sales-spotlight-bottom">
          <div class="sales-chip-group" aria-label="Unit fokus">
            <span class="sales-chip-label">Unit Fokus:</span>
            ${modelsHtml}
          </div>
          <div class="sales-spotlight-actions">
            <button type="button" class="btn btn-primary" data-open-sheet="${s.id}">
              <span>Susun Pesan Konsultasi</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
            <a href="/kontak.html?topik=Jadwal+Test+Drive" class="btn btn-outline">Jadwalkan Test Drive</a>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderGridCard(s) {
  const modelsHtml = (s.focusModels || [])
    .map((m) => `<span class="sales-model-chip">${escapeHtml(m)}</span>`)
    .join('');

  return `
    <article class="sales-member-card" data-sales-card="${s.id}" data-open-sheet="${s.id}" tabindex="0" role="button" aria-label="Buka profil ${escapeHtml(s.name)}, ${escapeHtml(s.role)}">
      <div class="sales-member-media">
        <img src="${s.image}" alt="${escapeHtml(s.name)}" width="540" height="640" loading="lazy">
        <div class="sales-card-badges">
          <span class="sales-idx-pill">${s.index}</span>
          <span class="sales-sample-pill">${escapeHtml(s.sampleLabel || 'Slot Contoh')}</span>
        </div>
        <span class="sales-tag-ribbon">${escapeHtml(s.tag)}</span>
      </div>

      <div class="sales-member-body">
        <div class="sales-member-head">
          <span class="sales-tier-eyebrow">${escapeHtml(s.tierLabel)}</span>
          <h3>${escapeHtml(s.name)}</h3>
          <p class="sales-member-role">${escapeHtml(s.role)}</p>
        </div>

        <p class="sales-member-area">${escapeHtml(s.area)}</p>

        <div class="sales-chip-group">
          ${modelsHtml}
        </div>

        <div class="sales-member-foot">
          <div class="sales-member-cov">
            <span>Area: ${escapeHtml(s.coverage || 'Kota Ambon')}</span>
          </div>
          <span class="sales-member-cta">
            <span>Profil &amp; Pesan</span>
            <span class="sales-member-arrow" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="9 18 15 12 9 6"/></svg>
            </span>
          </span>
        </div>
      </div>
    </article>
  `;
}

function renderRoster() {
  if (!grid) return;
  const list = activeTag === 'all' ? SALES_TEAM : SALES_TEAM.filter((s) => s.tag === activeTag);

  if (activeTag === 'all') {
    const lead = list.find((s) => s.tier === 1) || list[0];
    const members = list.filter((s) => s.id !== lead.id);
    grid.innerHTML = `
      <div class="sales-zone-lead">
        ${lead ? renderSpotlightCard(lead) : ''}
      </div>
      <div class="sales-zone-divider">
        <span>Konsultan Spesialis &amp; Eksekutif (${members.length} Slot)</span>
      </div>
      <div class="sales-team-grid-3">
        ${members.map((s) => renderGridCard(s)).join('')}
      </div>
    `;
  } else {
    grid.innerHTML = `
      <div class="sales-zone-lead">
        ${list.map((s) => renderSpotlightCard(s)).join('')}
      </div>
    `;
  }

  // Bind sheet triggers (buttons inside spotlight OR whole member cards)
  grid.querySelectorAll('[data-open-sheet]').forEach((el) => {
    const sObj = SALES_TEAM.find((x) => x.id === el.dataset.openSheet);
    if (!sObj) return;
    el.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      openSheet(sObj, el);
    });
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openSheet(sObj, el);
        }
      });
    }
  });

  const animatedItems = Array.from(grid.querySelectorAll('[data-sales-card]'));
  if (!reduced && animatedItems.length) {
    gsap.fromTo(
      animatedItems,
      { opacity: 0.01, y: 22 },
      { opacity: 1, y: 0, duration: 0.55, stagger: 0.075, ease: 'power3.out', clearProps: 'transform,opacity' }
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

  const waUrl = buildWhatsAppUrl(salesObj.phone, buildMessage());
  const waBtnHtml = waUrl
    ? `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-full" id="sheet-wa-btn">Kirim via WhatsApp</a>`
    : `<button type="button" class="btn btn-primary btn-full" id="sheet-copy-btn">Salin Pesan Konsultasi</button>`;

  sheetBody.innerHTML = `
    <div class="sheet-portrait-wrap">
      <img src="${salesObj.image}" alt="${escapeHtml(salesObj.name)}" width="600" height="420">
      <div class="sheet-portrait-meta">
        <span class="sales-spec-pill">${escapeHtml(salesObj.tierLabel)}</span>
        <h2 id="sheet-name">${escapeHtml(salesObj.name)}</h2>
        <p>${escapeHtml(salesObj.role)}</p>
      </div>
    </div>

    <div class="sheet-content">
      <div class="sheet-facts">
        <div><span>Fokus</span><strong>${escapeHtml(salesObj.area)}</strong></div>
        <div><span>Area</span><strong>${escapeHtml(salesObj.coverage || 'Kota Ambon & Passo')}</strong></div>
        <div><span>Bahasa</span><strong>${escapeHtml(salesObj.languages)}</strong></div>
        <div><span>Status WIT</span><strong>${escapeHtml(status.badge)} (${escapeHtml(status.detail)})</strong></div>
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
      ${waBtnHtml}
      <div class="sheet-foot-row">
        <a href="/kontak.html" class="btn btn-outline btn-sm" id="sheet-to-form">Lanjut ke Form Kontak</a>
        <a href="${DEALER.phoneHref}" class="btn btn-outline btn-sm">${DEALER.phone}</a>
      </div>
    </div>
  `;

  const previewEl = document.getElementById('sheet-msg-preview');
  const formLink = document.getElementById('sheet-to-form');
  const copyBtn = document.getElementById('sheet-copy-btn');

  function syncComposer() {
    const text = buildMessage();
    if (previewEl) previewEl.textContent = text;
    const waBtn = document.getElementById('sheet-wa-btn');
    if (waBtn) {
      const nextWa = buildWhatsAppUrl(salesObj.phone, text);
      if (nextWa) waBtn.href = nextWa;
    }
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
    setTimeout(() => { copyBtn.textContent = 'Salin Pesan Konsultasi'; }, 2200);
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

// 5. Interactive 2-Column Regional Selector
const REGIONS = [
  {
    code: 'AREA 01 · PUSAT 3S PASSO',
    badge: 'Showroom & Test Drive',
    title: 'Showroom Resmi Passo, Kecamatan Baguala',
    desc: 'Lihat langsung unit display SUV, MPV, Hatchback, dan Gran Max di Jl. Laksdya Leo Wattimena, lengkap dengan jalur uji kendara dan ruang konsultasi kredit.',
    points: [
      'Unit display dan jadwal test drive terjadwal di Passo',
      'Konsultasi tunai, kredit keluarga, dan tukar tambah',
      'Terintegrasi dengan bengkel resmi dan suku cadang 3S'
    ],
    metaLabel: 'Jam Operasional WIT',
    metaValue: 'Sen - Jum 08.00 - 16.30 · Sab 08.00 - 12.00',
    ctaLabel: 'Lihat Peta Showroom Passo',
    ctaHref: '/lokasi.html',
    secondaryLabel: 'Jadwalkan Kunjungan',
    secondaryHref: '/kontak.html?topik=Jadwal+Test+Drive'
  },
  {
    code: 'AREA 02 · KOTA AMBON',
    badge: 'Konsultasi & Dokumen',
    title: 'Sirimau, Nusaniwe, Poka & Teluk Ambon',
    desc: 'Pendampingan hitung simulasi DP dan cicilan, pengecekan kelengkapan berkas leasing, serta janji temu presentasi unit di wilayah Kota Ambon.',
    points: [
      'Simulasi angsuran transparan sesuai tenor 12 hingga 60 bulan',
      'Koordinasi survei dan jemput dokumen persyaratan kredit',
      'Taksiran awal tukar tambah kendaraan lama ke unit baru'
    ],
    metaLabel: 'Layanan Area Kota',
    metaValue: 'Senin - Sabtu (Jam Operasional WIT)',
    ctaLabel: 'Buka Simulasi Kredit',
    ctaHref: '/simulasi.html',
    secondaryLabel: 'Tanya OTR Kota Ambon',
    secondaryHref: '/kontak.html?topik=Tanya+Harga+%2F+Promo'
  },
  {
    code: 'AREA 03 · NIAGA & INSTANSI',
    badge: 'Lini Usaha Lokal',
    title: 'Pengadaan Armada Gran Max & Operasional',
    desc: 'Pendampingan pengadaan Gran Max Pick Up, Minibus, Blind Van, dan Luxio untuk logistik toko, distribusi barang, koperasi, maupun perusahaan.',
    points: [
      'Konsultasi pilihan varian 1.3L dan 1.5L sesuai muatan',
      'Informasi kebutuhan karoseri boks atau bak standar niaga',
      'Koordinasi dokumen faktur dan STNK untuk badan usaha'
    ],
    metaLabel: 'Lini Niaga',
    metaValue: 'Gran Max Pick Up, Minibus & Luxio',
    ctaLabel: 'Lihat Lini Niaga',
    ctaHref: '/katalog.html?cat=Niaga',
    secondaryLabel: 'Minta Penawaran Armada',
    secondaryHref: '/kontak.html?topik=Armada+Niaga&unit=Gran+Max+Pick+Up'
  },
  {
    code: 'AREA 04 · LINTAS PULAU',
    badge: 'Maluku & Sekitarnya',
    title: 'Koordinasi Wilayah Seram & Kepulauan Lease',
    desc: 'Informasi alur administrasi faktur, estimasi waktu pengurusan STNK/BPKB, serta koordinasi jadwal serah terima unit bagi pembeli dari luar Pulau Ambon.',
    points: [
      'Konfirmasi kesiapan unit dan jadwal serah terima di Passo',
      'Penjelasan persyaratan dokumen domisili luar Kota Ambon',
      'Koordinasi penyeberangan dan pengiriman unit terencana'
    ],
    metaLabel: 'Titik Serah Terima',
    metaValue: 'Showroom Passo · Koordinasi Terjadwal',
    ctaLabel: 'Tanya Prosedur Luar Pulau',
    ctaHref: '/kontak.html?topik=Tanya+Harga+%2F+Promo',
    secondaryLabel: 'Hubungi Kantor (0911) 3682299',
    secondaryHref: DEALER.phoneHref
  }
];

const regionalTabs = Array.from(document.querySelectorAll('#regional-nav .regional-tab'));
const regionalPanel = document.getElementById('regional-panel');
let activeRegionIdx = 0;

function renderRegionalPanel(idx, animate = true) {
  if (!regionalPanel || !REGIONS[idx]) return;
  const r = REGIONS[idx];
  regionalPanel.innerHTML = `
    <div class="regional-panel-top">
      <span class="regional-code">${escapeHtml(r.code)}</span>
      <span class="regional-badge">${escapeHtml(r.badge)}</span>
    </div>
    <h3>${escapeHtml(r.title)}</h3>
    <p class="regional-desc">${escapeHtml(r.desc)}</p>
    <ul class="regional-points">
      ${r.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
    </ul>
    <div class="regional-panel-foot">
      <div class="regional-meta">
        <span>${escapeHtml(r.metaLabel)}</span>
        <strong>${escapeHtml(r.metaValue)}</strong>
      </div>
      <div class="regional-actions">
        <a href="${r.ctaHref}" class="btn btn-primary btn-sm">${escapeHtml(r.ctaLabel)}</a>
        <a href="${r.secondaryHref}" class="btn btn-outline-light btn-sm">${escapeHtml(r.secondaryLabel)}</a>
      </div>
    </div>
  `;

  if (animate && !reduced) {
    gsap.fromTo(
      regionalPanel.children,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.36, stagger: 0.04, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }
}

if (regionalTabs.length && regionalPanel) {
  renderRegionalPanel(0, false);
  regionalTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const next = Number(tab.dataset.region);
      if (next === activeRegionIdx) return;
      activeRegionIdx = next;
      regionalTabs.forEach((t, i) => {
        const active = i === next;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderRegionalPanel(next, true);
    });
  });
}

requestAnimationFrame(() => initScrollChoreography());
