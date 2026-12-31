import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isReducedMotion } from './motion.js';

const RIBBON_PATH =
  'M66 65 L88 63 L55.5 30.5 C96 30.8 170.5 41.5 170.5 48.5 C170.5 55.2 118 65.5 65.5 68.5 L23 26.5 L13.5 26.5 L57.5 70.5 L45.5 87.5 C98 80.5 175 61.5 175 48.5 C175 36.5 96 26.5 27.5 26.5 L66 65 Z';

function getDaihatsu4kVectorSvg() {
  return `
    <svg
      class="ks-daihatsu-4k-svg"
      viewBox="0 0 614 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shape-rendering="geometricPrecision"
      aria-label="Daihatsu"
    >
      <defs>
        <clipPath id="ks-badge-clip">
          <rect x="0" y="0" width="188" height="108"/>
        </clipPath>
        <clipPath id="ks-word-clip">
          <rect x="215" y="14" width="400" height="80"/>
        </clipPath>
        <linearGradient id="ks-sheen-grad" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="rgba(255,255,255,0)"/>
          <stop offset="50%" stop-color="rgba(255,255,255,0.42)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
        </linearGradient>
      </defs>

      <!-- Official Daihatsu Red Badge + Animated Winged-D Ribbon + Specular Glass Sweep -->
      <g class="ks-badge-group" id="ks-badge-group" clip-path="url(#ks-badge-clip)">
        <rect x="0" y="0" width="188" height="108" fill="#E60012" id="ks-badge-plate"/>
        <path
          id="ks-ribbon-fill"
          d="${RIBBON_PATH}"
          fill="#FFFFFF"
        />
        <path
          id="ks-ribbon-trace"
          d="${RIBBON_PATH}"
          fill="none"
          stroke="#FFFFFF"
          stroke-width="2.2"
          stroke-linejoin="round"
        />
        <rect
          id="ks-badge-sheen"
          x="-140"
          y="-20"
          width="96"
          height="156"
          transform="skewX(-22)"
          fill="url(#ks-sheen-grad)"
        />
      </g>

      <!-- Official 8-Letter Vector DAIHATSU Wordmark (Individually Animatable Letters) -->
      <g fill="#E60012" clip-path="url(#ks-word-clip)">
        <path class="ks-d-letter" fill-rule="evenodd" clip-rule="evenodd" d="M227 25 H248.5 C265.5 25 274.5 35.5 274.5 53.5 C274.5 71.5 265 82 248 82 H227 V25 Z M238.5 32.5 V74.5 H247 C257.5 74.5 262.2 66.5 262.2 53.5 C262.2 40.5 257.5 32.5 247 32.5 H238.5 Z"/>
        <path class="ks-d-letter" fill-rule="evenodd" clip-rule="evenodd" d="M301.5 25 H312.5 L331.5 82 H319.5 L315 67.5 H294.2 L289.2 82 H282 L301.5 25 Z M304.2 35.5 L296.5 60 H312.6 L304.2 35.5 Z"/>
        <path class="ks-d-letter" d="M342 25 H354 V82 H342 V25 Z"/>
        <path class="ks-d-letter" d="M372 25 H383.8 V49.2 H404.7 V25 H416.5 V82 H404.7 V56.8 H383.8 V82 H372 V25 Z"/>
        <path class="ks-d-letter" fill-rule="evenodd" clip-rule="evenodd" d="M445.5 25 H456.5 L475.5 82 H463.5 L459 67.5 H438.2 L433.2 82 H426 L445.5 25 Z M448.2 35.5 L440.5 60 H456.6 L448.2 35.5 Z"/>
        <path class="ks-d-letter" d="M473 25 H517 V32.6 H500.8 V82 H489 V32.6 H473 V25 Z"/>
        <path class="ks-d-letter" d="M551 34.5 C546.5 32 542 31.2 537.5 31.2 C533 31.2 531.2 33.4 531.2 37.2 C531.2 41.2 534.5 43.4 541.5 46.8 C550.5 51.2 554.5 56.2 554.5 65.5 C554.5 76.5 547.2 83 535.2 83 C529.2 83 524.2 81.6 521 79.6 L522.6 71.8 C526.6 74.4 531 75.6 535.5 75.6 C540.5 75.6 543.2 72.8 543.2 67.4 C543.2 62.5 540.4 60 533.2 56.4 C524.5 52 521 47 521 38.4 C521 29.4 527.8 24 538.4 24 C543.6 24 548 25.2 551.8 27 L551 34.5 Z"/>
        <path class="ks-d-letter" d="M566 25 H577.8 V61.5 C577.8 71.2 581.8 75.5 588.5 75.5 C595.2 75.5 599 71.2 599 61.5 V25 H609.5 V62 C609.5 76.2 601.5 83 588.2 83 C574.5 83 566 76 566 61.8 V25 Z"/>
      </g>
    </svg>
  `;
}

function buildShowroomStageMarkup(isFullIntro) {
  return `
    <div class="ks-shutter ks-shutter-top" id="ks-shutter-top" aria-hidden="true">
      <span class="ks-arch-line ks-arch-h-top"></span>
      <span class="ks-arch-line ks-arch-v-left"></span>
      <span class="ks-arch-line ks-arch-v-right"></span>
    </div>

    <div class="ks-shutter ks-shutter-bot" id="ks-shutter-bot" aria-hidden="true">
      <span class="ks-arch-line ks-arch-h-bot"></span>
      <span class="ks-arch-line ks-arch-v-left"></span>
      <span class="ks-arch-line ks-arch-v-right"></span>
    </div>

    <div class="ks-center-seam" id="ks-center-seam" aria-hidden="true"></div>

    <div class="ks-showroom-center" id="ks-showroom-center">
      <div class="ks-logo-frame" id="ks-logo-frame">
        ${getDaihatsu4kVectorSvg()}
      </div>
      <div class="ks-horizon-track" id="ks-horizon-track" aria-hidden="true">
        <span class="ks-horizon-fill" id="ks-horizon-fill"></span>
      </div>
    </div>

    ${isFullIntro ? '<button type="button" class="ks-skip-btn" id="ks-skip-btn" aria-label="Lewati animasi pembuka">Lewati</button>' : ''}
  `;
}

function playPageEntrance() {
  if (isReducedMotion()) return;
  const targets = [];
  const crumbs = document.querySelector('.breadcrumbs');
  const title = document.querySelector('.subpage-title, .vdp-copy-col, .article-head');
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
    { opacity: 0.01, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 0.62,
      stagger: 0.05,
      ease: 'power3.out',
      force3D: true,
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
  sessionStorage.removeItem('ks_nav_active');

  // Full architectural Daihatsu opening runs on first site entry OR page reload/refresh
  const shouldPlayFullIntro = !hasSeenIntro || navType === 'reload';

  function unlockAndHideLoader() {
    introFinished = true;
    loader.classList.add('is-done');
    loader.hidden = true;
    loader.style.background = '';
    document.documentElement.classList.remove('ks-intro-lock');
    document.body.style.overflow = '';
    if (window.__ksLenis) window.__ksLenis.start();
    ScrollTrigger.refresh();
    window.dispatchEvent(new CustomEvent('ks:page-revealed'));
  }

  function partShutters(delaySec = 0, durationSec = 0.72) {
    if (introFinished) return;
    introFinished = true;
    sessionStorage.setItem('ks_intro_done', '1');

    const shutterTop = document.getElementById('ks-shutter-top');
    const shutterBot = document.getElementById('ks-shutter-bot');
    const logoFrame = document.getElementById('ks-logo-frame');
    const horizonTrack = document.getElementById('ks-horizon-track');
    const centerSeam = document.getElementById('ks-center-seam');
    const skipBtn = document.getElementById('ks-skip-btn');

    // Make outer container transparent so parting top/bottom shutters reveal the live page underneath
    loader.style.background = 'transparent';
    loader.style.pointerEvents = 'none';

    const revealTl = gsap.timeline({
      delay: delaySec,
      onComplete: () => {
        loader.classList.add('is-done');
        loader.hidden = true;
        loader.style.background = '';
        loader.style.pointerEvents = '';
        document.documentElement.classList.remove('ks-intro-lock');
        document.body.style.overflow = '';
        if (window.__ksLenis) window.__ksLenis.start();
        ScrollTrigger.refresh();
        window.dispatchEvent(new CustomEvent('ks:page-revealed'));
      }
    });

    if (skipBtn) {
      revealTl.to(skipBtn, { opacity: 0, duration: 0.14, ease: 'power2.out' }, 0);
    }

    if (horizonTrack) {
      revealTl.to(
        horizonTrack,
        { opacity: 0, scaleX: 0.35, duration: 0.18, ease: 'power2.inOut', force3D: true },
        0
      );
    }

    if (logoFrame) {
      revealTl.to(
        logoFrame,
        { opacity: 0, y: -10, scale: 0.98, duration: 0.22, ease: 'power2.inOut', force3D: true },
        0.02
      );
    }

    if (centerSeam) {
      revealTl
        .fromTo(
          centerSeam,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.85, duration: 0.22, ease: 'power3.out', force3D: true },
          0.08
        )
        .to(centerSeam, { opacity: 0, duration: 0.20, ease: 'power2.out' }, 0.24);
    }

    revealTl.call(() => playPageEntrance(), null, 0.22);

    if (shutterTop && shutterBot) {
      revealTl
        .to(shutterTop, { yPercent: -102, duration: durationSec, ease: 'power4.inOut', force3D: true }, 0.16)
        .to(shutterBot, { yPercent: 102, duration: durationSec, ease: 'power4.inOut', force3D: true }, 0.16);
    } else {
      revealTl.to(loader, { opacity: 0, duration: 0.35, ease: 'power2.out' }, 0.16);
    }
  }

  if (shouldPlayFullIntro) {
    document.documentElement.classList.add('ks-intro-lock');
    if (window.__ksLenis) window.__ksLenis.stop();
    loader.classList.remove('is-done', 'is-transit');
    loader.hidden = false;
    loader.innerHTML = buildShowroomStageMarkup(true);

    const hLines = Array.from(loader.querySelectorAll('.ks-arch-h-top, .ks-arch-h-bot'));
    const vLines = Array.from(loader.querySelectorAll('.ks-arch-v-left, .ks-arch-v-right'));
    const badgeGroup = document.getElementById('ks-badge-group');
    const ribbonFill = document.getElementById('ks-ribbon-fill');
    const ribbonTrace = document.getElementById('ks-ribbon-trace');
    const badgeSheen = document.getElementById('ks-badge-sheen');
    const letters = Array.from(loader.querySelectorAll('.ks-d-letter'));
    const horizonFill = document.getElementById('ks-horizon-fill');
    const skipBtn = document.getElementById('ks-skip-btn');

    let traceLen = 620;
    if (ribbonTrace && typeof ribbonTrace.getTotalLength === 'function') {
      traceLen = Math.ceil(ribbonTrace.getTotalLength());
    }

    gsap.set(hLines, { scaleX: 0, transformOrigin: 'center center' });
    gsap.set(vLines, { scaleY: 0, transformOrigin: 'center center' });
    if (badgeGroup) gsap.set(badgeGroup, { opacity: 0, scale: 0.94, svgOrigin: '94 54' });
    if (ribbonFill) gsap.set(ribbonFill, { opacity: 0 });
    if (ribbonTrace) gsap.set(ribbonTrace, { strokeDasharray: traceLen, strokeDashoffset: traceLen, opacity: 1 });
    if (badgeSheen) gsap.set(badgeSheen, { x: 0 });
    if (letters.length) gsap.set(letters, { y: 42, opacity: 0 });
    if (horizonFill) gsap.set(horizonFill, { scaleX: 0, transformOrigin: 'left center' });

    activeTimeline = gsap.timeline({
      onComplete: () => partShutters(0.05, 0.74)
    });

    activeTimeline
      // 1. Architectural showroom hairlines draw cleanly outward
      .to(hLines, { scaleX: 1, duration: 0.55, ease: 'power3.out' }, 0)
      .to(vLines, { scaleY: 1, duration: 0.55, ease: 'power3.out' }, 0.06)
      // 2. Red badge unfolds & 4K Winged-D continuous ribbon traces and fills
      .to(badgeGroup, { opacity: 1, scale: 1, duration: 0.36, ease: 'power3.out' }, 0.08)
      .to(ribbonTrace, { strokeDashoffset: 0, duration: 0.62, ease: 'power2.inOut' }, 0.14)
      .to(ribbonFill, { opacity: 1, duration: 0.28, ease: 'power2.out' }, 0.54)
      .to(ribbonTrace, { opacity: 0, duration: 0.2 }, 0.68)
      // 3. Diagonal glass specular shimmer glides across the Daihatsu emblem
      .to(badgeSheen, { x: 380, duration: 0.62, ease: 'power2.inOut' }, 0.56)
      // 4. All 8 pure-vector DAIHATSU letters rise through baseline mask
      .to(
        letters,
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.036,
          ease: 'power4.out'
        },
        0.34
      )
      // 5. Crimson horizon track completes beneath the 4K lockup
      .to(
        horizonFill,
        {
          scaleX: 1,
          duration: 1.12,
          ease: 'power2.inOut'
        },
        0.16
      );

    const skipNow = () => {
      if (introFinished) return;
      if (activeTimeline) activeTimeline.kill();
      partShutters(0, 0.54);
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
    // Smooth incoming page-to-page split-shutter reveal
    loader.classList.remove('is-done');
    loader.classList.add('is-transit');
    loader.hidden = false;
    loader.innerHTML = buildShowroomStageMarkup(false);

    const ribbonTrace = document.getElementById('ks-ribbon-trace');
    if (ribbonTrace) ribbonTrace.style.display = 'none';

    const horizonFill = document.getElementById('ks-horizon-fill');
    if (horizonFill) {
      gsap.fromTo(
        horizonFill,
        { scaleX: 0.4, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.24, ease: 'power2.out' }
      );
    }

    partShutters(0.06, 0.58);
  }

  // Smooth outgoing dual-shutter close when clicking any internal page link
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

    const normCurrent = window.location.pathname.replace(/\/$/, '/index.html');
    const normTarget = url.pathname.replace(/\/$/, '/index.html');
    if (normCurrent === normTarget && url.search === window.location.search) {
      return;
    }

    e.preventDefault();
    isNavigating = true;
    sessionStorage.setItem('ks_nav_active', '1');

    loader.innerHTML = buildShowroomStageMarkup(false);
    const ribbonTrace = document.getElementById('ks-ribbon-trace');
    if (ribbonTrace) ribbonTrace.style.display = 'none';

    loader.style.background = 'transparent';
    loader.style.pointerEvents = 'all';
    loader.classList.remove('is-done');
    loader.classList.add('is-transit');
    loader.hidden = false;

    const shutterTop = document.getElementById('ks-shutter-top');
    const shutterBot = document.getElementById('ks-shutter-bot');
    const centerBox = document.getElementById('ks-showroom-center');
    const horizonFill = document.getElementById('ks-horizon-fill');
    const mainEl = document.getElementById('main');

    if (shutterTop) gsap.set(shutterTop, { yPercent: -102 });
    if (shutterBot) gsap.set(shutterBot, { yPercent: 102 });
    if (centerBox) gsap.set(centerBox, { opacity: 0, scale: 0.96 });
    if (horizonFill) gsap.set(horizonFill, { scaleX: 0, transformOrigin: 'left center' });

    const outTl = gsap.timeline({
      onComplete: () => {
        window.location.href = url.href;
      }
    });

    if (mainEl) {
      outTl.to(mainEl, { y: -10, opacity: 0.55, duration: 0.3, ease: 'power2.in' }, 0);
    }
    if (shutterTop && shutterBot) {
      outTl
        .to(shutterTop, { yPercent: 0, duration: 0.36, ease: 'expo.inOut' }, 0)
        .to(shutterBot, { yPercent: 0, duration: 0.36, ease: 'expo.inOut' }, 0);
    }
    if (centerBox) {
      outTl.to(centerBox, { opacity: 1, scale: 1, duration: 0.22, ease: 'power2.out' }, 0.16);
    }
    if (horizonFill) {
      outTl.to(horizonFill, { scaleX: 0.45, duration: 0.22, ease: 'power2.out' }, 0.18);
    }
  });

  // Back-Forward Cache (bfcache) safety
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      isNavigating = false;
      const mainEl = document.getElementById('main');
      if (mainEl) gsap.set(mainEl, { clearProps: 'transform,opacity' });
      unlockAndHideLoader();
    }
  });
}
