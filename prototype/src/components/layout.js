import { DEALER, FAQS, VEHICLES, buildWhatsAppUrl } from '../data/dealer-data.js';
import { initMotion } from './motion.js';
import { initPageTransition } from './page-transition.js';
import { getAmbonShowroomStatus } from '../utils/human-logic.js';
import { applyTranslations, getLang, setLang } from '../utils/i18n.js';

function renderMegaCars(filterCat = 'all') {
  const list = filterCat === 'all' ? VEHICLES : VEHICLES.filter((v) => v.category === filterCat);
  return list.map((v) => `
    <a href="/detail-mobil.html?id=${v.id}" class="mega-car-item">
      <div class="mega-car-thumb">
        <img src="${v.stageImage}" alt="Daihatsu ${v.name}" width="180" height="106" loading="lazy">
      </div>
      <div class="mega-car-meta">
        <strong>${v.name}</strong>
        <span>${v.priceRef > 0 ? `Mulai ${v.priceLabel}*` : 'Konfirmasi OTR'}</span>
      </div>
    </a>
  `).join('');
}

export function initLayout(activeKey = 'beranda') {
  const isModel = activeKey === 'katalog' || activeKey === 'detail';
  const isService = activeKey === 'servis' || activeKey === 'simulasi';
  const isDealer = activeKey === 'lokasi' || activeKey === 'tentang';
  const cls = (k) => (k === activeKey ? 'nav-link is-active' : 'nav-link');
  const witStatus = getAmbonShowroomStatus();

  const headerHtml = `
    <a class="skip-link" href="#main">Lewati ke konten utama</a>
    <header class="site-header" id="site-header">
      <div class="container header-inner">
        <a class="brand-lockup" href="/index.html" aria-label="Beranda Daihatsu Kharisma Sentosa Ambon">
          <img src="/assets/logo-daihatsu-4k.svg" alt="Logo Daihatsu" class="logo-daihatsu" width="142" height="25">
          <span class="brand-sep" aria-hidden="true"></span>
          <img src="/assets/logo-kharisma-ambon-cut.png" alt="Logo Kharisma Sentosa Ambon" class="logo-dealer" width="70" height="45">
        </a>

        <nav class="nav-desktop nav-center" aria-label="Navigasi utama">
          <button type="button" class="nav-link mega-trigger ${isModel ? 'is-active' : ''}" data-mega="mega-models" aria-expanded="false" aria-controls="mega-models">
            <span data-i18n="nav.models">Model Mobil</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <button type="button" class="nav-link mega-trigger ${isService ? 'is-active' : ''}" data-mega="mega-services" aria-expanded="false" aria-controls="mega-services">
            <span data-i18n="nav.services">Layanan</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <a href="/tim-sales.html" class="${cls('tim-sales')}" data-i18n="nav.sales">Tim Sales</a>
          <a href="/gallery-delivery.html" class="${cls('gallery-delivery')}" data-i18n="nav.delivery">Gallery Delivery</a>
          <a href="/berita.html" class="${cls('berita')}" data-i18n="nav.news">Berita</a>
          <button type="button" class="nav-link mega-trigger ${isDealer ? 'is-active' : ''}" data-mega="mega-dealer" aria-expanded="false" aria-controls="mega-dealer">
            <span data-i18n="nav.dealer">Dealer</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
        </nav>

        <div class="header-right">
          <div class="lang-switch" id="lang-switch" role="group" aria-label="Pilihan Bahasa / Language Switch">
            <button type="button" class="lang-btn ${getLang() === 'id' ? 'is-active' : ''}" data-set-lang="id" aria-pressed="${getLang() === 'id'}">ID</button>
            <button type="button" class="lang-btn ${getLang() === 'en' ? 'is-active' : ''}" data-set-lang="en" aria-pressed="${getLang() === 'en'}">EN</button>
          </div>
          <a href="/kontak.html" class="btn btn-primary btn-sm nav-cta-btn" data-i18n="nav.contact">Hubungi Kami</a>
          <button type="button" class="mobile-menu-btn" id="mobile-open" aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="mobile-drawer">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
        </div>
      </div>

      <!-- Full-Width Visual Mega-Menu: Model Mobil -->
      <div class="mega-panel" id="mega-models" aria-hidden="true">
        <div class="container mega-models-layout">
          <aside class="mega-side">
            <span class="mega-eyebrow">Segmen Unit</span>
            <div class="mega-filter-list" role="tablist" aria-label="Filter model di menu">
              <button type="button" class="mega-filter-btn is-active" data-mcat="all" role="tab" aria-selected="true">Semua Model <span>10</span></button>
              <button type="button" class="mega-filter-btn" data-mcat="SUV" role="tab" aria-selected="false">SUV <span>3</span></button>
              <button type="button" class="mega-filter-btn" data-mcat="MPV" role="tab" aria-selected="false">MPV <span>3</span></button>
              <button type="button" class="mega-filter-btn" data-mcat="Hatchback" role="tab" aria-selected="false">Hatchback <span>2</span></button>
              <button type="button" class="mega-filter-btn" data-mcat="Niaga" role="tab" aria-selected="false">Niaga <span>2</span></button>
            </div>
            <div class="mega-side-links">
              <a href="/katalog.html">Lihat Semua Katalog</a>
              <a href="/katalog.html#bandingkan">Bandingkan 2 Unit</a>
              <a href="/simulasi.html">Simulasi Kredit</a>
            </div>
          </aside>
          <div class="mega-car-grid" id="mega-car-grid">
            ${renderMegaCars('all')}
          </div>
        </div>
      </div>

      <!-- Full-Width Visual Mega-Menu: Layanan -->
      <div class="mega-panel" id="mega-services" aria-hidden="true">
        <div class="container mega-split-layout">
          <div class="mega-svc-grid">
            <a href="/simulasi.html" class="mega-svc-card">
              <div class="mega-svc-thumb">
                <img src="/assets/sections/leasing-desk-brochure.jpg" alt="Simulasi Kredit dan Trade-In" width="420" height="240" loading="lazy">
              </div>
              <strong>Simulasi Kredit &amp; Tukar Tambah</strong>
              <span>Atur DP mulai 20% &amp; estimasi cicilan</span>
            </a>
            <a href="/servis.html" class="mega-svc-card">
              <div class="mega-svc-thumb">
                <img src="/assets/sections/parts-workshop-macro.jpg" alt="Servis dan Bengkel Resmi 3S" width="420" height="240" loading="lazy">
              </div>
              <strong>Servis &amp; Suku Cadang Asli</strong>
              <span>Booking jadwal bengkel Passo (WIT)</span>
            </a>
            <a href="/kontak.html?topik=Jadwal+Test+Drive" class="mega-svc-card">
              <div class="mega-svc-thumb">
                <img src="/assets/sections/test-drive-coastal.jpg" alt="Jadwal Test Drive" width="420" height="240" loading="lazy">
              </div>
              <strong>Jadwal Test Drive</strong>
              <span>Uji coba unit langsung di Ambon</span>
            </a>
          </div>
          <aside class="mega-info-col">
            <span class="status-pill ${witStatus.isOpen ? 'is-open' : 'is-closed'}">
              <i class="status-dot" aria-hidden="true"></i>
              <span>${witStatus.badge}</span>
            </span>
            <p class="mega-info-detail">${witStatus.detail}</p>
            <div class="mega-hours">
              <span>Senin - Jumat: ${DEALER.hoursWeekday}</span>
              <span>Sabtu: ${DEALER.hoursSaturday}</span>
            </div>
            <a href="${DEALER.phoneHref}" class="mega-phone-link">${DEALER.phone}</a>
          </aside>
        </div>
      </div>

      <!-- Full-Width Visual Mega-Menu: Dealer -->
      <div class="mega-panel" id="mega-dealer" aria-hidden="true">
        <div class="container mega-split-layout">
          <div class="mega-dealer-grid">
            <a href="/lokasi.html" class="mega-svc-card">
              <div class="mega-svc-thumb">
                <img src="/assets/sections/test-drive-coastal.jpg" alt="Lokasi Showroom Passo Ambon" width="480" height="240" loading="lazy">
              </div>
              <strong>Lokasi Showroom Passo</strong>
              <span>Peta interaktif, alamat &amp; jam WIT</span>
            </a>
            <a href="/tentang.html" class="mega-svc-card">
              <div class="mega-svc-thumb">
                <img src="/assets/hero/hero-1-lineup.jpg" alt="Tentang PT Kharisma Sentosa Daihatsu Ambon" width="480" height="240" loading="lazy">
              </div>
              <strong>Tentang Kami</strong>
              <span>Profil dealer resmi 3S di Ambon</span>
            </a>
          </div>
          <aside class="mega-info-col">
            <span class="status-pill ${witStatus.isOpen ? 'is-open' : 'is-closed'}">
              <i class="status-dot" aria-hidden="true"></i>
              <span>${witStatus.badge}</span>
            </span>
            <p class="mega-info-detail">${witStatus.detail}</p>
            <p class="mega-info-addr">Jl. Laksdya Leo Wattimena, Passo, Baguala, Kota Ambon 97232</p>
            <a href="${DEALER.phoneHref}" class="mega-phone-link">${DEALER.phone}</a>
          </aside>
        </div>
      </div>
    </header>

    <div class="mega-backdrop" id="mega-backdrop" aria-hidden="true"></div>

    <div class="drawer-backdrop" id="drawer-backdrop" hidden></div>
    <aside class="mobile-drawer" id="mobile-drawer" aria-label="Menu seluler" aria-hidden="true">
      <div class="drawer-head">
        <strong>Menu Dealer</strong>
        <button type="button" class="icon-close-btn" id="mobile-close" aria-label="Tutup menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="drawer-status-row">
        <span class="status-pill ${witStatus.isOpen ? 'is-open' : 'is-closed'}">
          <i class="status-dot" aria-hidden="true"></i>
          <span>${witStatus.badge}</span>
        </span>
        <span class="drawer-status-detail">${witStatus.detail}</span>
      </div>
      <nav class="drawer-links" aria-label="Navigasi seluler">
        <span class="drawer-group-title">Model Mobil</span>
        <a href="/katalog.html">Semua Model (10 Unit)</a>
        <a href="/katalog.html#bandingkan">Bandingkan 2 Unit</a>
        <span class="drawer-group-title">Layanan</span>
        <a href="/simulasi.html">Simulasi Kredit &amp; Trade-In</a>
        <a href="/servis.html">Servis &amp; Bengkel Resmi</a>
        <a href="/kontak.html?topik=Jadwal+Test+Drive">Jadwal Test Drive</a>
        <span class="drawer-group-title" data-i18n="drawer.dealer">Dealer</span>
        <a href="/tim-sales.html" data-i18n="drawer.sales">Tim Sales</a>
        <a href="/gallery-delivery.html" data-i18n="drawer.delivery">Gallery Delivery</a>
        <a href="/lokasi.html" data-i18n="drawer.loc">Lokasi Showroom</a>
        <a href="/berita.html" data-i18n="drawer.news">Berita &amp; Panduan</a>
        <a href="/tentang.html" data-i18n="drawer.about">Tentang Kami</a>
        <a href="/kontak.html" data-i18n="drawer.contact">Hubungi Kami</a>
      </nav>
      <div class="drawer-foot">
        <div class="lang-switch lang-switch-drawer" id="mobile-lang-switch" role="group" aria-label="Pilihan Bahasa / Language Switch">
          <button type="button" class="lang-btn ${getLang() === 'id' ? 'is-active' : ''}" data-set-lang="id" aria-pressed="${getLang() === 'id'}">Indonesia (ID)</button>
          <button type="button" class="lang-btn ${getLang() === 'en' ? 'is-active' : ''}" data-set-lang="en" aria-pressed="${getLang() === 'en'}">English (EN)</button>
        </div>
        <a href="${DEALER.phoneHref}" class="btn btn-outline btn-full">${DEALER.phone}</a>
      </div>
    </aside>
  `;

  const footerHtml = `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <div class="footer-logos">
            <img src="/assets/logo-daihatsu-4k.svg" alt="Logo Daihatsu" class="footer-logo-d" width="128" height="23">
            <img src="/assets/logo-kharisma-ambon-cut.png" alt="Logo Kharisma Sentosa Ambon" class="footer-logo-k" width="64" height="41">
          </div>
          <p>${DEALER.name}. ${DEALER.address}.</p>
          <p style="margin-top:8px;">Telepon: <a href="${DEALER.phoneHref}" style="color:#fff; font-weight:700; text-decoration:underline;">${DEALER.phone}</a></p>
        </div>
        <div class="footer-col">
          <h3>Halaman</h3>
          <a href="/index.html">Beranda</a>
          <a href="/katalog.html">Model Mobil</a>
          <a href="/simulasi.html">Simulasi Kredit</a>
          <a href="/servis.html">Servis &amp; Bengkel</a>
          <a href="/tim-sales.html" data-i18n="nav.sales">Tim Sales</a>
          <a href="/gallery-delivery.html" data-i18n="nav.delivery">Gallery Delivery</a>
          <a href="/lokasi.html" data-i18n="drawer.loc">Lokasi Showroom</a>
          <a href="/berita.html">Berita &amp; Panduan</a>
          <a href="/tentang.html">Tentang Kami</a>
          <a href="/kontak.html">Hubungi Kami</a>
        </div>
        <div class="footer-col">
          <h3>Jam Operasional (WIT)</h3>
          <p style="margin:0 0 6px;">Senin - Jumat: ${DEALER.hoursWeekday}</p>
          <p style="margin:0 0 6px;">Sabtu: ${DEALER.hoursSaturday}</p>
          <p style="margin:0 0 14px;">Minggu &amp; Libur: Tutup</p>
          <p style="font-size:0.8rem;">Seluruh informasi harga OTR Ambon, promo berlaku, dan ketersediaan unit mengikuti konfirmasi resmi PT Kharisma Sentosa Daihatsu Ambon.</p>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>&copy; 2026 ${DEALER.name}.</span>
        <span>Harga OTR dan promo mengikuti konfirmasi resmi dealer.</span>
      </div>
    </footer>

    <div class="vw-dock-wrap ${activeKey === 'beranda' ? 'is-hidden-hero' : ''}" id="vw-dock" data-page="${activeKey}">
      <button type="button" class="dock-top-btn" id="dock-top-btn" aria-label="Kembali ke atas" hidden>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
      </button>
      <nav class="vw-dock" aria-label="Pintasan cepat dealer">
        <a href="/lokasi.html" class="dock-link${activeKey === 'lokasi' ? ' is-current' : ''}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>Lokasi</span>
        </a>
        <a href="/simulasi.html" class="dock-link${activeKey === 'simulasi' ? ' is-current' : ''}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
          <span>Simulasi</span>
        </a>
        <a href="/servis.html" class="dock-link${activeKey === 'servis' ? ' is-current' : ''}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
          <span>Servis</span>
        </a>
        <button type="button" class="dock-cta" id="faq-toggle" aria-expanded="false" aria-controls="faq-panel" aria-label="Buka Asisten FAQ Daihatsu Ambon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span>Tanya FAQ</span>
        </button>
      </nav>
    </div>

    <section class="faq-panel" id="faq-panel" role="dialog" aria-labelledby="faq-heading" hidden>
      <header class="faq-head">
        <div>
          <h2 id="faq-heading">Asisten FAQ Daihatsu Ambon</h2>
          <p>${witStatus.badge} &middot; ${witStatus.detail}</p>
        </div>
        <button type="button" class="icon-close-btn icon-close-light" id="faq-close" aria-label="Tutup FAQ">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </header>
      <div class="faq-messages" id="faq-messages" aria-live="polite"></div>
      <p class="faq-hint" id="faq-hint" hidden></p>
      <form class="faq-form" id="faq-form" novalidate>
        <label for="faq-input" class="sr-only">Ketik pertanyaan FAQ</label>
        <input type="text" id="faq-input" placeholder="Tulis pertanyaan, cth: harga xenia..." autocomplete="off">
        <button type="submit" aria-label="Kirim pertanyaan">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </form>
    </section>
  `;

  const headerMount = document.getElementById('site-header-mount');
  const footerMount = document.getElementById('site-footer-mount');
  if (headerMount) headerMount.innerHTML = headerHtml;
  if (footerMount) footerMount.innerHTML = footerHtml;

  // Header scroll state + VW Floating Dock reveal
  const header = document.getElementById('site-header');
  const vwDock = document.getElementById('vw-dock');
  const dockTopBtn = document.getElementById('dock-top-btn');
  const faqPanelRef = document.getElementById('faq-panel');
  const isHomePage = activeKey === 'beranda';

  function updateScrollChrome() {
    const y = window.scrollY || 0;
    if (header) header.classList.toggle('is-scrolled', y > 10);
    if (vwDock && isHomePage) {
      const faqOpen = faqPanelRef && !faqPanelRef.hidden;
      vwDock.classList.toggle('is-hidden-hero', y < 160 && !faqOpen);
    }
    if (dockTopBtn) {
      dockTopBtn.hidden = y <= 480;
    }
  }
  updateScrollChrome();
  window.addEventListener('scroll', updateScrollChrome, { passive: true });
  dockTopBtn?.addEventListener('click', () => {
    if (window.__ksLenis) window.__ksLenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Full-Width Visual Mega-Menu Controller (smooth open/close CSS transitions)
  const megaTriggers = Array.from(document.querySelectorAll('.mega-trigger'));
  const megaPanels = Array.from(document.querySelectorAll('.mega-panel'));
  const megaBackdrop = document.getElementById('mega-backdrop');
  let activeMegaId = null;

  function closeAllMegas() {
    activeMegaId = null;
    megaPanels.forEach((p) => {
      p.classList.remove('is-open');
      p.setAttribute('aria-hidden', 'true');
    });
    megaTriggers.forEach((b) => {
      b.setAttribute('aria-expanded', 'false');
      b.classList.remove('is-open');
    });
    if (megaBackdrop) {
      megaBackdrop.classList.remove('is-open');
      megaBackdrop.setAttribute('aria-hidden', 'true');
    }
  }

  function openMega(id) {
    if (activeMegaId === id) {
      closeAllMegas();
      return;
    }
    const panel = document.getElementById(id);
    const trigger = megaTriggers.find((b) => b.dataset.mega === id);
    if (!panel || !trigger) return;

    megaPanels.forEach((p) => {
      const match = p.id === id;
      p.classList.toggle('is-open', match);
      p.setAttribute('aria-hidden', String(!match));
    });
    megaTriggers.forEach((b) => {
      const match = b.dataset.mega === id;
      b.setAttribute('aria-expanded', String(match));
      b.classList.toggle('is-open', match);
    });
    activeMegaId = id;
    if (megaBackdrop) {
      megaBackdrop.classList.add('is-open');
      megaBackdrop.setAttribute('aria-hidden', 'false');
    }
  }

  megaTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openMega(btn.dataset.mega);
    });
  });

  megaBackdrop?.addEventListener('click', closeAllMegas);
  document.addEventListener('click', (e) => {
    if (activeMegaId && !e.target.closest('.mega-panel, .mega-trigger')) {
      closeAllMegas();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeMegaId) closeAllMegas();
  });

  // Live filter inside Model Mobil mega-menu
  const megaCarGrid = document.getElementById('mega-car-grid');
  const megaFilterBtns = Array.from(document.querySelectorAll('.mega-filter-btn'));
  megaFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      megaFilterBtns.forEach((x) => {
        const a = x === btn;
        x.classList.toggle('is-active', a);
        x.setAttribute('aria-selected', String(a));
      });
      if (megaCarGrid) megaCarGrid.innerHTML = renderMegaCars(btn.dataset.mcat);
    });
  });

  // Mobile drawer
  const mobileOpen = document.getElementById('mobile-open');
  const mobileClose = document.getElementById('mobile-close');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  function setDrawer(open) {
    if (!drawer || !mobileOpen || !backdrop) return;
    if (open) closeAllMegas();
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    mobileOpen.setAttribute('aria-expanded', String(open));
    backdrop.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (window.__ksLenis) {
      if (open) window.__ksLenis.stop();
      else window.__ksLenis.start();
    }
    if (open && mobileClose) mobileClose.focus();
  }
  mobileOpen?.addEventListener('click', () => setDrawer(true));
  mobileClose?.addEventListener('click', () => setDrawer(false));
  backdrop?.addEventListener('click', () => setDrawer(false));

  // Human-Smart FAQ Assistant (rule-based + live WIT + vehicle lookup)
  const faqToggle = document.getElementById('faq-toggle');
  const faqPanel = document.getElementById('faq-panel');
  const faqClose = document.getElementById('faq-close');
  const faqMessages = document.getElementById('faq-messages');
  const faqForm = document.getElementById('faq-form');
  const faqInput = document.getElementById('faq-input');
  const faqHint = document.getElementById('faq-hint');
  let faqInit = false;

  function appendMsg(text, role, opts = {}) {
    const box = document.createElement('div');
    box.className = `faq-msg ${role === 'user' ? 'faq-user' : 'faq-bot'}`;
    const p = document.createElement('p');
    p.style.margin = '0';
    p.textContent = text;
    box.appendChild(p);
    if (opts.links && opts.links.length) {
      const lwrap = document.createElement('div');
      lwrap.className = 'faq-links';
      opts.links.forEach((lnk) => {
        const a = document.createElement('a');
        a.href = lnk.href;
        a.className = lnk.primary ? 'faq-link-pill is-primary' : 'faq-link-pill';
        if (lnk.external) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        a.textContent = lnk.label;
        lwrap.appendChild(a);
      });
      box.appendChild(lwrap);
    }
    if (opts.chips && opts.chips.length) {
      const wrap = document.createElement('div');
      wrap.className = 'faq-chips';
      opts.chips.forEach((f) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'faq-chip';
        b.textContent = f.question;
        b.addEventListener('click', () => handleFaq(f.question, f));
        wrap.appendChild(b);
      });
      box.appendChild(wrap);
    }
    faqMessages.appendChild(box);
    faqMessages.scrollTop = faqMessages.scrollHeight;
  }

  function findVehiclesFromQuery(lower) {
    const hits = [];
    const seen = new Set();
    const pushIf = (v) => {
      if (v && !seen.has(v.id)) {
        seen.add(v.id);
        hits.push(v);
      }
    };

    if (lower.includes('rocky hybrid') || lower.includes('e-smart') || lower.includes('hybrid')) {
      pushIf(VEHICLES.find((v) => v.id === 'rocky-hybrid'));
    }
    if (lower.includes('pick up') || lower.includes('pickup') || lower.includes('bak')) {
      pushIf(VEHICLES.find((v) => v.id === 'gran-max-pickup'));
    }
    if (lower.includes('minibus') || lower.includes('blind van')) {
      pushIf(VEHICLES.find((v) => v.id === 'gran-max-minibus'));
    }

    for (const v of VEHICLES) {
      if (seen.has(v.id)) continue;
      if (v.id === 'rocky-hybrid' && lower.includes('rocky') && lower.includes('hybrid')) continue;
      const short = v.name.toLowerCase().replace('all new ', '').replace('new ', '').replace(' e-smart hybrid', '').trim();
      if (short && lower.includes(short)) pushIf(v);
    }
    return hits;
  }

  function buildFallbackLinks(userQuestion) {
    const links = [
      {
        label: 'Tanyakan via Form (Terisi Otomatis)',
        href: `/kontak.html?topik=Pertanyaan+Umum&pesan=${encodeURIComponent(userQuestion)}`,
        primary: true
      }
    ];
    const dealerWaUrl = buildWhatsAppUrl(
      DEALER.whatsapp,
      `Halo admin PT Kharisma Sentosa Daihatsu Ambon, saya ingin bertanya: ${userQuestion}`
    );
    if (dealerWaUrl) {
      links.push({ label: 'WhatsApp Dealer', href: dealerWaUrl, external: true });
    } else {
      links.push({ label: 'Pilih Tim Sales', href: '/tim-sales.html' });
    }
    links.push({ label: `Telepon ${DEALER.phone}`, href: DEALER.phoneHref });
    return links;
  }

  const suggestedFaqs = FAQS.filter((f) => f.suggested !== false);

  function handleFaq(raw, direct) {
    faqHint.hidden = true;
    const q = String(raw || '').trim();
    if (!q) {
      faqHint.textContent = 'Silakan ketik pertanyaan Anda terlebih dahulu.';
      faqHint.hidden = false;
      return;
    }
    appendMsg(q, 'user');
    faqInput.value = '';
    if (direct) {
      appendMsg(direct.answer, 'bot');
      return;
    }

    const lower = q.toLowerCase();

    // Very short or noisy unclear input -> honest clarifying prompt
    if (lower.length < 3 || /^[^a-z0-9]+$/i.test(lower)) {
      appendMsg(
        'Ketik minimal satu kata kunci atau topik, misalnya nama mobil (Xenia, Terios, Rocky), kredit, servis, atau jam buka showroom.',
        'bot',
        { chips: suggestedFaqs.slice(0, 3) }
      );
      return;
    }

    // Polite greetings
    if (/^(halo|hai|hello|permisi|selamat (pagi|siang|sore|malam))\b/.test(lower) && lower.length < 30) {
      const st = getAmbonShowroomStatus();
      appendMsg(
        `Halo! Saat ini ${st.badge.toLowerCase()} (${st.detail}). Ada info unit Daihatsu, simulasi kredit, atau jadwal servis yang ingin Anda tanyakan?`,
        'bot',
        { chips: suggestedFaqs.slice(0, 3) }
      );
      return;
    }
    if (/terima ?kasih|makasih|thanks/.test(lower)) {
      appendMsg(`Sama-sama. Silakan hubungi kantor kami di ${DEALER.phone} bila butuh bantuan lanjutan.`, 'bot');
      return;
    }

    // Live WIT status intent
    if (/buka sekarang|sedang buka|masih buka|jam buka|operasional|tutup|hari minggu/.test(lower)) {
      const st = getAmbonShowroomStatus();
      appendMsg(
        `Status saat ini (WIT): ${st.badge}, ${st.detail}. Jadwal rutin: Senin - Jumat ${DEALER.hoursWeekday}, Sabtu ${DEALER.hoursSaturday}. Minggu & libur nasional tutup.`,
        'bot',
        { links: [{ label: 'Lokasi Showroom', href: '/lokasi.html' }] }
      );
      return;
    }

    // Test Drive & Trade-In intents
    if (/test ?drive|uji coba|coba nyetir|coba mobil/.test(lower)) {
      const cars = findVehiclesFromQuery(lower);
      const unitParam = cars[0] ? `&unit=${encodeURIComponent(cars[0].name)}` : '';
      appendMsg(
        'Jadwal test drive di showroom Passo dibuka Senin sampai Sabtu (waktu WIT). Anda bisa memilih unit dan rencana tanggal kunjungan secara online.',
        'bot',
        { links: [{ label: 'Jadwalkan Test Drive', href: `/kontak.html?topik=Jadwal+Test+Drive${unitParam}`, primary: true }] }
      );
      return;
    }

    if (/tukar tambah|trade ?in|mobil lama|tukar unit/.test(lower)) {
      appendMsg(
        'PT Kharisma Sentosa melayani tukar tambah unit lama Anda dengan mobil baru Daihatsu. Isi merek, tipe, dan tahun kendaraan lama Anda untuk taksasi awal tim sales.',
        'bot',
        { links: [{ label: 'Form Tukar Tambah', href: `/kontak.html?topik=Tukar+Tambah&pesan=${encodeURIComponent(q)}`, primary: true }] }
      );
      return;
    }

    // Compare or multi-model / ambiguous vehicle questions
    const matchedCars = findVehiclesFromQuery(lower);
    if (matchedCars.length >= 2) {
      const summary = matchedCars
        .slice(0, 2)
        .map((c) => `${c.name} (${c.seatsShort} kursi, ${c.priceRef > 0 ? `mulai ${c.priceLabel}*` : c.priceLabel})`)
        .join(' vs ');
      appendMsg(
        `Anda menyebut lebih dari satu model: ${summary}. Gunakan fitur Bandingkan 2 Unit untuk melihat selisih dimensi, mesin, dan harganya berdampingan.`,
        'bot',
        {
          links: [
            { label: 'Bandingkan 2 Unit', href: `/katalog.html?compare=${matchedCars[0].id}#bandingkan`, primary: true },
            { label: `Detail ${matchedCars[0].name}`, href: `/detail-mobil.html?id=${matchedCars[0].id}` }
          ]
        }
      );
      return;
    }

    if (matchedCars.length === 1 && !/kredit|dp|cicil|angsuran|seram|masohi|karoseri|indent|stok/.test(lower)) {
      const matchedCar = matchedCars[0];
      const priceText = matchedCar.priceRef > 0
        ? `harga referensi mulai ${matchedCar.priceLabel}* (konfirmasi OTR Ambon final ke tim sales)`
        : 'harga mengikuti konfirmasi OTR Ambon ke tim sales';
      const links = [{ label: `Detail ${matchedCar.name}`, href: `/detail-mobil.html?id=${matchedCar.id}`, primary: true }];
      if (matchedCar.priceRef > 0) {
        links.push({ label: 'Simulasi Kredit', href: `/simulasi.html?model=${matchedCar.id}` });
      } else {
        links.push({ label: 'Tanya OTR Ambon', href: `/kontak.html?unit=${encodeURIComponent(matchedCar.name)}&topik=Tanya+Harga+%2F+Promo` });
      }
      appendMsg(
        `Daihatsu ${matchedCar.name} (${matchedCar.category}): ${matchedCar.seats}, mesin ${matchedCar.engineShort}, transmisi ${matchedCar.transShort}, ${priceText}.`,
        'bot',
        { links }
      );
      return;
    }

    if (/bandingkan|perbandingan|rekomendasi|pilih mobil|mending mana/.test(lower)) {
      appendMsg(
        'Untuk membandingkan dua model Daihatsu secara berdampingan atau melihat panduan memilih mobil sesuai rute Ambon, silakan cek halaman berikut:',
        'bot',
        {
          links: [
            { label: 'Bandingkan 2 Unit', href: '/katalog.html#bandingkan', primary: true },
            { label: 'Panduan Mobil Keluarga', href: '/artikel.html?slug=pertimbangan-memilih-mobil-keluarga-ambon' }
          ]
        }
      );
      return;
    }

    // Scored Keyword FAQ Match across expanded FAQS
    let best = null;
    let bestScore = 0;
    let secondScore = 0;
    for (const f of FAQS) {
      let score = 0;
      for (const kw of f.keywords) {
        if (lower.includes(kw)) score += kw.includes(' ') ? 4 : 2;
      }
      if (score > bestScore) {
        secondScore = bestScore;
        bestScore = score;
        best = f;
      } else if (score > secondScore) {
        secondScore = score;
      }
    }

    // Handle ambiguous tie across different FAQ categories
    if (best && bestScore >= 2 && bestScore === secondScore) {
      appendMsg(
        `Pertanyaan Anda mencakup beberapa topik sekaligus. Pilih informasi paling dekat di bawah atau lanjutkan ke tim kami:`,
        'bot',
        {
          links: buildFallbackLinks(q),
          chips: suggestedFaqs.slice(0, 3)
        }
      );
      return;
    }

    if (best && bestScore >= 2) {
      appendMsg(best.answer, 'bot');
    } else {
      appendMsg(
        'Maaf, pertanyaan ini membutuhkan konfirmasi langsung tim dealer kami karena di luar daftar FAQ otomatis. Silakan kirim langsung pertanyaan Anda (teks sudah terisi otomatis):',
        'bot',
        {
          links: buildFallbackLinks(q),
          chips: suggestedFaqs.slice(0, 3)
        }
      );
    }
  }

  function setFaq(open) {
    faqPanel.hidden = !open;
    faqToggle.setAttribute('aria-expanded', String(open));
    updateScrollChrome();
    if (open && !faqInit) {
      faqInit = true;
      appendMsg('Halo! Saya asisten FAQ otomatis dealer (bukan AI generatif). Pilih topik cepat atau ketik pertanyaan Anda:', 'bot', { chips: suggestedFaqs });
    }
    if (open) faqInput.focus();
  }
  faqToggle?.addEventListener('click', () => setFaq(faqPanel.hidden));
  faqClose?.addEventListener('click', () => {
    setFaq(false);
    faqToggle?.focus();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && faqPanel && !faqPanel.hidden) {
      setFaq(false);
      faqToggle?.focus();
    }
  });
  faqForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    handleFaq(faqInput.value, null);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (faqPanel && !faqPanel.hidden) setFaq(false);
      else if (drawer && drawer.classList.contains('is-open')) setDrawer(false);
      else if (activeMegaId) closeAllMegas();
    }
  });

  // Bilingual Language Switcher (ID / EN)
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLang(btn.dataset.setLang);
    });
  });

  applyTranslations(document);
  initMotion();
  initPageTransition();
}
