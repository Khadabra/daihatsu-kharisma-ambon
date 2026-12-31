import gsap from 'gsap';
import { initLayout } from '../components/layout.js';
import { initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { SALES_TEAM, VEHICLES, DEALER, buildWhatsAppUrl } from '../data/dealer-data.js';
import { getAmbonShowroomStatus, getLastInterest, copyTextToClipboard, escapeHtml } from '../utils/human-logic.js';
import { getLang } from '../utils/i18n.js';

initLayout('tim-sales');

const reduced = isReducedMotion();
const status = getAmbonShowroomStatus();
const last = getLastInterest();

// 1. Live WIT Status Pill
const statusMount = document.getElementById('sales-status-mount');
function renderSalesWit() {
  const st = getAmbonShowroomStatus(new Date(), getLang());
  if (statusMount) {
    statusMount.innerHTML = `
      <span class="status-pill ${st.isOpen ? 'is-open' : 'is-closed'}">
        <i class="status-dot" aria-hidden="true"></i>
        <span>${st.badge} &middot; ${st.detail}</span>
      </span>
    `;
  }
}
renderSalesWit();

// 2. Clean Contextual Last-Viewed Chip
const heroInterest = document.getElementById('sales-hero-interest');
function renderSalesInterest() {
  const en = getLang() === 'en';
  if (heroInterest && last) {
    const carMatch = VEHICLES.find((v) => v.id === last.id || v.name === last.name);
    heroInterest.hidden = false;
    heroInterest.innerHTML = `
      ${carMatch ? `<img src="${carMatch.stageImage}" alt="${carMatch.name}" width="76" height="44">` : ''}
      <div class="sales-interest-meta">
        <span>${en ? 'Last Viewed' : 'Terakhir Dilihat'}</span>
        <strong>${escapeHtml(last.summary)}</strong>
      </div>
    `;
  }
}
renderSalesInterest();

// 3. Render Symmetrical 4x2 Opsi B Showroom Roster (All Sales Konsultan)
const grid = document.getElementById('sales-page-grid');

function renderGridCard(s) {
  const isEn = getLang() === 'en';
  const roleText = isEn ? 'Sales Consultant' : s.role;
  const showroomText = isEn ? 'Passo Showroom, Ambon' : (s.showroom || 'Showroom Passo, Ambon');
  const ctaText = isEn ? 'Contact' : 'Hubungi';
  return `
    <article class="sales-member-card sales-card-opsi-b" data-sales-card="${s.id}" data-open-wa="${s.id}" tabindex="0" role="button" aria-label="${ctaText} ${escapeHtml(s.name)} via WhatsApp">
      <div class="sales-member-media is-portrait">
        <img src="${s.image}" alt="${escapeHtml(s.name)} - ${escapeHtml(roleText)}" width="800" height="1000" loading="lazy">
        <div class="sales-card-badges">
          <span class="sales-idx-pill">${s.index}</span>
        </div>
      </div>

      <div class="sales-member-body">
        <div class="sales-member-head">
          <h3>${escapeHtml(s.name)}</h3>
          <p class="sales-member-role">${escapeHtml(roleText)}</p>
        </div>

        <div class="sales-member-foot">
          <div class="sales-member-cov">
            <span>${escapeHtml(showroomText)}</span>
          </div>
          <span class="sales-member-cta">
            <span>${ctaText}</span>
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
  grid.innerHTML = `
    <div class="sales-team-grid-4">
      ${SALES_TEAM.map((s) => renderGridCard(s)).join('')}
    </div>
  `;

  grid.querySelectorAll('[data-open-wa]').forEach((el) => {
    const sObj = SALES_TEAM.find((x) => x.id === el.dataset.openWa);
    if (!sObj) return;
    el.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      openWaModal(sObj, el);
    });
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openWaModal(sObj, el);
        }
      });
    }
  });

  const animatedItems = Array.from(grid.querySelectorAll('[data-sales-card]'));
  if (!reduced && animatedItems.length) {
    gsap.fromTo(
      animatedItems,
      { opacity: 0.01, y: 18 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.055, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }
}

// 4. Compact WhatsApp Confirmation Dialog
const waModal = document.getElementById('wa-modal');
const waBackdrop = document.getElementById('wa-modal-backdrop');
const waBody = document.getElementById('wa-modal-body');
const waClose = document.getElementById('wa-modal-close');

let activeCardEl = null;

function openWaModal(salesObj, triggerEl) {
  if (!waModal || !waBackdrop || !waBody || !salesObj) return;
  activeCardEl = triggerEl || null;
  const en = getLang() === 'en';

  const defaultTopic = last?.summary
    ? `${en ? 'Consult on' : 'Konsultasi'} ${last.summary}`
    : (en ? 'Ask Ambon OTR Price & Promo' : 'Tanya Harga OTR Ambon & Promo');
  const unitOptions = Array.from(new Set([
    ...(last?.summary ? [`${en ? 'Consult on' : 'Konsultasi'} ${last.summary}`] : []),
    en ? 'Ask Ambon OTR Price & Promo' : 'Tanya Harga OTR Ambon & Promo',
    en ? 'Check Unit & Color Availability' : 'Cek Ketersediaan Unit & Warna',
    en ? 'Passo Showroom Test Drive Schedule' : 'Jadwal Test Drive Showroom Passo',
    en ? 'Gran Max Commercial Fleet Order' : 'Pengadaan Armada Gran Max Niaga'
  ]));

  const composeText = (topic) =>
    en
      ? `Hello ${salesObj.name} (Daihatsu Kharisma Sentosa Ambon Sales Consultant), I would like to inquire about: ${topic}.`
      : `Halo ${salesObj.name} (Sales Konsultan Daihatsu Kharisma Sentosa Ambon), saya ingin ${topic.toLowerCase()}.`;

  const hasWa = buildWhatsAppUrl(salesObj.whatsapp || salesObj.phone || DEALER.whatsapp, composeText(defaultTopic));

  waBody.innerHTML = `
    <div class="wa-modal-profile">
      <img src="${salesObj.image}" alt="${escapeHtml(salesObj.name)}" width="160" height="200">
      <div>
        <span class="wa-modal-eyebrow">${en ? 'Passo Showroom, Ambon' : 'Showroom Passo, Ambon'}</span>
        <h2 id="wa-modal-title">${escapeHtml(salesObj.name)}</h2>
        <p>${escapeHtml(en ? (salesObj.roleEn || salesObj.role) : salesObj.role)}</p>
      </div>
    </div>

    <div class="wa-modal-copy">
      <p class="wa-modal-confirm-q">${en ? `Confirm continuing to WhatsApp with consultant <strong>${escapeHtml(salesObj.name)}</strong>?` : `Konfirmasi lanjut ke WhatsApp konsultan <strong>${escapeHtml(salesObj.name)}</strong>?`}</p>
      <label class="wa-topic-label" for="wa-topic-select">${en ? 'Topic / Model (Optional)' : 'Topik / Unit (Opsional)'}</label>
      <select id="wa-topic-select" class="wa-topic-select">
        ${unitOptions.map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join('')}
      </select>
    </div>

    <div class="wa-modal-fallback" id="wa-modal-fallback" hidden>
      <p>${en ? `${escapeHtml(salesObj.name)}'s personal WhatsApp number has not been entered by the admin yet. Use an official channel below or copy the message:` : `Nomor WhatsApp pribadi ${escapeHtml(salesObj.name)} belum diisi admin. Gunakan saluran resmi di bawah atau salin pesan:`}</p>
      <div class="wa-fallback-links">
        <a href="${DEALER.phoneHref}" class="btn btn-outline btn-sm">${en ? 'Call' : 'Telepon'} ${DEALER.phone}</a>
        <a href="/kontak.html" class="btn btn-outline btn-sm" id="wa-fallback-form">${en ? 'Contact Form' : 'Form Kontak'}</a>
        <button type="button" class="btn btn-outline btn-sm" id="wa-copy-msg">${en ? 'Copy Message' : 'Salin Pesan'}</button>
      </div>
    </div>

    <div class="wa-modal-actions">
      <button type="button" class="btn btn-outline" id="wa-modal-cancel">${en ? 'Cancel' : 'Batal'}</button>
      ${hasWa
        ? `<a href="${hasWa}" target="_blank" rel="noopener noreferrer" class="btn btn-wa" id="wa-confirm-go">${en ? 'Continue to WhatsApp' : 'Lanjut ke WhatsApp'}</a>`
        : `<button type="button" class="btn btn-wa" id="wa-confirm-go">${en ? 'Continue to WhatsApp' : 'Lanjut ke WhatsApp'}</button>`
      }
    </div>
  `;

  const topicSelect = document.getElementById('wa-topic-select');
  const goBtn = document.getElementById('wa-confirm-go');
  const cancelBtn = document.getElementById('wa-modal-cancel');
  const fallbackBox = document.getElementById('wa-modal-fallback');
  const fallbackForm = document.getElementById('wa-fallback-form');
  const copyMsgBtn = document.getElementById('wa-copy-msg');

  const syncTopic = () => {
    const topic = topicSelect?.value || defaultTopic;
    const msg = composeText(topic);
    const nextUrl = buildWhatsAppUrl(salesObj.whatsapp || salesObj.phone || DEALER.whatsapp, msg);
    if (nextUrl && goBtn?.tagName === 'A') {
      goBtn.href = nextUrl;
    }
    if (fallbackForm) {
      fallbackForm.href = `/kontak.html?topik=${encodeURIComponent(topic)}`;
    }
  };
  syncTopic();
  topicSelect?.addEventListener('change', syncTopic);

  if (!hasWa && goBtn) {
    goBtn.addEventListener('click', () => {
      if (fallbackBox) {
        fallbackBox.hidden = false;
        if (!reduced) {
          gsap.fromTo(fallbackBox, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' });
        }
      }
    });
  }

  copyMsgBtn?.addEventListener('click', async () => {
    const topic = topicSelect?.value || defaultTopic;
    const ok = await copyTextToClipboard(composeText(topic));
    copyMsgBtn.textContent = ok ? 'Pesan Tersalin' : 'Gagal Menyalin';
    setTimeout(() => { copyMsgBtn.textContent = 'Salin Pesan'; }, 2000);
  });

  cancelBtn?.addEventListener('click', closeWaModal);

  waBackdrop.hidden = false;
  waModal.classList.add('is-open');
  waModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  if (window.__ksLenis) window.__ksLenis.stop();
  cancelBtn?.focus();
}

function closeWaModal() {
  if (!waModal || !waBackdrop || !waModal.classList.contains('is-open')) return;
  waModal.classList.remove('is-open');
  waModal.setAttribute('aria-hidden', 'true');
  waBackdrop.hidden = true;
  document.body.style.overflow = '';
  if (window.__ksLenis) window.__ksLenis.start();
  if (activeCardEl) activeCardEl.focus();
}

waClose?.addEventListener('click', closeWaModal);
waBackdrop?.addEventListener('click', closeWaModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && waModal?.classList.contains('is-open')) {
    closeWaModal();
  }
});

renderRoster();

// 5. Interactive 2-Column Single-Showroom Service Scope Selector
const REGIONS = [
  {
    code: 'LOKASI TUNGGAL · SHOWROOM 3S PASSO',
    codeEn: 'SINGLE LOCATION · PASSO 3S SHOWROOM',
    badge: 'Showroom & Test Drive',
    badgeEn: 'Showroom & Test Drive',
    title: 'Showroom Resmi Daihatsu Passo, Ambon',
    titleEn: 'Official Daihatsu Passo Showroom, Ambon',
    desc: 'Seluruh unit display, ruang konsultasi kredit, dan bengkel resmi 3S kami berpusat di 1 lokasi di Jl. Laksdya Leo Wattimena, Passo, Kecamatan Baguala.',
    descEn: 'All display cars, credit consultation desks, and our official 3S workshop operate in 1 location at Jl. Laksdya Leo Wattimena, Passo, Baguala.',
    points: [
      'Unit display dan jadwal test drive terjadwal di Passo',
      'Konsultasi harga OTR Ambon, stok warna & serah terima unit',
      'Terintegrasi dengan bengkel resmi dan suku cadang 3S'
    ],
    pointsEn: [
      'Showroom display vehicles and scheduled test drives in Passo',
      'Ambon OTR pricing, color stock & handover consultation',
      'Integrated with official 3S workshop and genuine spare parts'
    ],
    metaLabel: 'Jam Operasional WIT',
    metaLabelEn: 'WIT Operating Hours',
    metaValue: 'Sen - Jum 08.00 - 16.30 · Sab 08.00 - 12.00',
    metaValueEn: 'Mon - Fri 08:00 - 16:30 · Sat 08:00 - 12:00',
    ctaLabel: 'Lihat Peta Showroom Passo',
    ctaLabelEn: 'View Passo Showroom Map',
    ctaHref: '/lokasi.html',
    secondaryLabel: 'Jadwalkan Kunjungan',
    secondaryLabelEn: 'Schedule Visit',
    secondaryHref: '/kontak.html?topik=Jadwal+Test+Drive'
  },
  {
    code: 'LAYANAN 02 · KOTA AMBON',
    codeEn: 'SERVICE 02 · AMBON CITY',
    badge: 'Harga OTR & Unit',
    badgeEn: 'OTR Price & Stock',
    title: 'Konsultasi Harga OTR & Kunjungan Kota Ambon',
    titleEn: 'Ambon City OTR Consultation & Visit Scheduling',
    desc: 'Tim sales dari Showroom Passo siap membantu konfirmasi harga OTR Ambon, ketersediaan warna unit pilihan, serta janji temu kunjungan di Sirimau, Nusaniwe, hingga Teluk Ambon.',
    descEn: 'Our Passo consultants assist with Ambon OTR pricing verification, unit color stock, and in-city consultation appointments across Sirimau, Nusaniwe, and Teluk Ambon.',
    points: [
      'Konfirmasi harga OTR Ambon terbaru serta program promo resmi',
      'Pemeriksaan ketersediaan varian dan warna unit di Showroom Passo',
      'Penjadwalan konsultasi unit keluarga maupun armada harian'
    ],
    pointsEn: [
      'Latest official Ambon OTR pricing and promo confirmation',
      'Variant and color availability check at Passo Showroom',
      'Scheduled personal or family vehicle consultation'
    ],
    metaLabel: 'Pusat Layanan',
    metaLabelEn: 'Service Hub',
    metaValue: 'Showroom Passo · Senin - Sabtu WIT',
    metaValueEn: 'Passo Showroom · Mon - Sat WIT',
    ctaLabel: 'Lihat Katalog 10 Unit',
    ctaLabelEn: 'Explore All 10 Models',
    ctaHref: '/katalog.html',
    secondaryLabel: 'Tanya OTR Kota Ambon',
    secondaryLabelEn: 'Ask Ambon City OTR',
    secondaryHref: '/kontak.html?topik=Tanya+Harga+%2F+Promo'
  },
  {
    code: 'LAYANAN 03 · NIAGA & INSTANSI',
    codeEn: 'SERVICE 03 · COMMERCIAL & FLEET',
    badge: 'Lini Usaha Lokal',
    badgeEn: 'Local Business Line',
    title: 'Pengadaan Armada Gran Max & Operasional',
    titleEn: 'Gran Max Fleet & Commercial Procurement',
    desc: 'Pendampingan pengadaan Gran Max Pick Up, Minibus, Blind Van, dan Luxio dari Showroom Passo untuk logistik toko, distribusi barang, koperasi, maupun perusahaan.',
    descEn: 'Dedicated fleet procurement for Gran Max Pick Up, Minibus, Blind Van, and Luxio out of Passo for retail logistics, distribution, cooperatives, and institutions.',
    points: [
      'Konsultasi pilihan varian 1.3L dan 1.5L sesuai muatan',
      'Informasi kebutuhan karoseri boks atau bak standar niaga',
      'Koordinasi dokumen faktur dan STNK untuk badan usaha'
    ],
    pointsEn: [
      'Payload guidance across 1.3L and 1.5L variants',
      'Custom box body or standard flat-deck utility guidance',
      'Invoice and registration handling for business entities'
    ],
    metaLabel: 'Lini Niaga',
    metaLabelEn: 'Commercial Lineup',
    metaValue: 'Gran Max Pick Up, Minibus & Luxio',
    metaValueEn: 'Gran Max Pick Up, Minibus & Luxio',
    ctaLabel: 'Lihat Lini Niaga',
    ctaLabelEn: 'View Commercial Lineup',
    ctaHref: '/katalog.html?cat=Niaga',
    secondaryLabel: 'Minta Penawaran Armada',
    secondaryLabelEn: 'Request Fleet Quote',
    secondaryHref: '/kontak.html?topik=Armada+Niaga&unit=Gran+Max+Pick+Up'
  },
  {
    code: 'LAYANAN 04 · LUAR PULAU AMBON',
    codeEn: 'SERVICE 04 · OUTSIDE AMBON ISLAND',
    badge: 'Seram, Lease & Sekitarnya',
    badgeEn: 'Seram, Lease & Nearby',
    title: 'Koordinasi Serah Terima Pembeli Luar Pulau',
    titleEn: 'Out-of-Island Handover Coordination',
    desc: 'Bagi pelanggan dari Pulau Seram dan Kepulauan Lease, transaksi tetap terpusat di Showroom Passo dengan pendampingan faktur, STNK/BPKB, dan jadwal serah terima unit.',
    descEn: 'For buyers from Seram Island and the Lease Islands, transactions stay centralized at Passo Showroom with complete invoice, STNK/BPKB, and handover coordination.',
    points: [
      'Konfirmasi kesiapan unit dan jadwal serah terima di Passo',
      'Penjelasan persyaratan dokumen domisili luar Kota Ambon',
      'Koordinasi penyeberangan dan pengiriman unit terencana'
    ],
    pointsEn: [
      'Confirm unit readiness and handover schedule at Passo',
      'Guidance on registration documents outside Ambon City',
      'Planned inter-island crossing and delivery coordination'
    ],
    metaLabel: 'Titik Serah Terima',
    metaLabelEn: 'Handover Point',
    metaValue: '1 Showroom Passo · Koordinasi Terjadwal',
    metaValueEn: '1 Passo Showroom · Scheduled Coordination',
    ctaLabel: 'Tanya Prosedur Luar Pulau',
    ctaLabelEn: 'Ask Out-of-Island Procedure',
    ctaHref: '/kontak.html?topik=Tanya+Harga+%2F+Promo',
    secondaryLabel: 'Hubungi Kantor (0911) 3682299',
    secondaryLabelEn: 'Call Office (0911) 3682299',
    secondaryHref: DEALER.phoneHref
  }
];

const regionalTabs = Array.from(document.querySelectorAll('#regional-nav .regional-tab'));
const regionalPanel = document.getElementById('regional-panel');
let activeRegionIdx = 0;

function renderRegionalPanel(idx, animate = true) {
  if (!regionalPanel || !REGIONS[idx]) return;
  const en = getLang() === 'en';
  const r = REGIONS[idx];
  const pts = en && r.pointsEn ? r.pointsEn : r.points;
  regionalPanel.innerHTML = `
    <div class="regional-panel-top">
      <span class="regional-code">${escapeHtml(en && r.codeEn ? r.codeEn : r.code)}</span>
      <span class="regional-badge">${escapeHtml(en && r.badgeEn ? r.badgeEn : r.badge)}</span>
    </div>
    <h3>${escapeHtml(en && r.titleEn ? r.titleEn : r.title)}</h3>
    <p class="regional-desc">${escapeHtml(en && r.descEn ? r.descEn : r.desc)}</p>
    <ul class="regional-points">
      ${pts.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
    </ul>
    <div class="regional-panel-foot">
      <div class="regional-meta">
        <span>${escapeHtml(en && r.metaLabelEn ? r.metaLabelEn : r.metaLabel)}</span>
        <strong>${escapeHtml(en && r.metaValueEn ? r.metaValueEn : r.metaValue)}</strong>
      </div>
      <div class="regional-actions">
        <a href="${r.ctaHref}" class="btn btn-primary btn-sm">${escapeHtml(en && r.ctaLabelEn ? r.ctaLabelEn : r.ctaLabel)}</a>
        <a href="${r.secondaryHref}" class="btn btn-outline-light btn-sm">${escapeHtml(en && r.secondaryLabelEn ? r.secondaryLabelEn : r.secondaryLabel)}</a>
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

window.addEventListener('ks:lang-change', () => {
  renderSalesWit();
  renderSalesInterest();
  renderRoster();
  renderRegionalPanel(activeRegionIdx, false);
});

requestAnimationFrame(() => initScrollChoreography());
