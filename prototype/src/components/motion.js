import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

let parallaxInitialized = false;

export function isReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initMotion() {
  if (typeof window === 'undefined' || isReducedMotion()) {
    return null;
  }

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.2
  });

  window.__ksLenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  initScrollChoreography();
  return lenis;
}

export function initScrollChoreography() {
  if (typeof window === 'undefined' || isReducedMotion()) {
    return;
  }

  // Masked headline reveal (emerges cleanly from bottom clip edge)
  document.querySelectorAll('[data-heading-reveal]').forEach((el) => {
    if (el.dataset.motionBound || !el.isConnected) return;
    el.dataset.motionBound = '1';
    gsap.set(el, { clipPath: 'inset(0% 0% 100% 0%)', y: 22, opacity: 0.01 });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        gsap.to(el, {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity'
        });
      }
    });
  });

  // Image curtain reveal + lens settle zoom
  document.querySelectorAll('[data-curtain]').forEach((box) => {
    if (box.dataset.motionBound || !box.isConnected) return;
    box.dataset.motionBound = '1';
    const img = box.querySelector('img');
    gsap.set(box, { clipPath: 'inset(100% 0% 0% 0%)' });
    if (img) gsap.set(img, { scale: 1.09 });
    ScrollTrigger.create({
      trigger: box,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(box, {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.82,
          ease: 'power4.out',
          clearProps: 'clipPath'
        });
        if (img) {
          gsap.to(img, {
            scale: 1,
            duration: 0.96,
            ease: 'power3.out',
            clearProps: 'transform'
          });
        }
      }
    });
  });

  // Factual integer counter animation (tabular-nums, runs once on scroll)
  document.querySelectorAll('[data-counter]').forEach((el) => {
    if (el.dataset.motionBound || !el.isConnected) return;
    el.dataset.motionBound = '1';
    const target = parseInt(el.dataset.counter || '', 10);
    if (!Number.isFinite(target) || target <= 0) return;
    const state = { val: 0 };
    el.textContent = '0';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        gsap.to(state, {
          val: target,
          duration: 0.95,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = String(Math.round(state.val));
          },
          onComplete: () => {
            el.textContent = String(target);
          }
        });
      }
    });
  });

  // Subtle GPU-only reveals for general sections (avoid scrollTrigger kill race on nested elements)
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    if (el.dataset.motionBound || !el.isConnected) return;
    el.dataset.motionBound = '1';
    gsap.set(el, { opacity: 0.01, y: 20 });
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        });
      }
    });
  });

  // Staggered cascade reveals for grouped items
  document.querySelectorAll('[data-reveal-group]').forEach((group) => {
    if (group.dataset.motionBound) return;
    group.dataset.motionBound = '1';
    const items = Array.from(group.children).filter((child) => !child.hidden);
    if (!items.length) return;
    gsap.fromTo(
      items,
      { opacity: 0.01, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.56,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 90%',
          once: true
        }
      }
    );
  });

  // Desktop-only gentle vertical parallax on lead editorial photography (bind once)
  if (!parallaxInitialized) {
    parallaxInitialized = true;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 960px)', () => {
      document.querySelectorAll('[data-parallax]').forEach((wrap) => {
        if (wrap.dataset.parallaxBound) return;
        wrap.dataset.parallaxBound = '1';
        const img = wrap.querySelector('img');
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      });
    });
  }

  requestAnimationFrame(() => ScrollTrigger.refresh());
}

export function initPanoramaStrips(containerEl) {
  if (!containerEl) return;
  const panels = Array.from(containerEl.querySelectorAll('.pano-panel'));
  if (!panels.length) return;

  const reduced = isReducedMotion();
  let activeIdx = 0;
  let hoverTimer = null;

  function applyState(nextIdx, animate) {
    activeIdx = nextIdx;
    const isDesktop = window.innerWidth > 960;

    panels.forEach((panel, i) => {
      const active = i === activeIdx;
      panel.classList.toggle('is-active', active);
      panel.setAttribute('aria-selected', String(active));

      const bg = panel.querySelector('.pano-bg');
      const expand = panel.querySelector('.pano-expand');

      if (!reduced && animate && isDesktop) {
        gsap.to(panel, {
          flexGrow: active ? 3.2 : 1,
          duration: 0.65,
          ease: 'power3.out',
          overwrite: 'auto'
        });
        if (bg) {
          gsap.to(bg, {
            scale: active ? 1.0 : 1.12,
            duration: 0.85,
            ease: 'power3.out',
            overwrite: 'auto'
          });
        }
        if (expand) {
          gsap.killTweensOf(expand);
          if (active) {
            gsap.set(expand, { height: 'auto', paddingTop: 6 });
            gsap.fromTo(
              expand,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.45, delay: 0.16, ease: 'power3.out', overwrite: 'auto' }
            );
          } else {
            gsap.set(expand, { opacity: 0, y: 10, height: 0, paddingTop: 0 });
          }
        }
      } else if (!reduced && animate && !isDesktop) {
        panel.style.flexGrow = '';
        if (bg) {
          gsap.to(bg, {
            scale: active ? 1.0 : 1.08,
            duration: 0.58,
            ease: 'power3.out',
            overwrite: 'auto'
          });
        }
        if (expand) {
          gsap.killTweensOf(expand);
          if (active) {
            gsap.fromTo(
              expand,
              { height: 0, opacity: 0, y: 10, paddingTop: 0 },
              {
                height: 'auto',
                opacity: 1,
                y: 0,
                paddingTop: 6,
                duration: 0.46,
                ease: 'power3.out',
                clearProps: 'height,transform',
                onComplete: () => ScrollTrigger.refresh()
              }
            );
          } else {
            gsap.to(expand, {
              height: 0,
              opacity: 0,
              y: 6,
              paddingTop: 0,
              duration: 0.34,
              ease: 'power2.inOut',
              overwrite: 'auto'
            });
          }
        }
      } else {
        panel.style.flexGrow = isDesktop ? (active ? '3.2' : '1') : '';
        if (bg) gsap.set(bg, { scale: active ? 1 : 1.08 });
        if (expand) {
          gsap.set(expand, {
            height: active ? 'auto' : 0,
            opacity: active ? 1 : 0,
            y: active ? 0 : 10,
            paddingTop: active ? 6 : 0
          });
        }
      }
    });
  }

  applyState(0, false);

  panels.forEach((panel, i) => {
    panel.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      if (activeIdx !== i) applyState(i, true);
    });
    panel.addEventListener('mouseenter', () => {
      if (window.innerWidth <= 960 || activeIdx === i) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => applyState(i, true), 55);
    });
    panel.addEventListener('mouseleave', () => {
      clearTimeout(hoverTimer);
    });
    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('a')) return;
        e.preventDefault();
        applyState(i, true);
      }
    });
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => applyState(activeIdx, false), 120);
  });
}

export function animatePhotoSwap(imgEl, nextSrc, nextAlt, captionEl, nextCaption) {
  if (!imgEl) return;
  if (isReducedMotion()) {
    imgEl.src = nextSrc;
    imgEl.alt = nextAlt || '';
    if (captionEl && nextCaption) captionEl.textContent = nextCaption;
    return;
  }

  gsap.killTweensOf(imgEl);
  gsap.to(imgEl, {
    opacity: 0,
    scale: 1.03,
    duration: 0.2,
    ease: 'power2.in',
    onComplete: () => {
      imgEl.src = nextSrc;
      imgEl.alt = nextAlt || '';
      if (captionEl && nextCaption) captionEl.textContent = nextCaption;
      gsap.fromTo(
        imgEl,
        { opacity: 0, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 0.42, ease: 'power3.out', clearProps: 'transform' }
      );
    }
  });
}
