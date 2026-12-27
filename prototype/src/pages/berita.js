import gsap from 'gsap';
import { initLayout } from '../components/layout.js';
import { initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { ARTICLES } from '../data/dealer-data.js';

initLayout('berita');

const reduced = isReducedMotion();
const featuredEl = document.getElementById('berita-featured');
const gridEl = document.getElementById('berita-grid');
const emptyEl = document.getElementById('berita-empty');
const countEl = document.getElementById('berita-count');
const searchEl = document.getElementById('berita-search');
const resetBtn = document.getElementById('berita-reset');
const tabs = Array.from(document.querySelectorAll('#berita-tabs .cat-tab'));

let activeCat = 'all';

function render() {
  const q = (searchEl?.value || '').trim().toLowerCase();
  const filtered = ARTICLES.filter((a) => {
    const matchCat = activeCat === 'all' || a.category === activeCat;
    const matchQ = !q || `${a.title} ${a.category} ${a.excerpt}`.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (countEl) countEl.textContent = `${filtered.length} Artikel`;
  if (emptyEl) emptyEl.hidden = filtered.length > 0;

  tabs.forEach((t) => {
    const active = t.dataset.cat === activeCat;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });

  if (!filtered.length) {
    if (featuredEl) featuredEl.innerHTML = '';
    if (gridEl) gridEl.innerHTML = '';
    return;
  }

  const showLead = activeCat === 'all' && !q;
  const lead = showLead ? filtered[0] : null;
  const rest = showLead ? filtered.slice(1) : filtered;

  if (featuredEl) {
    featuredEl.innerHTML = lead ? `
      <article class="berita-featured">
        <a href="/artikel.html?slug=${lead.slug}" class="berita-featured-media">
          <img src="${lead.image}" alt="${lead.title}" width="960" height="600" fetchpriority="high">
        </a>
        <div class="berita-featured-body">
          <div class="news-meta"><span class="news-cat">${lead.category}</span> &middot; ${lead.date}</div>
          <h2><a href="/artikel.html?slug=${lead.slug}">${lead.title}</a></h2>
          <p>${lead.excerpt}</p>
          <a href="/artikel.html?slug=${lead.slug}" class="btn btn-primary btn-sm" style="align-self:flex-start;">
            <span>Baca Artikel</span>
            <span class="btn-arrow-box" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="9 18 15 12 9 6"/></svg>
            </span>
          </a>
        </div>
      </article>
    ` : '';
  }

  if (gridEl) {
    gridEl.innerHTML = rest.map((a) => `
      <article class="berita-card">
        <a href="/artikel.html?slug=${a.slug}" class="berita-card-media">
          <img src="${a.image}" alt="${a.title}" width="640" height="400" loading="lazy">
        </a>
        <div class="berita-card-body">
          <div class="news-meta"><span class="news-cat">${a.category}</span> &middot; ${a.date}</div>
          <h2><a href="/artikel.html?slug=${a.slug}">${a.title}</a></h2>
          <p>${a.excerpt}</p>
          <a class="text-arrow-link" href="/artikel.html?slug=${a.slug}">
            <span>Baca Selengkapnya</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
          </a>
        </div>
      </article>
    `).join('');

    if (!reduced) {
      gsap.fromTo(
        gridEl.querySelectorAll('.berita-card'),
        { opacity: 0.01, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.045, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }
  }
}

tabs.forEach((t) => t.addEventListener('click', () => {
  activeCat = t.dataset.cat;
  render();
}));
searchEl?.addEventListener('input', render);
resetBtn?.addEventListener('click', () => {
  activeCat = 'all';
  if (searchEl) searchEl.value = '';
  render();
});

render();
requestAnimationFrame(() => initScrollChoreography());
