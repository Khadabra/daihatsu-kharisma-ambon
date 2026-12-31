import { initLayout } from '../components/layout.js';
import { initScrollChoreography } from '../components/motion.js';
import { getAmbonShowroomStatus } from '../utils/human-logic.js';
import { getLang } from '../utils/i18n.js';

initLayout('tentang');

const mount = document.getElementById('about-status-mount');
function renderAboutWit() {
  if (!mount) return;
  const status = getAmbonShowroomStatus(new Date(), getLang());
  mount.innerHTML = `
    <span class="status-pill ${status.isOpen ? 'is-open' : 'is-closed'}">
      <i class="status-dot" aria-hidden="true"></i>
      <span>${status.badge} &middot; ${status.detail}</span>
    </span>
  `;
}

renderAboutWit();
window.addEventListener('ks:lang-change', renderAboutWit);

// Interactive hairline 3S accordion rows on About Us editorial spread
const steps = Array.from(document.querySelectorAll('[data-about-step]'));
steps.forEach((item) => {
  const trigger = item.querySelector('.about-3s-trigger');
  if (!trigger) return;
  trigger.addEventListener('click', () => {
    if (item.classList.contains('is-open')) return;
    steps.forEach((row) => {
      row.classList.remove('is-open');
      row.querySelector('.about-3s-trigger')?.setAttribute('aria-expanded', 'false');
    });
    item.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
  });
});

requestAnimationFrame(() => initScrollChoreography());
