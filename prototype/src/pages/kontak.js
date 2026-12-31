import { initLayout } from '../components/layout.js';
import {
  getAmbonShowroomStatus,
  getAmbonTodayISO,
  getDayOfWeekFromISO,
  getLastInterest,
  clearLastInterest,
  isValidIndonesianPhone,
  copyTextToClipboard,
  escapeHtml
} from '../utils/human-logic.js';
import { getLang } from '../utils/i18n.js';

initLayout('kontak');

const statusMount = document.getElementById('cnt-status-mount');
const darkStatus = document.getElementById('cnt-dark-status');
function renderKontakWit() {
  const st = getAmbonShowroomStatus(new Date(), getLang());
  const html = `
    <span class="status-pill ${st.isOpen ? 'is-open' : 'is-closed'}">
      <i class="status-dot" aria-hidden="true"></i>
      <span>${st.badge} &middot; ${st.detail}</span>
    </span>
  `;
  if (statusMount) statusMount.innerHTML = html;
  if (darkStatus) darkStatus.innerHTML = html;
}
renderKontakWit();
window.addEventListener('ks:lang-change', renderKontakWit);

const params = new URLSearchParams(window.location.search);
const topicPills = Array.from(document.querySelectorAll('#cnt-topic-pills .sim-pill-btn'));
const unitInput = document.getElementById('cnt-unit');
const tdWrap = document.getElementById('cnt-td-wrap');
const tdDate = document.getElementById('cnt-td-date');
const tdErr = document.getElementById('cnt-td-err');
const tiWrap = document.getElementById('cnt-ti-wrap');
const tiCar = document.getElementById('cnt-ti-car');
const interestChip = document.getElementById('cnt-interest-chip');
const interestText = document.getElementById('cnt-interest-text');
const interestClear = document.getElementById('cnt-interest-clear');
const form = document.getElementById('cnt-form');
const formErr = document.getElementById('cnt-form-err');
const submitBtn = document.getElementById('cnt-submit');
const receipt = document.getElementById('cnt-receipt');

let activeTopic = 'Tanya Harga / Promo';

if (tdDate) tdDate.min = getAmbonTodayISO();

function setTopic(nextTopic) {
  activeTopic = nextTopic;
  topicPills.forEach((p) => p.classList.toggle('is-active', p.dataset.topic === activeTopic));
  if (tdWrap) tdWrap.hidden = activeTopic !== 'Jadwal Test Drive';
  if (tiWrap) tiWrap.hidden = activeTopic !== 'Tukar Tambah';
  validateTdDate();
}

function validateTdDate() {
  if (activeTopic !== 'Jadwal Test Drive' || !tdDate || !tdDate.value) {
    if (tdErr) tdErr.hidden = true;
    if (submitBtn) submitBtn.disabled = false;
    return true;
  }
  if (getDayOfWeekFromISO(tdDate.value) === 0) {
    if (tdErr) {
      tdErr.textContent = 'Showroom tutup hari Minggu. Pilih Senin sampai Sabtu.';
      tdErr.hidden = false;
    }
    if (submitBtn) submitBtn.disabled = true;
    return false;
  }
  if (tdErr) tdErr.hidden = true;
  if (submitBtn) submitBtn.disabled = false;
  return true;
}

const urlTopic = params.get('topik');
if (urlTopic && topicPills.some((p) => p.dataset.topic === urlTopic)) {
  setTopic(urlTopic);
} else {
  setTopic(activeTopic);
}

const urlUnit = params.get('unit');
const urlMsg = params.get('pesan');
const msgInput = document.getElementById('cnt-msg');
const last = getLastInterest();
if (urlUnit && unitInput) {
  unitInput.value = urlUnit;
} else if (last && unitInput && interestChip && interestText) {
  unitInput.value = last.summary;
  interestText.textContent = last.summary;
  interestChip.hidden = false;
}
if (urlMsg && msgInput) {
  msgInput.value = urlMsg.slice(0, 500);
}

interestClear?.addEventListener('click', () => {
  clearLastInterest();
  if (unitInput) unitInput.value = '';
  if (interestChip) interestChip.hidden = true;
});

topicPills.forEach((btn) => {
  btn.addEventListener('click', () => setTopic(btn.dataset.topic));
});
tdDate?.addEventListener('change', validateTdDate);

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (formErr) formErr.hidden = true;
  const name = document.getElementById('cnt-name').value.trim();
  const phone = document.getElementById('cnt-phone').value.trim();
  const unit = unitInput.value.trim();
  const msg = document.getElementById('cnt-msg').value.trim();
  const oldCar = tiCar?.value.trim() || '';
  const td = tdDate?.value || '';

  if (!name || !phone) {
    formErr.textContent = 'Nama lengkap dan nomor WhatsApp/telepon wajib diisi.';
    formErr.hidden = false;
    return;
  }
  if (!isValidIndonesianPhone(phone)) {
    formErr.textContent = 'Format nomor belum sesuai. Gunakan angka seperti 0812xxxxxxxx.';
    formErr.hidden = false;
    return;
  }
  if (!validateTdDate()) return;

  const refCode = 'KS-REQ-' + String(Date.now()).slice(-4);
  const summaryText = [
    `Permintaan Daihatsu Ambon (${refCode})`,
    `Keperluan: ${activeTopic}`,
    `Nama: ${name}`,
    `Telepon: ${phone}`,
    unit ? `Unit: ${unit}` : '',
    activeTopic === 'Jadwal Test Drive' && td ? `Rencana Test Drive: ${td}` : '',
    activeTopic === 'Tukar Tambah' && oldCar ? `Mobil Lama: ${oldCar}` : '',
    msg ? `Pesan: ${msg}` : ''
  ].filter(Boolean).join('\n');

  receipt.innerHTML = `
    <div class="receipt-top">
      <strong>Permintaan Siap Diteruskan</strong>
      <span>Ref: ${refCode}</span>
    </div>
    <pre class="receipt-pre">${escapeHtml(summaryText)}</pre>
    <div class="receipt-actions">
      <button type="button" class="btn btn-primary btn-sm" id="cnt-copy-btn">Salin Ringkasan</button>
      <a href="tel:09113682299" class="btn btn-outline btn-sm">Telepon (0911) 3682299</a>
    </div>
  `;
  receipt.hidden = false;
  document.getElementById('cnt-copy-btn')?.addEventListener('click', async (ev) => {
    const ok = await copyTextToClipboard(summaryText);
    ev.currentTarget.textContent = ok ? 'Tersalin' : 'Gagal Menyalin';
  });
  form.reset();
  if (interestChip) interestChip.hidden = true;
  receipt.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
