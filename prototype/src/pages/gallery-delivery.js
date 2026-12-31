import gsap from 'gsap';
import { initLayout } from '../components/layout.js';
import { initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { DELIVERY_GALLERY } from '../data/dealer-data.js';
import { getAmbonShowroomStatus, escapeHtml } from '../utils/human-logic.js';
import { getLang } from '../utils/i18n.js';

initLayout('gallery-delivery');

const reduced = isReducedMotion();
const status = getAmbonShowroomStatus();

const statusMount = document.getElementById('delivery-status-mount');
function renderDeliveryStatus() {
  if (!statusMount) return;
  const st = getAmbonShowroomStatus(new Date(), getLang());
  statusMount.innerHTML = `
    <span class="status-pill ${st.isOpen ? 'is-open' : 'is-closed'}">
      <i class="status-dot" aria-hidden="true"></i>
      <span>${st.badge} &middot; ${st.detail}</span>
    </span>
  `;
}
renderDeliveryStatus();

const delivGrid = document.getElementById('delivery-grid');

function renderDeliveryGallery(animate = false) {
  if (!delivGrid) return;
  const isEn = getLang() === 'en';
  delivGrid.innerHTML = DELIVERY_GALLERY.map((d) => `
    <article class="delivery-card">
      <div class="delivery-media">
        <img src="${d.image}" alt="${escapeHtml(isEn && d.titleEn ? d.titleEn : d.title)}" width="960" height="720" loading="lazy">
        <span class="delivery-badge">${escapeHtml(d.model)}</span>
      </div>
      <div class="delivery-body">
        <span class="delivery-cat">${escapeHtml(isEn && d.categoryLabelEn ? d.categoryLabelEn : d.categoryLabel)}</span>
        <h3>${escapeHtml(isEn && d.titleEn ? d.titleEn : d.title)}</h3>
        <p class="delivery-caption">${escapeHtml(isEn && d.captionEn ? d.captionEn : d.caption)}</p>
        <div class="delivery-foot">
          <span>${isEn ? 'Consultant' : 'Pendamping'}: <strong>${escapeHtml(d.salesName)}</strong></span>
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
  renderDeliveryGallery(false);
  window.addEventListener('ks:lang-change', () => {
    renderDeliveryStatus();
    renderDeliveryGallery(false);
  });
}

requestAnimationFrame(() => initScrollChoreography());
