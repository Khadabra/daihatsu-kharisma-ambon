import { initLayout } from '../components/layout.js';
import { initScrollChoreography } from '../components/motion.js';
import { ARTICLES } from '../data/dealer-data.js';
import { copyTextToClipboard } from '../utils/human-logic.js';

initLayout('berita');

const slug = new URLSearchParams(window.location.search).get('slug');
const art = ARTICLES.find((a) => a.slug === slug) || ARTICLES[0];

// Compute honest reading time estimate from body word count
const plainText = art.body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const wordCount = plainText ? plainText.split(' ').length : 0;
const readMins = Math.max(1, Math.round(wordCount / 180));

document.title = `${art.title} | Daihatsu Kharisma Sentosa Ambon`;
const metaDesc = document.querySelector('meta[name="description"]');
if (metaDesc && art.excerpt) {
  metaDesc.setAttribute('content', art.excerpt);
}
document.getElementById('art-crumb').textContent = art.title;
document.getElementById('art-meta').innerHTML = `<span class="news-cat">${art.category}</span> &middot; ${art.date} &middot; ${readMins} menit baca`;
document.getElementById('art-title').textContent = art.title;
document.getElementById('art-body').innerHTML = art.body;

const heroImg = document.getElementById('art-hero-img');
if (heroImg) {
  heroImg.src = art.image;
  heroImg.alt = art.title;
}

const relatedEl = document.getElementById('art-related');
if (relatedEl) {
  const others = ARTICLES.filter((a) => a.slug !== art.slug).slice(0, 2);
  relatedEl.innerHTML = others.map((o) => `
    <a href="/artikel.html?slug=${o.slug}" class="artikel-rel-item">
      <img src="${o.image}" alt="${o.title}" width="120" height="84" loading="lazy">
      <div>
        <span>${o.category}</span>
        <strong>${o.title}</strong>
      </div>
    </a>
  `).join('');
}

// Thin reading progress bar under sticky header
const bar = document.getElementById('read-progress');
function updateProgress() {
  if (!bar) return;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const ratio = Math.max(0, Math.min(1, window.scrollY / max));
  bar.style.transform = `scaleX(${ratio})`;
}
updateProgress();
window.addEventListener('scroll', updateProgress, { passive: true });

const copyBtn = document.getElementById('art-copy-link');
copyBtn?.addEventListener('click', async () => {
  const ok = await copyTextToClipboard(window.location.href);
  copyBtn.textContent = ok ? 'Tautan Tersalin' : 'Gagal Menyalin';
  setTimeout(() => { copyBtn.textContent = 'Salin Tautan'; }, 2200);
});

requestAnimationFrame(() => initScrollChoreography());
