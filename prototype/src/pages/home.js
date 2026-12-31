import EmblaCarousel from 'embla-carousel';
import Autoplay from 'embla-carousel-autoplay';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initLayout } from '../components/layout.js';
import { initPanoramaStrips, initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { VEHICLES, ARTICLES, formatRupiah } from '../data/dealer-data.js';
import { getAmbonShowroomStatus } from '../utils/human-logic.js';
import { getLang } from '../utils/i18n.js';

gsap.registerPlugin(ScrollTrigger);
initLayout('beranda');

const reduced = isReducedMotion();

const homeBentoStatus = document.getElementById('home-bento-status');
const workshopWitEl = document.getElementById('sb-workshop-wit');
function renderHomeWit() {
  const witStatus = getAmbonShowroomStatus(new Date(), getLang());
  if (homeBentoStatus) {
    homeBentoStatus.innerHTML = `
      <span class="status-pill ${witStatus.isOpen ? 'is-open' : 'is-closed'}">
        <i class="status-dot" aria-hidden="true"></i>
        <span>${witStatus.badge} &middot; ${witStatus.detail}</span>
      </span>
    `;
  }
  if (workshopWitEl) {
    workshopWitEl.textContent = `${witStatus.badge} · Passo`;
  }
}
renderHomeWit();

// 1. Hero Full-Bleed Photographic Carousel (Embla + Synchronized Progress Rail)
const heroViewport = document.getElementById('hero-viewport');
const heroSegBtns = Array.from(document.querySelectorAll('.hero-seg-btn'));
const heroPrev = document.getElementById('hero-prev');
const heroNext = document.getElementById('hero-next');
const heroCarouselEl = document.querySelector('.hero-carousel');

if (heroViewport) {
  const slides = Array.from(heroViewport.querySelectorAll('.hero-photo-slide'));
  const AUTO_DELAY = 6500;
  const plugins = reduced
    ? []
    : [Autoplay({ delay: AUTO_DELAY, stopOnInteraction: false, stopOnMouseEnter: true })];

  const heroEmbla = EmblaCarousel(heroViewport, { loop: true, duration: 30, watchDrag: true }, plugins);
  const heroVideo = document.getElementById('hero-rocky-video');
  const heroVidToggle = document.getElementById('hero-vid-toggle');
  let heroDragged = false;
  let fillTween = null;

  if (heroVideo && reduced) {
    heroVideo.pause();
  }

  heroVidToggle?.addEventListener('click', () => {
    if (!heroVideo) return;
    if (heroVideo.paused) {
      heroVideo.play().catch(() => {});
      heroVidToggle.setAttribute('aria-label', 'Jeda video latar');
      heroVidToggle.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    } else {
      heroVideo.pause();
      heroVidToggle.setAttribute('aria-label', 'Putar video latar');
      heroVidToggle.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20"/></svg>';
    }
  });

  heroEmbla.on('pointerDown', () => {
    heroDragged = false;
    heroViewport.classList.add('is-dragging');
  });
  heroEmbla.on('scroll', () => {
    heroDragged = true;
  });
  heroEmbla.on('pointerUp', () => {
    heroViewport.classList.remove('is-dragging');
  });
  heroViewport.addEventListener('click', (e) => {
    if (heroDragged && e.target.closest('a')) {
      e.preventDefault();
      heroDragged = false;
    }
  }, true);

  function runHeroProgress(activeIdx) {
    if (fillTween) {
      fillTween.kill();
      fillTween = null;
    }
    heroSegBtns.forEach((btn, i) => {
      const fill = btn.querySelector('.hero-seg-fill');
      const isActive = i === activeIdx;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      if (fill) {
        gsap.set(fill, { scaleX: isActive && reduced ? 1 : 0, transformOrigin: 'left center' });
      }
    });
    if (!reduced) {
      const activeFill = heroSegBtns[activeIdx]?.querySelector('.hero-seg-fill');
      if (activeFill) {
        fillTween = gsap.fromTo(
          activeFill,
          { scaleX: 0 },
          { scaleX: 1, duration: AUTO_DELAY / 1000, ease: 'none' }
        );
      }
    }
  }

  function animateActiveHeroSlide(idx) {
    slides.forEach((s, i) => s.setAttribute('aria-hidden', String(i !== idx)));
    if (heroVidToggle) heroVidToggle.hidden = idx !== 0;
    if (heroVideo && !reduced) {
      if (idx === 0 && heroVidToggle?.getAttribute('aria-label') !== 'Putar video latar') {
        heroVideo.play().catch(() => {});
      } else if (idx !== 0) {
        heroVideo.pause();
      }
    }
    if (reduced) return;
    const slide = slides[idx];
    if (!slide) return;
    const img = slide.querySelector('img.hero-bg-photo');
    const copy = slide.querySelector('.hero-photo-copy');
    if (img) {
      gsap.fromTo(img, { scale: 1.05 }, { scale: 1, duration: 1.15, ease: 'power3.out', overwrite: 'auto' });
    }
    if (copy) {
      gsap.fromTo(copy, { opacity: 0.2, y: 14 }, { opacity: 1, y: 0, duration: 0.62, ease: 'power3.out', overwrite: 'auto' });
    }
  }

  const onHeroSelect = () => {
    const idx = heroEmbla.selectedScrollSnap();
    runHeroProgress(idx);
    animateActiveHeroSlide(idx);
  };

  const resetHeroAutoplay = () => {
    const ap = heroEmbla.plugins()?.autoplay;
    if (ap && typeof ap.reset === 'function') ap.reset();
  };

  heroEmbla.on('select', onHeroSelect);
  onHeroSelect();

  window.addEventListener('ks:page-revealed', () => {
    runHeroProgress(heroEmbla.selectedScrollSnap());
    resetHeroAutoplay();
  }, { once: true });

  heroPrev?.addEventListener('click', () => { heroEmbla.scrollPrev(); resetHeroAutoplay(); });
  heroNext?.addEventListener('click', () => { heroEmbla.scrollNext(); resetHeroAutoplay(); });
  heroSegBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      heroEmbla.scrollTo(Number(btn.dataset.slide));
      resetHeroAutoplay();
    });
  });

  if (!reduced && heroCarouselEl) {
    heroCarouselEl.addEventListener('mouseenter', () => fillTween && fillTween.pause());
    heroCarouselEl.addEventListener('mouseleave', () => fillTween && fillTween.resume());
  }
}

// 2. VW-Style Horizon-Break Horizontal Catalog Showcase (Embla)
const catalogViewport = document.getElementById('vw-catalog-viewport');
const catalogTrack = document.getElementById('lineup-grid');
const vwPrev = document.getElementById('vw-prev');
const vwNext = document.getElementById('vw-next');
const catTabs = Array.from(document.querySelectorAll('#katalog .cat-tab'));

let catalogEmbla = null;

let currentHomeCat = 'all';

function renderCatalogCards(filterCat, immediate = false) {
  if (!catalogTrack) return;
  currentHomeCat = filterCat;
  const en = getLang() === 'en';
  const list = filterCat === 'all' ? VEHICLES : VEHICLES.filter((v) => v.category === filterCat);
  catalogTrack.innerHTML = list.map((v) => `
    <article class="vw-car-card" data-category="${v.category}">
      <a href="/detail-mobil.html?id=${v.id}" class="vw-card-link" draggable="false">
        <div class="vw-card-stage">
          <div class="vw-card-backdrop vw-bg-${v.category.toLowerCase()}" style="background-image:url('${v.stageBackdrop}')" aria-hidden="true"></div>
          <span class="vw-card-shadow" aria-hidden="true"></span>
          <img
            src="${v.stageImage}"
            alt="Daihatsu ${v.name}"
            class="vw-card-car"
            draggable="false"
            width="640"
            height="380"
            loading="lazy"
          >
        </div>
        <div class="vw-card-info">
          <h3 class="vw-card-name">${v.name}</h3>
          <p class="vw-card-meta">${en ? (v.seatsEn || v.seats) : v.seats} &middot; ${v.priceRef > 0 ? `${en ? 'Starts' : 'Mulai'} ${v.priceLabel}*` : (en ? (v.priceLabelEn || v.priceLabel) : v.priceLabel)}</p>
        </div>
      </a>
    </article>
  `).join('');

  if (catalogEmbla) {
    catalogEmbla.reInit();
    catalogEmbla.scrollTo(0, true);
    updateCatalogArrows();
  }

  if (!reduced) {
    const cards = catalogTrack.querySelectorAll('.vw-car-card');
    if (immediate) {
      gsap.fromTo(
        cards,
        { opacity: 0.01, y: 16, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.045, ease: 'power3.out', force3D: true, clearProps: 'transform,opacity' }
      );
    } else {
      gsap.set(cards, { opacity: 0.01, y: 26, scale: 0.96 });
      ScrollTrigger.create({
        trigger: catalogViewport,
        start: 'top 86%',
        once: true,
        onEnter: () => {
          gsap.to(cards, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.62,
            stagger: 0.06,
            ease: 'power3.out',
            force3D: true,
            clearProps: 'transform,opacity'
          });
        }
      });
    }
  }
}

function updateCatalogArrows() {
  if (!catalogEmbla) return;
  const canPrev = catalogEmbla.canScrollPrev();
  const canNext = catalogEmbla.canScrollNext();
  if (vwPrev) vwPrev.disabled = !canPrev;
  if (vwNext) vwNext.disabled = !canNext;
  const navGroup = document.querySelector('.vw-nav-group');
  if (navGroup) navGroup.classList.toggle('is-static', !canPrev && !canNext);
}

if (catalogViewport && catalogTrack) {
  let catDragged = false;
  renderCatalogCards('all');
  catalogEmbla = EmblaCarousel(catalogViewport, {
    align: 'start',
    containScroll: 'trimSnaps',
    loop: false,
    dragFree: true,
    watchDrag: true
  });
  catalogEmbla.on('select', updateCatalogArrows);
  catalogEmbla.on('reInit', updateCatalogArrows);
  catalogEmbla.on('pointerDown', () => {
    catDragged = false;
    catalogViewport.classList.add('is-dragging');
  });
  catalogEmbla.on('scroll', () => {
    catDragged = true;
  });
  catalogEmbla.on('pointerUp', () => {
    catalogViewport.classList.remove('is-dragging');
  });
  catalogViewport.addEventListener('click', (e) => {
    if (catDragged && e.target.closest('a')) {
      e.preventDefault();
      catDragged = false;
    }
  }, true);
  updateCatalogArrows();

  vwPrev?.addEventListener('click', () => catalogEmbla.scrollPrev());
  vwNext?.addEventListener('click', () => catalogEmbla.scrollNext());
}

catTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const cat = tab.dataset.filter || 'all';
    catTabs.forEach((x) => {
      const active = x === tab;
      x.classList.toggle('is-active', active);
      x.setAttribute('aria-selected', String(active));
    });
    renderCatalogCards(cat, true);
  });
});

// 3. Opsi A: Expanding Panorama Strips (Services 3S on Dark Stage)
initPanoramaStrips(document.getElementById('panorama-strips'));

// 3B. Interactive 5-Cell Studio Bento Mechanics
// (a) Cursor-tracked radial spotlight across Bento cards (desktop pointers)
const bentoGridEl = document.getElementById('studio-bento-grid');
if (bentoGridEl && !reduced && window.matchMedia('(pointer: fine)').matches) {
  const sbCards = Array.from(bentoGridEl.querySelectorAll('.sb-card'));
  bentoGridEl.addEventListener('pointermove', (e) => {
    sbCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  }, { passive: true });
}

// (b) Cell 1: Interactive Studio Segment & Model Switcher
const STUDIO_SEGMENTS = [
  {
    id: 'rocky-hybrid',
    watermark: 'ROCKY HYBRID',
    cutImg: '/assets/cars/rocky-hybrid-cut.png',
    title: 'Rocky e-Smart Hybrid',
    desc: 'SUV kompak bertenaga motor listrik e-Smart dengan akselerasi responsif dan konsumsi BBM efisien di jalur kota maupun tanjakan Ambon.',
    descEn: 'Compact series-hybrid SUV powered by an e-Smart electric drive motor for responsive acceleration and strong economy across Ambon.',
    seats: '5 Penumpang',
    seatsEn: '5 Passengers',
    engine: '1.2L Hybrid · e-Smart',
    price: 'Rp 299.850.000*',
    priceEn: 'Rp 299.850.000*'
  },
  {
    id: 'all-new-xenia',
    watermark: 'ALL NEW XENIA',
    cutImg: '/assets/cars/all-new-xenia-cut.png',
    title: 'All New Xenia',
    desc: 'MPV 7 penumpang dengan kabin lega dan fleksibel untuk keluarga Maluku, tersedia dalam pilihan mesin 1.3L dan 1.5L serta transmisi Manual atau CVT.',
    descEn: 'Spacious 7-seater family MPV with versatile cabin comfort for Maluku journeys, offered in 1.3L or 1.5L Manual and CVT.',
    seats: '7 Penumpang',
    seatsEn: '7 Passengers',
    engine: '1.3L / 1.5L · MT / CVT',
    price: 'Rp 229.650.000*',
    priceEn: 'Rp 229.650.000*'
  },
  {
    id: 'new-sirion',
    watermark: 'NEW SIRION',
    cutImg: '/assets/cars/new-sirion-cut.png',
    title: 'New Sirion',
    desc: 'Hatchback lincah dengan radius putar ringkas dan transmisi CVT halus untuk mobilitas harian di jalanan padat pusat Kota Ambon.',
    descEn: 'Nimble urban hatchback with tight turning radius and smooth CVT tuned for busy Ambon city streets.',
    seats: '5 Penumpang',
    seatsEn: '5 Passengers',
    engine: '1.3L Dual VVT-i · CVT',
    price: 'Rp 236.350.000*',
    priceEn: 'Rp 236.350.000*'
  },
  {
    id: 'gran-max-pickup',
    watermark: 'GRAN MAX PU',
    cutImg: '/assets/cars/gran-max-pickup-cut.png',
    title: 'Gran Max Pick Up',
    desc: 'Armada niaga bak terbuka yang lapang dan tangguh untuk distribusi toko, hasil bumi, dan pengiriman proyek di Ambon serta Maluku.',
    descEn: 'Heavy-duty flat-deck pickup built to haul store goods, project cargo, and agricultural distribution across Ambon and Maluku.',
    seats: '3 Penumpang',
    seatsEn: '3 Passengers',
    engine: '1.3L / 1.5L · Manual',
    price: 'Konfirmasi OTR Ambon',
    priceEn: 'Confirm Ambon OTR'
  }
];

const segBtns = Array.from(document.querySelectorAll('#sb-seg-tabs .sb-seg-btn'));
const sbPodium = document.getElementById('sb-podium');
const sbCarImg = document.getElementById('sb-car-img');
const sbWatermark = document.getElementById('sb-watermark');
const sbTitle = document.getElementById('sb-model-title');
const sbDesc = document.getElementById('sb-model-desc');
const sbSeats = document.getElementById('sb-spec-seats');
const sbEngine = document.getElementById('sb-spec-engine');
const sbPrice = document.getElementById('sb-spec-price');
const sbCtaDetail = document.getElementById('sb-cta-detail');
const sbCtaCompare = document.getElementById('sb-cta-compare');

let activeSegIdx = 0;

function setStudioSegment(nextIdx) {
  if (nextIdx === activeSegIdx || !STUDIO_SEGMENTS[nextIdx]) return;
  const dir = nextIdx > activeSegIdx ? 1 : -1;
  activeSegIdx = nextIdx;
  const item = STUDIO_SEGMENTS[nextIdx];

  segBtns.forEach((btn, i) => {
    const active = i === nextIdx;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const applyContent = () => {
    const en = getLang() === 'en';
    if (sbCarImg) {
      sbCarImg.src = item.cutImg;
      sbCarImg.alt = `Daihatsu ${item.title}`;
    }
    if (sbWatermark) sbWatermark.textContent = item.watermark;
    if (sbTitle) sbTitle.textContent = item.title;
    if (sbDesc) sbDesc.textContent = en ? (item.descEn || item.desc) : item.desc;
    if (sbSeats) sbSeats.textContent = en ? (item.seatsEn || item.seats) : item.seats;
    if (sbEngine) sbEngine.textContent = item.engine;
    if (sbPrice) sbPrice.textContent = en ? (item.priceEn || item.price) : item.price;
    if (sbCtaDetail) sbCtaDetail.href = `/detail-mobil.html?id=${item.id}`;
    if (sbCtaCompare) sbCtaCompare.href = `/katalog.html?compare=${item.id}#bandingkan`;
  };

  if (reduced || !sbCarImg) {
    applyContent();
    return;
  }

  gsap.killTweensOf([sbCarImg, sbWatermark]);
  gsap.to(sbCarImg, {
    opacity: 0,
    x: -28 * dir,
    scale: 0.97,
    duration: 0.18,
    ease: 'power2.in',
    onComplete: () => {
      applyContent();
      gsap.fromTo(
        sbCarImg,
        { opacity: 0, x: 34 * dir, scale: 0.97 },
        { opacity: 1, x: 0, scale: 1, duration: 0.48, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
      if (sbWatermark) {
        gsap.fromTo(
          sbWatermark,
          { opacity: 0.2, x: -18 * dir },
          { opacity: 1, x: 0, duration: 0.52, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    }
  });
}

segBtns.forEach((btn) => {
  btn.addEventListener('click', () => setStudioSegment(Number(btn.dataset.seg)));
});

// Subtle mouse-move studio depth parallax on Cell 1 Podium
if (sbPodium && sbCarImg && sbWatermark && !reduced && window.matchMedia('(pointer: fine)').matches) {
  sbPodium.addEventListener('pointermove', (e) => {
    const r = sbPodium.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
    gsap.to(sbCarImg, { x: nx * 8, y: ny * 4, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
    gsap.to(sbWatermark, { x: nx * -12, duration: 0.55, ease: 'power2.out', overwrite: 'auto' });
  }, { passive: true });

  sbPodium.addEventListener('pointerleave', () => {
    gsap.to([sbCarImg, sbWatermark], { x: 0, y: 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
  });
}

// (c) Cell 2: Live Mini Credit Instrument (60 Months Tenor)
const calcModelBtns = Array.from(document.querySelectorAll('#sb-calc-models .sb-m-pill'));
const calcDpBtns = Array.from(document.querySelectorAll('#sb-calc-dps .sb-dp-btn'));
const calcMonthlyEl = document.getElementById('sb-calc-monthly');
const calcDpRpEl = document.getElementById('sb-calc-dp-rp');
const calcOtrRpEl = document.getElementById('sb-calc-otr-rp');
const calcDpPctLbl = document.getElementById('sb-dp-pct-lbl');
const gaugeDpEl = document.getElementById('sb-gauge-dp');
const gaugeLoanEl = document.getElementById('sb-gauge-loan');
const calcLinkEl = document.getElementById('sb-calc-link');

let miniModelId = 'all-new-xenia';
let miniDpPct = 25;
let currentMonthlyVal = 0;

function updateMiniCalc(animateNum = true) {
  const car = VEHICLES.find((v) => v.id === miniModelId) || VEHICLES[2];
  const price = car.priceRef || 229650000;
  const dpAmount = price * (miniDpPct / 100);
  const principal = Math.max(0, price - dpAmount);
  const totalInterest = principal * 0.065 * 5; // 60 months (5 years)
  const monthly = Math.round((principal + totalInterest) / 60);

  if (calcDpPctLbl) calcDpPctLbl.textContent = `${miniDpPct}%`;
  if (calcDpRpEl) calcDpRpEl.textContent = formatRupiah(dpAmount);
  if (calcOtrRpEl) calcOtrRpEl.textContent = `${car.priceLabel}*`;
  if (gaugeDpEl) gaugeDpEl.style.width = `${miniDpPct}%`;
  if (gaugeLoanEl) gaugeLoanEl.style.width = `${100 - miniDpPct}%`;
  if (calcLinkEl) calcLinkEl.href = `/simulasi.html?model=${car.id}`;

  if (!calcMonthlyEl) return;
  if (!animateNum || reduced || currentMonthlyVal === 0) {
    currentMonthlyVal = monthly;
    calcMonthlyEl.textContent = formatRupiah(monthly);
    return;
  }

  const tweenObj = { val: currentMonthlyVal };
  currentMonthlyVal = monthly;
  gsap.killTweensOf(tweenObj);
  gsap.to(tweenObj, {
    val: monthly,
    duration: 0.48,
    ease: 'power2.out',
    onUpdate: () => {
      calcMonthlyEl.textContent = formatRupiah(tweenObj.val);
    }
  });
}

calcModelBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.cid === miniModelId) return;
    miniModelId = btn.dataset.cid;
    calcModelBtns.forEach((b) => {
      const a = b === btn;
      b.classList.toggle('is-active', a);
      b.setAttribute('aria-checked', String(a));
    });
    updateMiniCalc(true);
  });
});

calcDpBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextDp = Number(btn.dataset.dp);
    if (nextDp === miniDpPct) return;
    miniDpPct = nextDp;
    calcDpBtns.forEach((b) => {
      const a = b === btn;
      b.classList.toggle('is-active', a);
      b.setAttribute('aria-checked', String(a));
    });
    updateMiniCalc(true);
  });
});

updateMiniCalc(false);

// (d) Cell 5: Animated SVG Passo Route Stroke on Scroll
const routePath = document.getElementById('sb-route-path');
if (routePath && !reduced && typeof routePath.getTotalLength === 'function') {
  const len = Math.ceil(routePath.getTotalLength());
  gsap.set(routePath, { strokeDasharray: len, strokeDashoffset: len });
  ScrollTrigger.create({
    trigger: routePath,
    start: 'top 90%',
    once: true,
    onEnter: () => {
      gsap.to(routePath, {
        strokeDashoffset: 0,
        duration: 1.25,
        ease: 'power3.out'
      });
    }
  });
}

// 4. Balanced Asymmetric Editorial News Grid (1 Lead + 3 Indexed Rows)
const newsGrid = document.getElementById('home-news-grid');
function renderHomeNews() {
  if (!newsGrid || !ARTICLES.length) return;
  const en = getLang() === 'en';
  const [lead, ...rest] = ARTICLES.slice(0, 4);
  newsGrid.innerHTML = `
    <article class="ed-lead">
      <a class="ed-lead-media" href="/artikel.html?slug=${lead.slug}" data-curtain data-parallax>
        <img src="${lead.image}" alt="${en && lead.titleEn ? lead.titleEn : lead.title}" width="960" height="600" loading="lazy">
      </a>
      <div class="ed-lead-copy">
        <div class="news-meta"><span class="news-cat">${en && lead.categoryEn ? lead.categoryEn : lead.category}</span> &middot; ${en && lead.dateEn ? lead.dateEn : lead.date}</div>
        <h3 class="ed-lead-title"><a href="/artikel.html?slug=${lead.slug}">${en && lead.titleEn ? lead.titleEn : lead.title}</a></h3>
        <p class="ed-lead-excerpt">${en && lead.excerptEn ? lead.excerptEn : lead.excerpt}</p>
        <a class="text-arrow-link" href="/artikel.html?slug=${lead.slug}">
          <span>${en ? 'Read Full Article' : 'Baca Artikel Lengkap'}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
        </a>
      </div>
    </article>
    <div class="ed-list">
      ${rest.map((a, idx) => `
        <article class="ed-row">
          <span class="ed-row-num" aria-hidden="true">0${idx + 1}</span>
          <a class="ed-row-thumb" href="/artikel.html?slug=${a.slug}" data-curtain>
            <img src="${a.image}" alt="${en && a.titleEn ? a.titleEn : a.title}" width="320" height="220" loading="lazy">
          </a>
          <div class="ed-row-body">
            <div class="news-meta"><span class="news-cat">${en && a.categoryEn ? a.categoryEn : a.category}</span> &middot; ${en && a.dateEn ? a.dateEn : a.date}</div>
            <h3><a href="/artikel.html?slug=${a.slug}">${en && a.titleEn ? a.titleEn : a.title}</a></h3>
            <a class="text-arrow-link" href="/artikel.html?slug=${a.slug}">
              <span>${en ? 'Read Article' : 'Baca Artikel'}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
            </a>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}
renderHomeNews();

window.addEventListener('ks:lang-change', () => {
  const en = getLang() === 'en';
  renderHomeWit();
  renderCatalogCards(currentHomeCat, true);
  const segItem = STUDIO_SEGMENTS[activeSegIdx];
  if (segItem) {
    if (sbDesc) sbDesc.textContent = en ? (segItem.descEn || segItem.desc) : segItem.desc;
    if (sbSeats) sbSeats.textContent = en ? (segItem.seatsEn || segItem.seats) : segItem.seats;
    if (sbPrice) sbPrice.textContent = en ? (segItem.priceEn || segItem.price) : segItem.price;
  }
  renderHomeNews();
});

requestAnimationFrame(() => initScrollChoreography());
