import EmblaCarousel from 'embla-carousel';
import Autoplay from 'embla-carousel-autoplay';
import gsap from 'gsap';
import { initLayout } from '../components/layout.js';
import { initPanoramaStrips, initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { VEHICLES, ARTICLES } from '../data/dealer-data.js';
import { getAmbonShowroomStatus } from '../utils/human-logic.js';

initLayout('beranda');

const reduced = isReducedMotion();

const homeBentoStatus = document.getElementById('home-bento-status');
if (homeBentoStatus) {
  const st = getAmbonShowroomStatus();
  homeBentoStatus.innerHTML = `
    <span class="status-pill ${st.isOpen ? 'is-open' : 'is-closed'}">
      <i class="status-dot" aria-hidden="true"></i>
      <span>${st.badge} &middot; ${st.detail}</span>
    </span>
  `;
}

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

  const heroEmbla = EmblaCarousel(heroViewport, { loop: true, duration: 28 }, plugins);
  let fillTween = null;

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
    if (reduced) return;
    const slide = slides[idx];
    if (!slide) return;
    const img = slide.querySelector('.hero-bg-photo');
    const copy = slide.querySelector('.hero-photo-copy');
    if (img) {
      gsap.fromTo(img, { scale: 1.06 }, { scale: 1, duration: 1.15, ease: 'power3.out', overwrite: 'auto' });
    }
    if (copy) {
      gsap.fromTo(copy, { opacity: 0.25, y: 14 }, { opacity: 1, y: 0, duration: 0.62, ease: 'power3.out', overwrite: 'auto' });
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
const catTabs = Array.from(document.querySelectorAll('.cat-tab'));

let catalogEmbla = null;

function renderCatalogCards(filterCat) {
  if (!catalogTrack) return;
  const list = filterCat === 'all' ? VEHICLES : VEHICLES.filter((v) => v.category === filterCat);
  catalogTrack.innerHTML = list.map((v) => `
    <article class="vw-car-card" data-category="${v.category}">
      <a href="/detail-mobil.html?id=${v.id}" class="vw-card-link">
        <div class="vw-card-stage">
          <div class="vw-card-backdrop vw-bg-${v.category.toLowerCase()}" style="background-image:url('${v.stageBackdrop}')" aria-hidden="true"></div>
          <span class="vw-card-shadow" aria-hidden="true"></span>
          <img
            src="${v.stageImage}"
            alt="Daihatsu ${v.name}"
            class="vw-card-car"
            width="640"
            height="380"
            loading="lazy"
          >
        </div>
        <div class="vw-card-info">
          <h3 class="vw-card-name">${v.name}</h3>
          <p class="vw-card-meta">${v.seats} &middot; ${v.priceRef > 0 ? `Mulai ${v.priceLabel}*` : v.priceLabel}</p>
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
    gsap.fromTo(
      cards,
      { opacity: 0.01, y: 14 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.045, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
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
  renderCatalogCards('all');
  catalogEmbla = EmblaCarousel(catalogViewport, {
    align: 'start',
    containScroll: 'trimSnaps',
    loop: false,
    dragFree: false
  });
  catalogEmbla.on('select', updateCatalogArrows);
  catalogEmbla.on('reInit', updateCatalogArrows);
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
    renderCatalogCards(cat);
  });
});

// 3. Opsi A: Expanding Panorama Strips (Services 3S on Dark Stage)
initPanoramaStrips(document.getElementById('panorama-strips'));

// 4. Balanced Asymmetric Editorial News Grid (1 Lead + 3 Indexed Rows)
const newsGrid = document.getElementById('home-news-grid');
if (newsGrid && ARTICLES.length) {
  const [lead, ...rest] = ARTICLES.slice(0, 4);
  newsGrid.innerHTML = `
    <article class="ed-lead">
      <a class="ed-lead-media" href="/artikel.html?slug=${lead.slug}" data-curtain data-parallax>
        <img src="${lead.image}" alt="${lead.title}" width="960" height="600" loading="lazy">
      </a>
      <div class="ed-lead-copy">
        <div class="news-meta"><span class="news-cat">${lead.category}</span> &middot; ${lead.date}</div>
        <h3 class="ed-lead-title"><a href="/artikel.html?slug=${lead.slug}">${lead.title}</a></h3>
        <p class="ed-lead-excerpt">${lead.excerpt}</p>
        <a class="text-arrow-link" href="/artikel.html?slug=${lead.slug}">
          <span>Baca Artikel Lengkap</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
        </a>
      </div>
    </article>
    <div class="ed-list">
      ${rest.map((a, idx) => `
        <article class="ed-row">
          <span class="ed-row-num" aria-hidden="true">0${idx + 1}</span>
          <a class="ed-row-thumb" href="/artikel.html?slug=${a.slug}" data-curtain>
            <img src="${a.image}" alt="${a.title}" width="320" height="220" loading="lazy">
          </a>
          <div class="ed-row-body">
            <div class="news-meta"><span class="news-cat">${a.category}</span> &middot; ${a.date}</div>
            <h3><a href="/artikel.html?slug=${a.slug}">${a.title}</a></h3>
            <a class="text-arrow-link" href="/artikel.html?slug=${a.slug}">
              <span>Baca Artikel</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
            </a>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

requestAnimationFrame(() => initScrollChoreography());
