import { initLayout } from '../components/layout.js';
import { initScrollChoreography } from '../components/motion.js';
import { getAmbonShowroomStatus } from '../utils/human-logic.js';

initLayout('tentang');

const status = getAmbonShowroomStatus();
const mount = document.getElementById('about-status-mount');
if (mount) {
  mount.innerHTML = `
    <span class="status-pill ${status.isOpen ? 'is-open' : 'is-closed'}">
      <i class="status-dot" aria-hidden="true"></i>
      <span>${status.badge} &middot; ${status.detail}</span>
    </span>
  `;
}

requestAnimationFrame(() => initScrollChoreography());
