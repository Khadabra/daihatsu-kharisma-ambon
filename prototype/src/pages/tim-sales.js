import gsap from 'gsap';
import { initLayout } from '../components/layout.js';
import { initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { SALES_TEAM, DELIVERY_GALLERY, VEHICLES, DEALER, buildWhatsAppUrl } from '../data/dealer-data.js';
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

// 3. Render Symmetrical 4x2 Opsi B Showroom Roster (All Sales Konsultan)
const grid = document.getElementById('sales-page-grid');

function renderGridCard(s) {
  return `
    <article class="sales-member-card sales-card-opsi-b" data-sales-card="${s.id}" data-open-wa="${s.id}" tabindex="0" role="button" aria-label="Hubungi ${escapeHtml(s.name)} via WhatsApp">
      <div class="sales-member-media is-portrait">
        <img src="${s.image}" alt="${escapeHtml(s.name)} - ${escapeHtml(s.role)}" width="800" height="1000" loading="lazy">
        <div class="sales-card-badges">
          <span class="sales-idx-pill">${s.index}</span>
        </div>
      </div>

      <div class="sales-member-body">
        <div class="sales-member-head">
          <h3>${escapeHtml(s.name)}</h3>
          <p class="sales-member-role">${escapeHtml(s.role)}</p>
        </div>

        <div class="sales-member-foot">
          <div class="sales-member-cov">
            <span>${escapeHtml(s.showroom || 'Showroom Passo, Ambon')}</span>
          </div>
          <span class="sales-member-cta">
            <span>Hubungi</span>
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

  const defaultTopic = last?.summary
    ? `Konsultasi ${last.summary}`
    : 'Tanya Harga OTR Ambon & Promo';
  const unitOptions = Array.from(new Set([
    ...(last?.summary ? [`Konsultasi ${last.summary}`] : []),
    'Tanya Harga OTR Ambon & Promo',
    'Simulasi Kredit & DP',
    'Jadwal Test Drive Showroom Passo',
    'Pengadaan Armada Gran Max Niaga'
  ]));

  const composeText = (topic) =>
    `Halo ${salesObj.name} (Sales Konsultan Daihatsu Kharisma Sentosa Ambon), saya ingin ${topic.toLowerCase()}.`;

  const hasWa = buildWhatsAppUrl(salesObj.whatsapp || salesObj.phone || DEALER.whatsapp, composeText(defaultTopic));

  waBody.innerHTML = `
    <div class="wa-modal-profile">
      <img src="${salesObj.image}" alt="${escapeHtml(salesObj.name)}" width="160" height="200">
      <div>
        <span class="wa-modal-eyebrow">Showroom Passo, Ambon</span>
        <h2 id="wa-modal-title">${escapeHtml(salesObj.name)}</h2>
        <p>${escapeHtml(salesObj.role)}</p>
      </div>
    </div>

    <div class="wa-modal-copy">
      <p class="wa-modal-confirm-q">Konfirmasi lanjut ke WhatsApp konsultan <strong>${escapeHtml(salesObj.name)}</strong>?</p>
      <label class="wa-topic-label" for="wa-topic-select">Topik / Unit (Opsional)</label>
      <select id="wa-topic-select" class="wa-topic-select">
        ${unitOptions.map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join('')}
      </select>
    </div>

    <div class="wa-modal-fallback" id="wa-modal-fallback" hidden>
      <p>Nomor WhatsApp pribadi ${escapeHtml(salesObj.name)} belum diisi admin. Gunakan saluran resmi di bawah atau salin pesan:</p>
      <div class="wa-fallback-links">
        <a href="${DEALER.phoneHref}" class="btn btn-outline btn-sm">Telepon ${DEALER.phone}</a>
        <a href="/kontak.html" class="btn btn-outline btn-sm" id="wa-fallback-form">Form Kontak</a>
        <button type="button" class="btn btn-outline btn-sm" id="wa-copy-msg">Salin Pesan</button>
      </div>
    </div>

    <div class="wa-modal-actions">
      <button type="button" class="btn btn-outline" id="wa-modal-cancel">Batal</button>
      ${hasWa
        ? `<a href="${hasWa}" target="_blank" rel="noopener noreferrer" class="btn btn-wa" id="wa-confirm-go">Lanjut ke WhatsApp</a>`
        : `<button type="button" class="btn btn-wa" id="wa-confirm-go">Lanjut ke WhatsApp</button>`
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

// 4B. Gallery Delivery Section (Achievement Serah Terima Unit Ambon)
const delivGrid = document.getElementById('delivery-grid');
const delivTabs = Array.from(document.querySelectorAll('#delivery-filters .deliv-tab'));

function renderDeliveryGallery(cat = 'all', animate = false) {
  if (!delivGrid) return;
  const items = cat === 'all' ? DELIVERY_GALLERY : DELIVERY_GALLERY.filter((d) => d.category === cat);
  delivGrid.innerHTML = items.map((d) => `
    <article class="delivery-card">
      <div class="delivery-media">
        <img src="${d.image}" alt="${escapeHtml(d.title)}" width="960" height="720" loading="lazy">
        <span class="delivery-badge">${escapeHtml(d.model)}</span>
      </div>
      <div class="delivery-body">
        <span class="delivery-cat">${escapeHtml(d.categoryLabel)}</span>
        <h3>${escapeHtml(d.title)}</h3>
        <p class="delivery-caption">${escapeHtml(d.caption)}</p>
        <div class="delivery-foot">
          <span>Pendamping: <strong>${escapeHtml(d.salesName)}</strong></span>
          <span>Showroom Passo</span>
        </div>
      </div>
    </article>
  `).join('');

  if (animate && !reduced) {
    gsap.fromTo(
      delivGrid.children,
      { opacity: 0.01, y: 16 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.055, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }
}

if (delivGrid) {
  renderDeliveryGallery('all', false);
  delivTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.dfilter || 'all';
      delivTabs.forEach((t) => {
        const a = t === tab;
        t.classList.toggle('is-active', a);
        t.setAttribute('aria-selected', String(a));
      });
      renderDeliveryGallery(cat, true);
    });
  });
}

// 5. Interactive 2-Column Single-Showroom Service Scope Selector
const REGIONS = [
  {
    code: 'LOKASI TUNGGAL · SHOWROOM 3S PASSO',
    badge: 'Showroom & Test Drive',
    title: 'Showroom Resmi Daihatsu Passo, Ambon',
    desc: 'Seluruh unit display, ruang konsultasi kredit, dan bengkel resmi 3S kami berpusat di 1 lokasi di Jl. Laksdya Leo Wattimena, Passo, Kecamatan Baguala.',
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
    code: 'LAYANAN 02 · KOTA AMBON',
    badge: 'Konsultasi & Dokumen',
    title: 'Pendampingan Kredit & Jemput Berkas',
    desc: 'Tim sales dari Showroom Passo siap membantu simulasi DP, pengecekan kelengkapan berkas leasing, dan janji temu konsultasi di area Sirimau, Nusaniwe, hingga Teluk Ambon.',
    points: [
      'Simulasi angsuran transparan sesuai tenor 12 hingga 60 bulan',
      'Koordinasi survei dan jemput dokumen persyaratan kredit',
      'Taksiran awal tukar tambah kendaraan lama ke unit baru'
    ],
    metaLabel: 'Pusat Layanan',
    metaValue: 'Showroom Passo · Senin - Sabtu WIT',
    ctaLabel: 'Buka Simulasi Kredit',
    ctaHref: '/simulasi.html',
    secondaryLabel: 'Tanya OTR Kota Ambon',
    secondaryHref: '/kontak.html?topik=Tanya+Harga+%2F+Promo'
  },
  {
    code: 'LAYANAN 03 · NIAGA & INSTANSI',
    badge: 'Lini Usaha Lokal',
    title: 'Pengadaan Armada Gran Max & Operasional',
    desc: 'Pendampingan pengadaan Gran Max Pick Up, Minibus, Blind Van, dan Luxio dari Showroom Passo untuk logistik toko, distribusi barang, koperasi, maupun perusahaan.',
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
    code: 'LAYANAN 04 · LUAR PULAU AMBON',
    badge: 'Seram, Lease & Sekitarnya',
    title: 'Koordinasi Serah Terima Pembeli Luar Pulau',
    desc: 'Bagi pelanggan dari Pulau Seram dan Kepulauan Lease, transaksi tetap terpusat di Showroom Passo dengan pendampingan faktur, STNK/BPKB, dan jadwal serah terima unit.',
    points: [
      'Konfirmasi kesiapan unit dan jadwal serah terima di Passo',
      'Penjelasan persyaratan dokumen domisili luar Kota Ambon',
      'Koordinasi penyeberangan dan pengiriman unit terencana'
    ],
    metaLabel: 'Titik Serah Terima',
    metaValue: '1 Showroom Passo · Koordinasi Terjadwal',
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
