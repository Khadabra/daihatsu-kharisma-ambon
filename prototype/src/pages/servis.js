import { initLayout } from '../components/layout.js';
import {
  getAmbonShowroomStatus,
  getAmbonTodayISO,
  getDayOfWeekFromISO,
  getLastInterest,
  isValidIndonesianPhone,
  copyTextToClipboard,
  escapeHtml
} from '../utils/human-logic.js';
import { getLang } from '../utils/i18n.js';

initLayout('servis');

const statusMount = document.getElementById('svc-status-mount');
function renderSvcWit() {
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
renderSvcWit();
window.addEventListener('ks:lang-change', renderSvcWit);

const form = document.getElementById('svc-form');
const receipt = document.getElementById('svc-receipt');
const carInput = document.getElementById('svc-car');
const dateInput = document.getElementById('svc-date');
const dateErr = document.getElementById('svc-date-err');
const formErr = document.getElementById('svc-form-err');
const submitBtn = document.getElementById('svc-submit');
const slotPillsWrap = document.getElementById('svc-slot-pills');
const slotDayLabel = document.getElementById('svc-slot-day');
const typePills = Array.from(document.querySelectorAll('#svc-type-pills .sim-pill-btn'));

const WEEKDAY_SLOTS = ['08.30', '10.00', '11.30', '13.30', '15.00'];
const SATURDAY_SLOTS = ['08.30', '10.00', '11.00'];

let selectedService = 'Servis Berkala';
let selectedSlot = WEEKDAY_SLOTS[0];

const last = getLastInterest();
if (last && carInput && !carInput.value) {
  carInput.value = last.name;
}

if (dateInput) {
  dateInput.min = getAmbonTodayISO();
}

function renderSlots(dayIdx) {
  if (!slotPillsWrap) return;
  if (dayIdx === 0) {
    slotPillsWrap.innerHTML = '';
    if (slotDayLabel) slotDayLabel.textContent = 'Bengkel Tutup';
    return;
  }
  const isSat = dayIdx === 6;
  const slots = isSat ? SATURDAY_SLOTS : WEEKDAY_SLOTS;
  if (!slots.includes(selectedSlot)) selectedSlot = slots[0];
  if (slotDayLabel) slotDayLabel.textContent = isSat ? 'Sabtu, 08.00 - 12.00 WIT' : 'Senin - Jumat, WIT';

  slotPillsWrap.innerHTML = slots.map((s) => `
    <button type="button" class="sim-pill-btn ${s === selectedSlot ? 'is-active' : ''}" data-slot="${s}">${s}</button>
  `).join('');

  slotPillsWrap.querySelectorAll('.sim-pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSlot = btn.dataset.slot;
      slotPillsWrap.querySelectorAll('.sim-pill-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.slot === selectedSlot);
      });
    });
  });
}

function validateDate() {
  if (!dateInput) return true;
  const val = dateInput.value;
  if (!val) {
    if (dateErr) dateErr.hidden = true;
    if (submitBtn) submitBtn.disabled = false;
    renderSlots(1);
    return true;
  }
  const day = getDayOfWeekFromISO(val);
  renderSlots(day);
  if (day === 0) {
    if (dateErr) {
      dateErr.textContent = 'Bengkel tutup pada hari Minggu. Silakan pilih Senin sampai Sabtu.';
      dateErr.hidden = false;
    }
    if (submitBtn) submitBtn.disabled = true;
    return false;
  }
  if (dateErr) dateErr.hidden = true;
  if (submitBtn) submitBtn.disabled = false;
  return true;
}

renderSlots(1);
dateInput?.addEventListener('change', validateDate);

typePills.forEach((btn) => {
  btn.addEventListener('click', () => {
    selectedService = btn.dataset.val;
    typePills.forEach((b) => b.classList.toggle('is-active', b === btn));
  });
});

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (formErr) formErr.hidden = true;
  const name = document.getElementById('svc-name').value.trim();
  const phone = document.getElementById('svc-phone').value.trim();
  const car = carInput.value.trim();
  const date = dateInput.value;
  const note = document.getElementById('svc-note').value.trim();

  if (!name || !phone || !car || !date) {
    formErr.textContent = 'Lengkapi nama, nomor WhatsApp/telepon, unit, dan tanggal kunjungan.';
    formErr.hidden = false;
    return;
  }
  if (!isValidIndonesianPhone(phone)) {
    formErr.textContent = 'Format nomor belum sesuai. Gunakan angka seperti 0812xxxxxxxx.';
    formErr.hidden = false;
    return;
  }
  if (!validateDate()) return;

  const refCode = 'KS-SRV-' + String(Date.now()).slice(-4);
  const summaryText = [
    `Booking Servis Daihatsu Ambon (${refCode})`,
    `Nama: ${name}`,
    `Telepon: ${phone}`,
    `Unit: ${car}`,
    `Layanan: ${selectedService}`,
    `Jadwal: ${date} pukul ${selectedSlot} WIT`,
    note ? `Catatan: ${note}` : ''
  ].filter(Boolean).join('\n');

  receipt.innerHTML = `
    <div class="receipt-top">
      <strong>Ringkasan Booking Siap Dikirim</strong>
      <span>Ref: ${refCode}</span>
    </div>
    <pre class="receipt-pre">${escapeHtml(summaryText)}</pre>
    <div class="receipt-actions">
      <button type="button" class="btn btn-primary btn-sm" id="svc-copy-btn">Salin Ringkasan</button>
      <a href="tel:09113682299" class="btn btn-outline btn-sm">Telepon (0911) 3682299</a>
    </div>
  `;
  receipt.hidden = false;
  document.getElementById('svc-copy-btn')?.addEventListener('click', async (ev) => {
    const ok = await copyTextToClipboard(summaryText);
    ev.currentTarget.textContent = ok ? 'Tersalin' : 'Gagal Menyalin';
  });
  form.reset();
  renderSlots(1);
  receipt.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
