import { initLayout } from '../components/layout.js';
import { initScrollChoreography } from '../components/motion.js';
import { ARTICLES } from '../data/dealer-data.js';
import { copyTextToClipboard } from '../utils/human-logic.js';
import { getLang } from '../utils/i18n.js';

initLayout('berita');

const slug = new URLSearchParams(window.location.search).get('slug');
const art = ARTICLES.find((a) => a.slug === slug) || ARTICLES[0];

function renderArticle() {
  const en = getLang() === 'en';
  const title = en && art.titleEn ? art.titleEn : art.title;
  const cat = en && art.categoryEn ? art.categoryEn : art.category;
  const date = en && art.dateEn ? art.dateEn : art.date;
  const excerpt = en && art.excerptEn ? art.excerptEn : art.excerpt;
  const body = en && art.bodyEn ? art.bodyEn : art.body;

  const plainText = body.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const wordCount = plainText ? plainText.split(' ').length : 0;
  const readMins = Math.max(1, Math.round(wordCount / 180));

  document.title = `${title} | Daihatsu Kharisma Sentosa Ambon`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && excerpt) {
    metaDesc.setAttribute('content', excerpt);
  }
  document.getElementById('art-crumb').textContent = title;
  document.getElementById('art-meta').innerHTML = `<span class="news-cat">${cat}</span> &middot; ${date} &middot; ${readMins} ${en ? 'min read' : 'menit baca'}`;
  document.getElementById('art-title').textContent = title;
  document.getElementById('art-body').innerHTML = body;

  const heroImg = document.getElementById('art-hero-img');
  if (heroImg) {
    heroImg.src = art.image;
    heroImg.alt = title;
  }

  const relatedEl = document.getElementById('art-related');
  if (relatedEl) {
    const others = ARTICLES.filter((a) => a.slug !== art.slug).slice(0, 2);
    relatedEl.innerHTML = others.map((o) => `
      <a href="/artikel.html?slug=${o.slug}" class="artikel-rel-item">
        <img src="${o.image}" alt="${en && o.titleEn ? o.titleEn : o.title}" width="120" height="84" loading="lazy">
        <div>
          <span>${en && o.categoryEn ? o.categoryEn : o.category}</span>
          <strong>${en && o.titleEn ? o.titleEn : o.title}</strong>
        </div>
      </a>
    `).join('');
  }
}
renderArticle();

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
  const en = getLang() === 'en';
  const ok = await copyTextToClipboard(window.location.href);
  copyBtn.textContent = ok ? (en ? 'Link Copied' : 'Tautan Tersalin') : (en ? 'Copy Failed' : 'Gagal Menyalin');
  setTimeout(() => { copyBtn.textContent = en ? 'Copy Link' : 'Salin Tautan'; }, 2200);
});

window.addEventListener('ks:lang-change', renderArticle);

requestAnimationFrame(() => initScrollChoreography());
