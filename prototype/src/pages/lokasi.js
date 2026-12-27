import { initLayout } from '../components/layout.js';
import { initScrollChoreography } from '../components/motion.js';
import { getAmbonShowroomStatus, getDayOfWeekFromISO, getAmbonTodayISO, copyTextToClipboard } from '../utils/human-logic.js';

initLayout('lokasi');

const status = getAmbonShowroomStatus();
const statusMount = document.getElementById('loc-status-mount');
if (statusMount) {
  statusMount.innerHTML = `
    <span class="status-pill ${status.isOpen ? 'is-open' : 'is-closed'}">
      <i class="status-dot" aria-hidden="true"></i>
      <span>${status.badge} &middot; ${status.detail}</span>
    </span>
  `;
}

// Highlight today's operating schedule row in WIT
const todayIdx = getDayOfWeekFromISO(getAmbonTodayISO());
const todayKey = todayIdx === 0 ? 'sunday' : todayIdx === 6 ? 'saturday' : 'weekday';
const activeRow = document.querySelector(`.loc-schedule-row[data-day="${todayKey}"]`);
if (activeRow) {
  activeRow.classList.add('is-today');
  const dt = activeRow.querySelector('dt');
  if (dt) dt.textContent = `${dt.textContent} (Hari Ini)`;
}

const copyBtn = document.getElementById('loc-copy-addr');
const addrText = document.getElementById('loc-address-text')?.textContent?.trim() || '';
copyBtn?.addEventListener('click', async () => {
  const ok = await copyTextToClipboard(addrText);
  const label = copyBtn.querySelector('span');
  if (label) label.textContent = ok ? 'Alamat Tersalin' : 'Gagal Menyalin';
  setTimeout(() => {
    if (label) label.textContent = 'Salin Alamat';
  }, 2400);
});

requestAnimationFrame(() => initScrollChoreography());
