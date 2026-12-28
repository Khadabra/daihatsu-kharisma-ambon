import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isReducedMotion } from './motion.js';

const PAGE_LABELS = {
  'index.html': 'Beranda Utama',
  'katalog.html': 'Katalog Model Mobil',
  'detail-mobil.html': 'Detail & Spesifikasi Unit',
  'simulasi.html': 'Simulasi Kredit & DP',
  'tim-sales.html': 'Tim Konsultan Sales',
  'servis.html': 'Servis & Bengkel Resmi 3S',
  'lokasi.html': 'Lokasi Showroom Passo',
  'berita.html': 'Berita & Panduan Pemilik',
  'artikel.html': 'Artikel & Informasi Dealer',
  'tentang.html': 'Tentang Dealer Ambon',
  'kontak.html': 'Hubungi Kami'
};

function getDestinationLabel(pathname) {
  const clean = (pathname || '').split('/').pop() || 'index.html';
  return PAGE_LABELS[clean] || 'Daihatsu Kharisma Sentosa';
}

function getDaihatsuEmblemSvg() {
  return `
    <svg class="ks-emblem-svg" viewBox="0 0 110 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="4" width="106" height="56" rx="8" fill="#D4002A" class="ks-emblem-plate"/>
      <path
        class="ks-emblem-wing"
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M12 16 L17.5 16 L36.5 44 L40.5 43.5 L22 16 C58 16 99 21.5 99 32 C99 41 64 49 25 54.5 L31.5 45.5 L12 16 Z M35.5 21.5 C63 21.5 90 26.2 90 32 C90 37.2 68.5 41.2 49.8 43 L35.5 21.5 Z"
        fill="#FFFFFF"
      />
    </svg>
  `;
}

function getAlloyWheelSvg() {
  const spokes = [0, 72, 144, 216, 288]
    .map(
      (deg) => `
      <g transform="rotate(${deg} 80 80)">
        <path d="M75 68 L71 36 L76 35 L79 67 Z" fill="#c7d0de"/>
        <path d="M85 68 L89 36 L84 35 L81 67 Z" fill="#9aa5b8"/>
      </g>`
    )
    .join('');

  const rotorDots = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
    .map((deg) => `<circle cx="80" cy="52" r="1.4" fill="#0d1016" transform="rotate(${deg} 80 80)"/>`)
    .join('');

  return `
    <svg class="ks-wheel-svg" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Ground contact shadow (rolls horizontally, never spins) -->
      <ellipse cx="80" cy="148" rx="50" ry="5.5" fill="rgba(0,0,0,0.72)"/>

      <!-- Stationary brake disc & crimson 4-piston caliper -->
      <circle cx="80" cy="80" r="35" fill="#1b202b" stroke="#2f3747" stroke-width="1.5"/>
      <path d="M44 65 C40 75 41 88 46 97 L56 92 C52 85 52 76 55 69 Z" fill="#D4002A" stroke="#ff5c7c" stroke-width="0.9"/>
      <circle cx="48" cy="76" r="1.4" fill="#e4e8f0"/>
      <circle cx="48.5" cy="86" r="1.4" fill="#e4e8f0"/>

      <!-- Rotating tire, crimson performance ring, rotor & 10-spoke alloy rim -->
      <g class="ks-wheel-spin" id="ks-wheel-spin">
        ${rotorDots}
        <circle cx="80" cy="80" r="63" fill="none" stroke="#141821" stroke-width="16"/>
        <circle cx="80" cy="80" r="70" fill="none" stroke="#252c3a" stroke-width="1.4"/>
        <circle cx="80" cy="80" r="56.5" fill="none" stroke="#D4002A" stroke-width="2" stroke-dasharray="92 86" stroke-linecap="round"/>
        <circle cx="80" cy="80" r="47.5" fill="none" stroke="#98a3b5" stroke-width="2.4"/>
        <circle cx="80" cy="80" r="45" fill="none" stroke="#1f2532" stroke-width="2.2"/>
        ${spokes}
        <circle cx="80" cy="80" r="13.5" fill="#12161f" stroke="#6c778b" stroke-width="1.6"/>
        <circle cx="80" cy="80" r="7.5" fill="none" stroke="#D4002A" stroke-width="2.2"/>
        <circle cx="80" cy="80" r="3" fill="#dce2ec"/>
      </g>
    </svg>
  `;
}

function buildIntroMarkup(destLabel, isFullIntro) {
  const dashes = Array.from({ length: 14 }, (_, i) => `<span class="ks-road-dash" data-dash="${i}"></span>`).join('');

  if (!isFullIntro) {
    return `
      <div class="ks-diag ks-diag-left" aria-hidden="true"></div>
      <div class="ks-diag ks-diag-right-a" aria-hidden="true"></div>
      <div class="ks-diag ks-diag-right-b" aria-hidden="true"></div>
      <div class="ks-transit-center">
        <div class="ks-transit-lockup">
          ${getDaihatsuEmblemSvg()}
          <span class="ks-brand-word">DAIHATSU</span>
        </div>
        <span class="ks-transit-sub" id="ks-transit-label">${destLabel}</span>
        <div class="ks-transit-bar"><span class="ks-transit-bar-fill" id="ks-transit-fill"></span></div>
      </div>
    `;
  }

  return `
    <div class="ks-diag ks-diag-left" aria-hidden="true"></div>
    <div class="ks-diag ks-diag-right-a" aria-hidden="true"></div>
    <div class="ks-diag ks-diag-right-b" aria-hidden="true"></div>

    <div class="ks-intro-stage">
      <div class="ks-intro-head" id="ks-intro-head">
        <p class="ks-intro-eyebrow">PT KHARISMA SENTOSA &middot; PASSO AMBON</p>
        <div class="ks-intro-brand">
          ${getDaihatsuEmblemSvg()}
          <span class="ks-brand-word">DAIHATSU</span>
        </div>
      </div>

      <div class="ks-runway-wrap" id="ks-runway-wrap">
        <div class="ks-slipstream" id="ks-slipstream" aria-hidden="true">
          <span class="ks-slip-red"></span>
          <span class="ks-slip-silver"></span>
        </div>
        <div class="ks-wheel-mover" id="ks-wheel-mover">
          ${getAlloyWheelSvg()}
        </div>
        <div class="ks-road-track" id="ks-road-track" aria-hidden="true">
          ${dashes}
        </div>
      </div>

      <div class="ks-intro-meta">
        <span class="ks-intro-dest">${destLabel}</span>
        <span class="ks-intro-pct" id="ks-intro-pct">0%</span>
      </div>
    </div>

    <button type="button" class="ks-skip-btn" id="ks-skip-btn" aria-label="Lewati animasi pembuka">Lewati</button>
    <div class="ks-laser-rail" aria-hidden="true"><span class="ks-laser-fill" id="ks-laser-fill"></span></div>
  `;
}

function playPageEntrance() {
  if (isReducedMotion()) return;
  const targets = [];
  const crumbs = document.querySelector('.breadcrumbs');
  const title = document.querySelector('.hero-photo-copy, .subpage-title, .vdp-copy-col, .article-head');
  const subRight = document.querySelector('.sales-head-right, .subpage-counter');
  const metricOrSubbar = document.querySelector('.arch-metric-bar, .sticky-subbar');
  const firstFoldBody = document.querySelector(
    '.sales-zone-lead, .katalog-stage-grid, .sim-layout, .servis-layout, .lokasi-layout, .kontak-layout, .editorial-news-grid, .article-prose, .about-pillars-grid'
  );

  if (crumbs) targets.push(crumbs);
  if (title) targets.push(title);
  if (subRight) targets.push(subRight);
  if (metricOrSubbar) targets.push(metricOrSubbar);
  if (firstFoldBody) targets.push(firstFoldBody);

  if (!targets.length) return;
  gsap.fromTo(
    targets,
    { opacity: 0.01, y: 22 },
    {
      opacity: 1,
      y: 0,
      duration: 0.66,
      stagger: 0.06,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      overwrite: 'auto'
    }
  );
}

export function initPageTransition() {
  const loader = document.getElementById('ks-loader');
  if (!loader) return;

  const reduced = isReducedMotion();
  if (reduced) {
    loader.classList.add('is-done');
    loader.hidden = true;
    return;
  }

  let isNavigating = false;
  let introFinished = false;
  let activeTimeline = null;

  const navEntries = typeof performance !== 'undefined' && performance.getEntriesByType
    ? performance.getEntriesByType('navigation')
    : [];
  const navType = navEntries[0]?.type || 'navigate';

  const hasSeenIntro = sessionStorage.getItem('ks_intro_done') === '1';
  const transitDest = sessionStorage.getItem('ks_nav_dest');
  sessionStorage.removeItem('ks_nav_dest');

  const currentLabel = getDestinationLabel(window.location.pathname);

  // Full cinematic intro runs on very first visit OR explicit page reload/refresh
  const shouldPlayFullIntro = !hasSeenIntro || navType === 'reload';

  function unlockAndHideLoader() {
    introFinished = true;
    loader.classList.add('is-done');
    loader.hidden = true;
    gsap.set(loader, { clearProps: 'transform' });
    document.documentElement.classList.remove('ks-intro-lock');
    document.body.style.overflow = '';
    if (window.__ksLenis) window.__ksLenis.start();
    ScrollTrigger.refresh();
    window.dispatchEvent(new CustomEvent('ks:page-revealed'));
  }

  function liftCurtain(delaySec = 0, durationSec = 0.68) {
    if (introFinished) return;
    introFinished = true;
    sessionStorage.setItem('ks_intro_done', '1');
    document.documentElement.classList.remove('ks-intro-lock');
    document.body.style.overflow = '';
    if (window.__ksLenis) window.__ksLenis.start();

    gsap.to(loader, {
      yPercent: -102,
      duration: durationSec,
      delay: delaySec,
      ease: 'expo.inOut',
      onStart: () => {
        playPageEntrance();
      },
      onComplete: () => {
        loader.classList.add('is-done');
        loader.hidden = true;
        gsap.set(loader, { clearProps: 'transform' });
        ScrollTrigger.refresh();
        window.dispatchEvent(new CustomEvent('ks:page-revealed'));
      }
    });
  }

  if (shouldPlayFullIntro) {
    document.documentElement.classList.add('ks-intro-lock');
    if (window.__ksLenis) window.__ksLenis.stop();
    loader.classList.remove('is-done', 'is-transit');
    loader.hidden = false;
    loader.innerHTML = buildIntroMarkup(currentLabel, true);

    const headEl = document.getElementById('ks-intro-head');
    const wheelMover = document.getElementById('ks-wheel-mover');
    const wheelSpin = document.getElementById('ks-wheel-spin');
    const slipstream = document.getElementById('ks-slipstream');
    const pctEl = document.getElementById('ks-intro-pct');
    const laserFill = document.getElementById('ks-laser-fill');
    const skipBtn = document.getElementById('ks-skip-btn');
    const dashes = Array.from(loader.querySelectorAll('.ks-road-dash'));
    const diags = Array.from(loader.querySelectorAll('.ks-diag'));

    // Measure responsive wheel travel distance safely within track width
    const trackEl = document.getElementById('ks-road-track');
    const trackW = trackEl ? Math.min(trackEl.clientWidth || 460, 540) : 420;
    const halfTravel = Math.max(95, Math.round(trackW * 0.36));

    const progressState = { p: 0 };

    activeTimeline = gsap.timeline({
      onComplete: () => liftCurtain(0.06, 0.72)
    });

    gsap.set(diags, { opacity: 0, y: 24 });
    if (headEl) gsap.set(headEl, { opacity: 0, y: 18 });
    if (wheelMover) gsap.set(wheelMover, { x: -halfTravel, opacity: 0, scale: 0.92 });
    if (slipstream) gsap.set(slipstream, { scaleX: 0.15, opacity: 0, transformOrigin: 'right center' });
    if (laserFill) gsap.set(laserFill, { scaleX: 0, transformOrigin: 'left center' });

    activeTimeline
      .to(diags, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: 'power3.out' }, 0)
      .to(headEl, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 0.08)
      .to(wheelMover, { opacity: 1, scale: 1, duration: 0.32, ease: 'power2.out' }, 0.12)
      .to(
        wheelMover,
        {
          x: halfTravel,
          duration: 1.38,
          ease: 'power2.inOut'
        },
        0.18
      )
      .to(
        wheelSpin,
        {
          rotation: 520,
          svgOrigin: '80 80',
          duration: 1.38,
          ease: 'power2.inOut'
        },
        0.18
      )
      .to(
        slipstream,
        {
          opacity: 1,
          scaleX: 1,
          x: halfTravel * 0.55,
          duration: 1.25,
          ease: 'power2.inOut'
        },
        0.24
      )
      .to(
        laserFill,
        {
          scaleX: 1,
          duration: 1.42,
          ease: 'power2.inOut'
        },
        0.14
      )
      .to(
        progressState,
        {
          p: 100,
          duration: 1.42,
          ease: 'power2.inOut',
          onUpdate: () => {
            const val = Math.round(progressState.p);
            if (pctEl) pctEl.textContent = `${val}%`;
            const litCount = Math.round((val / 100) * dashes.length);
            for (let i = 0; i < dashes.length; i += 1) {
              dashes[i].classList.toggle('is-lit', i < litCount);
            }
          }
        },
        0.14
      );

    const skipNow = () => {
      if (introFinished) return;
      if (activeTimeline) activeTimeline.kill();
      liftCurtain(0, 0.52);
    };

    skipBtn?.addEventListener('click', skipNow);
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && !introFinished) skipNow();
      },
      { once: true }
    );
  } else {
    // Fast incoming page-to-page curtain lift (seamless continuation from outgoing link click)
    loader.classList.remove('is-done');
    loader.classList.add('is-transit');
    loader.hidden = false;
    loader.innerHTML = buildIntroMarkup(transitDest || currentLabel, false);

    const fillEl = document.getElementById('ks-transit-fill');
    if (fillEl) {
      gsap.fromTo(
        fillEl,
        { scaleX: 0.35, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.28, ease: 'power2.out' }
      );
    }

    liftCurtain(0.1, 0.56);
  }

  // Intercept internal page navigation links for silky outgoing curtain sweep
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || isNavigating) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const anchor = e.target.closest('a[href]');
    if (!anchor) return;

    const rawHref = anchor.getAttribute('href') || '';
    if (
      !rawHref ||
      rawHref.startsWith('#') ||
      rawHref.startsWith('tel:') ||
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('javascript:') ||
      anchor.target === '_blank' ||
      anchor.hasAttribute('download')
    ) {
      return;
    }

    let url;
    try {
      url = new URL(anchor.href, window.location.origin);
    } catch {
      return;
    }

    if (url.origin !== window.location.origin) return;

    // Same page hash jump -> let native/Lenis smooth scroll handle it without reloading
    const normCurrent = window.location.pathname.replace(/\/$/, '/index.html');
    const normTarget = url.pathname.replace(/\/$/, '/index.html');
    if (normCurrent === normTarget && url.search === window.location.search && url.hash) {
      return;
    }
    if (normCurrent === normTarget && url.search === window.location.search && !url.hash) {
      return;
    }

    e.preventDefault();
    isNavigating = true;

    const destLabel = getDestinationLabel(url.pathname);
    sessionStorage.setItem('ks_nav_dest', destLabel);

    loader.innerHTML = buildIntroMarkup(destLabel, false);
    loader.classList.remove('is-done');
    loader.classList.add('is-transit');
    loader.hidden = false;

    const fillEl = document.getElementById('ks-transit-fill');
    if (fillEl) gsap.set(fillEl, { scaleX: 0, transformOrigin: 'left center' });

    const mainEl = document.getElementById('main');

    gsap.set(loader, { yPercent: 102 });
    const outTl = gsap.timeline({
      onComplete: () => {
        window.location.href = url.href;
      }
    });

    if (mainEl) {
      outTl.to(mainEl, { y: -12, opacity: 0.48, duration: 0.32, ease: 'power2.in' }, 0);
    }
    outTl.to(loader, { yPercent: 0, duration: 0.36, ease: 'power3.inOut' }, 0);
    if (fillEl) {
      outTl.to(fillEl, { scaleX: 0.45, duration: 0.3, ease: 'power2.out' }, 0.08);
    }
  });

  // Back-Forward Cache (bfcache) safety: never leave screen covered when user clicks Browser Back
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      isNavigating = false;
      const mainEl = document.getElementById('main');
      if (mainEl) gsap.set(mainEl, { clearProps: 'transform,opacity' });
      unlockAndHideLoader();
    }
  });
}
