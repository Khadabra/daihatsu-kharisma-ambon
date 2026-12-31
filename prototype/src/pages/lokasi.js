import { initLayout } from '../components/layout.js';
import { initScrollChoreography } from '../components/motion.js';
import { getAmbonShowroomStatus, getDayOfWeekFromISO, getAmbonTodayISO, copyTextToClipboard } from '../utils/human-logic.js';
import { getLang } from '../utils/i18n.js';

initLayout('lokasi');

const statusMount = document.getElementById('loc-status-mount');
function renderLocStatus() {
  const st = getAmbonShowroomStatus(new Date(), getLang());
  if (statusMount) {
    statusMount.innerHTML = `
      <span class="status-pill ${st.isOpen ? 'is-open' : 'is-closed'}">
        <i class="status-dot" aria-hidden="true"></i>
        <span>${st.badge} &middot; ${st.detail}</span>
      </span>
    `;
  }
}
renderLocStatus();

const todayIdx = getDayOfWeekFromISO(getAmbonTodayISO());
const todayKey = todayIdx === 0 ? 'sunday' : todayIdx === 6 ? 'saturday' : 'weekday';
const activeRow = document.querySelector(`.loc-schedule-row[data-day="${todayKey}"]`);
if (activeRow) {
  activeRow.classList.add('is-today');
  const dt = activeRow.querySelector('dt');
  if (dt) {
    dt.dataset.baseDay = dt.textContent.trim();
    dt.textContent = `${dt.dataset.baseDay} (${getLang() === 'en' ? 'Today' : 'Hari Ini'})`;
  }
}

window.addEventListener('ks:lang-change', () => {
  renderLocStatus();
  if (activeRow) {
    const dt = activeRow.querySelector('dt');
    if (dt && dt.dataset.baseDay) {
      const en = getLang() === 'en';
      const baseMap = { 'Senin - Jumat': 'Monday - Friday', 'Sabtu': 'Saturday', 'Minggu & Libur': 'Sundays & Holidays' };
      const baseTxt = en ? (baseMap[dt.dataset.baseDay] || dt.dataset.baseDay) : dt.dataset.baseDay;
      dt.textContent = `${baseTxt} (${en ? 'Today' : 'Hari Ini'})`;
    }
  }
});

const copyBtn = document.getElementById('loc-copy-addr');
const addrText = document.getElementById('loc-address-text')?.textContent?.trim() || '';
copyBtn?.addEventListener('click', async () => {
  const en = getLang() === 'en';
  const ok = await copyTextToClipboard(addrText);
  const label = copyBtn.querySelector('span');
  if (label) label.textContent = ok ? (en ? 'Address Copied' : 'Alamat Tersalin') : (en ? 'Copy Failed' : 'Gagal Menyalin');
  setTimeout(() => {
    if (label) label.textContent = getLang() === 'en' ? 'Copy Address' : 'Salin Alamat';
  }, 2400);
});

requestAnimationFrame(() => initScrollChoreography());
