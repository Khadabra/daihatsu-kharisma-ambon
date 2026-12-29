import gsap from 'gsap';
import { initLayout } from '../components/layout.js';
import { initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { VEHICLES, formatRupiah } from '../data/dealer-data.js';
import { saveLastInterest, copyTextToClipboard } from '../utils/human-logic.js';

initLayout('simulasi');

const reduced = isReducedMotion();
const params = new URLSearchParams(window.location.search);
const priced = VEHICLES.filter((v) => v.priceRef > 0);

const pickerEl = document.getElementById('sim-model-picker');
const stageBg = document.getElementById('sim-stage-bg');
const stageCar = document.getElementById('sim-stage-car');
const stageCat = document.getElementById('sim-stage-cat');
const stageName = document.getElementById('sim-stage-name');
const stagePrice = document.getElementById('sim-stage-price');

const dpSlider = document.getElementById('calc-dp');
const dpBadge = document.getElementById('calc-dp-pct');
const dpLabel = document.getElementById('calc-dp-label');
const dpPills = Array.from(document.querySelectorAll('#dp-pills .sim-pill-btn'));

const tenorBadge = document.getElementById('calc-tenor-label');
const tenorPills = Array.from(document.querySelectorAll('#tenor-pills .sim-pill-btn'));

const tradeToggle = document.getElementById('tradein-toggle');
const tradeBody = document.getElementById('tradein-body');
const tradeSlider = document.getElementById('tradein-val');
const tradeValLabel = document.getElementById('tradein-val-label');

const outMonthly = document.getElementById('calc-out-monthly');
const outDp = document.getElementById('calc-out-dp');
const outPrincipal = document.getElementById('calc-out-principal');
const barDp = document.getElementById('bar-dp');
const barPrincipal = document.getElementById('bar-principal');
const barInterest = document.getElementById('bar-interest');
const pctDpEl = document.getElementById('sim-pct-dp');
const pctPrincipalEl = document.getElementById('sim-pct-principal');
const pctInterestEl = document.getElementById('sim-pct-interest');
const cta = document.getElementById('calc-to-contact');
const copySummaryBtn = document.getElementById('calc-copy-summary');

let selectedId = params.get('model') && priced.some((v) => v.id === params.get('model'))
  ? params.get('model')
  : 'all-new-xenia';
const paramDp = Number(params.get('dp'));
let dpPct = [20, 25, 30, 40, 50].includes(paramDp) ? paramDp : 25;
let tenorMonths = 60;
if (dpSlider) dpSlider.value = String(dpPct);

function renderPicker() {
  if (!pickerEl) return;
  pickerEl.innerHTML = priced.map((v) => {
    const active = v.id === selectedId;
    return `
      <button type="button" class="sim-model-opt ${active ? 'is-active' : ''}" data-model="${v.id}" role="radio" aria-checked="${active}">
        <img src="${v.stageImage}" alt="${v.name}" width="120" height="72" loading="lazy">
        <span>${v.name}</span>
      </button>
    `;
  }).join('');

  pickerEl.querySelectorAll('.sim-model-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextId = btn.dataset.model;
      if (nextId === selectedId) return;
      selectedId = nextId;
      pickerEl.querySelectorAll('.sim-model-opt').forEach((b) => {
        const a = b.dataset.model === selectedId;
        b.classList.toggle('is-active', a);
        b.setAttribute('aria-checked', String(a));
      });
      updateStage(true);
      updateCalc();
    });
  });
}

function updateStage(animate) {
  const v = priced.find((x) => x.id === selectedId) || priced[0];
  if (stageBg) {
    stageBg.className = `sim-stage-bg vw-bg-${v.category.toLowerCase()}`;
    stageBg.style.backgroundImage = `url('${v.stageBackdrop}')`;
  }
  if (stageCat) stageCat.textContent = v.category;
  if (stageName) stageName.textContent = v.name;
  if (stagePrice) stagePrice.textContent = `${v.priceLabel}*`;
  if (stageCar) {
    if (animate && !reduced) {
      gsap.to(stageCar, {
        opacity: 0,
        x: -20,
        duration: 0.16,
        ease: 'power2.in',
        onComplete: () => {
          stageCar.src = v.stageImage;
          stageCar.alt = `Daihatsu ${v.name}`;
          gsap.fromTo(
            stageCar,
            { opacity: 0, x: 24 },
            { opacity: 1, x: 0, duration: 0.42, ease: 'power3.out', clearProps: 'transform,opacity' }
          );
        }
      });
    } else {
      stageCar.src = v.stageImage;
      stageCar.alt = `Daihatsu ${v.name}`;
    }
  }
}

function updateCalc() {
  const v = priced.find((x) => x.id === selectedId) || priced[0];
  const tradeOn = Boolean(tradeToggle?.checked);
  const tradeVal = tradeOn ? Number(tradeSlider?.value || 0) : 0;

  if (tradeBody) tradeBody.hidden = !tradeOn;
  if (tradeValLabel) tradeValLabel.textContent = `- ${formatRupiah(tradeVal)}`;

  const dp = v.priceRef * (dpPct / 100);
  const rawPrincipal = v.priceRef - dp - tradeVal;
  const principal = Math.max(0, rawPrincipal);
  const totalInterest = principal * 0.065 * (tenorMonths / 12);
  const monthly = tenorMonths > 0 ? (principal + totalInterest) / tenorMonths : 0;

  if (dpBadge) dpBadge.textContent = `${dpPct}%`;
  if (dpLabel) dpLabel.textContent = `Uang Muka (DP ${dpPct}%)`;
  if (tenorBadge) tenorBadge.textContent = `${tenorMonths} Bulan`;
  if (outDp) outDp.textContent = formatRupiah(dp);
  if (outPrincipal) outPrincipal.textContent = formatRupiah(principal);
  if (outMonthly) outMonthly.textContent = formatRupiah(monthly);

  // Composition bar percentages (DP + Principal + Interest)
  const totalPaid = dp + principal + totalInterest;
  const pDp = totalPaid > 0 ? Math.round((dp / totalPaid) * 100) : 0;
  const pInt = totalPaid > 0 ? Math.round((totalInterest / totalPaid) * 100) : 0;
  const pPri = Math.max(0, 100 - pDp - pInt);

  if (barDp) barDp.style.width = `${pDp}%`;
  if (barPrincipal) barPrincipal.style.width = `${pPri}%`;
  if (barInterest) barInterest.style.width = `${pInt}%`;
  if (pctDpEl) pctDpEl.textContent = `${pDp}%`;
  if (pctPrincipalEl) pctPrincipalEl.textContent = `${pPri}%`;
  if (pctInterestEl) pctInterestEl.textContent = `${pInt}%`;

  const tradeSuffix = tradeOn ? `, Trade-In ${formatRupiah(tradeVal)}` : '';
  const summaryLabel = `${v.name} (DP ${dpPct}%, ${tenorMonths} bln${tradeSuffix})`;
  saveLastInterest({
    id: v.id,
    name: v.name,
    variant: '',
    summary: summaryLabel,
    source: 'simulasi'
  });
  if (cta) {
    cta.href = `/kontak.html?topik=Simulasi+Kredit&unit=${encodeURIComponent(summaryLabel)}`;
  }

  dpPills.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.dp) === dpPct));
  tenorPills.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.tenor) === tenorMonths));
}

dpSlider?.addEventListener('input', () => {
  dpPct = Number(dpSlider.value);
  updateCalc();
});

dpPills.forEach((btn) => {
  btn.addEventListener('click', () => {
    dpPct = Number(btn.dataset.dp);
    if (dpSlider) dpSlider.value = String(dpPct);
    updateCalc();
  });
});

tenorPills.forEach((btn) => {
  btn.addEventListener('click', () => {
    tenorMonths = Number(btn.dataset.tenor);
    updateCalc();
  });
});

tradeToggle?.addEventListener('change', updateCalc);
tradeSlider?.addEventListener('input', updateCalc);

copySummaryBtn?.addEventListener('click', async () => {
  const v = priced.find((x) => x.id === selectedId) || priced[0];
  const tradeOn = Boolean(tradeToggle?.checked);
  const tradeVal = tradeOn ? Number(tradeSlider?.value || 0) : 0;
  const dp = v.priceRef * (dpPct / 100);
  const principal = Math.max(0, v.priceRef - dp - tradeVal);
  const totalInterest = principal * 0.065 * (tenorMonths / 12);
  const monthly = tenorMonths > 0 ? (principal + totalInterest) / tenorMonths : 0;
  const summary = [
    'Simulasi Kredit Daihatsu Ambon',
    `Model: ${v.name} (${v.priceLabel}*)`,
    `Uang Muka (DP ${dpPct}%): ${formatRupiah(dp)}`,
    tradeOn ? `Potongan Trade-In: ${formatRupiah(tradeVal)}` : '',
    `Tenor: ${tenorMonths} Bulan`,
    `Estimasi Angsuran: ${formatRupiah(monthly)} / bln*`
  ].filter(Boolean).join('\n');
  const ok = await copyTextToClipboard(summary);
  copySummaryBtn.textContent = ok ? 'Hitungan Tersalin' : 'Gagal Menyalin';
  setTimeout(() => { copySummaryBtn.textContent = 'Salin Hitungan'; }, 2200);
});

renderPicker();
updateStage(false);
updateCalc();
requestAnimationFrame(() => initScrollChoreography());
