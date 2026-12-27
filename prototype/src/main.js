import { VEHICLES, SALES_TEAM, FAQS, DEALER } from './data/dealer-data.js';

const formatRupiah = (n) => 'Rp ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/* 1. Sticky Header & Dropdown */
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 10);
}, { passive: true });

const ddTrigger = document.querySelector('.nav-dropdown-trigger');
const ddPanel = document.getElementById('models-menu');
if (ddTrigger && ddPanel) {
  ddTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = ddPanel.hidden;
    ddPanel.hidden = !open;
    ddTrigger.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (!ddPanel.contains(e.target) && e.target !== ddTrigger) {
      ddPanel.hidden = true;
      ddTrigger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* 2. Mobile Drawer */
const mobileOpen = document.getElementById('mobile-open');
const mobileClose = document.getElementById('mobile-close');
const drawer = document.getElementById('mobile-drawer');
const backdrop = document.getElementById('drawer-backdrop');

function setDrawer(open) {
  drawer.classList.toggle('is-open', open);
  drawer.setAttribute('aria-hidden', String(!open));
  mobileOpen.setAttribute('aria-expanded', String(open));
  backdrop.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) mobileClose.focus();
}
mobileOpen?.addEventListener('click', () => setDrawer(true));
mobileClose?.addEventListener('click', () => setDrawer(false));
backdrop?.addEventListener('click', () => setDrawer(false));
drawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

/* 3. Hero Full-Width Carousel */
const track = document.getElementById('hero-track');
const slides = track ? Array.from(track.querySelectorAll('.hero-slide')) : [];
const dots = Array.from(document.querySelectorAll('.hero-dot'));
let activeSlide = 0;
let slideTimer = null;

function goSlide(idx) {
  if (!slides.length) return;
  activeSlide = (idx + slides.length) % slides.length;
  track.style.transform = `translateX(-${activeSlide * 100}%)`;
  slides.forEach((s, i) => s.setAttribute('aria-hidden', String(i !== activeSlide)));
  dots.forEach((d, i) => {
    d.classList.toggle('is-active', i === activeSlide);
    d.setAttribute('aria-selected', String(i === activeSlide));
  });
}

function startAuto() {
  stopAuto();
  slideTimer = setInterval(() => goSlide(activeSlide + 1), 6500);
}
function stopAuto() {
  if (slideTimer) clearInterval(slideTimer);
}

document.getElementById('hero-prev')?.addEventListener('click', () => { goSlide(activeSlide - 1); startAuto(); });
document.getElementById('hero-next')?.addEventListener('click', () => { goSlide(activeSlide + 1); startAuto(); });
dots.forEach((d) => d.addEventListener('click', () => { goSlide(Number(d.dataset.slide)); startAuto(); }));

const carouselEl = document.querySelector('.hero-carousel');
carouselEl?.addEventListener('mouseenter', stopAuto);
carouselEl?.addEventListener('mouseleave', startAuto);
startAuto();

/* 4. Render 4-Column Lineup Grid */
const lineupGrid = document.getElementById('lineup-grid');
const catTabs = Array.from(document.querySelectorAll('.cat-tab'));

function renderLineup() {
  if (!lineupGrid) return;
  lineupGrid.innerHTML = VEHICLES.map((v) => `
    <article class="lineup-card" data-category="${v.category}">
      <div class="lineup-img-wrap">
        <img src="${v.image}" alt="Daihatsu ${v.name}" width="640" height="400" loading="lazy">
      </div>
      <h3 class="lineup-name">${v.name}</h3>
      <p class="lineup-price">${v.priceRef > 0 ? `Mulai dari <strong>${v.priceLabel}*</strong>` : `<strong>${v.priceLabel}</strong>`}</p>
      <button type="button" class="lineup-action" data-open-vehicle="${v.id}">
        <span>Lihat Detail</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </article>
  `).join('');
}
renderLineup();

function applyCategory(cat) {
  catTabs.forEach((t) => {
    const active = t.dataset.filter === cat;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.lineup-card').forEach((card) => {
    card.hidden = cat !== 'all' && card.dataset.category !== cat;
  });
}

catTabs.forEach((t) => t.addEventListener('click', () => applyCategory(t.dataset.filter)));
document.querySelectorAll('[data-nav-cat]').forEach((link) => {
  link.addEventListener('click', () => {
    applyCategory(link.dataset.navCat);
    if (ddPanel) ddPanel.hidden = true;
  });
});

/* 5. Vehicle Detail Modal */
const modal = document.getElementById('vehicle-modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

function openVehicleModal(id) {
  const v = VEHICLES.find((x) => x.id === id);
  if (!v || !modal || !modalBody) return;

  const variantRows = v.variants.map((vr) => `
    <tr>
      <td><strong>${vr.name}</strong></td>
      <td>${vr.trans}</td>
      <td>${vr.price}</td>
    </tr>
  `).join('');

  modalBody.innerHTML = `
    <div class="modal-img-box">
      <img src="${v.image}" alt="Daihatsu ${v.name}" width="640" height="400">
    </div>
    <div>
      <span class="eyebrow">${v.category}</span>
      <h2 id="modal-title" style="margin:0 0 8px; font-family:var(--font-display); font-size:1.7rem;">${v.name}</h2>
      <p style="margin:0 0 12px; color:var(--ink-muted); font-size:0.92rem;">${v.tagline}</p>
      <div class="modal-spec-grid">
        <div class="modal-spec"><span>Mesin</span><strong>${v.engine}</strong></div>
        <div class="modal-spec"><span>Transmisi</span><strong>${v.transmission}</strong></div>
        <div class="modal-spec"><span>Kapasitas</span><strong>${v.seats}</strong></div>
        <div class="modal-spec"><span>Bahan Bakar</span><strong>${v.fuel}</strong></div>
      </div>
      <table class="modal-variants">
        <thead><tr><th>Varian</th><th>Transmisi</th><th>Estimasi Harga</th></tr></thead>
        <tbody>${variantRows}</tbody>
      </table>
      <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:20px;">
        <a href="#simulasi" class="btn btn-outline btn-sm" id="modal-to-calc">Simulasi Kredit</a>
        <a href="${DEALER.phoneHref}" class="btn btn-primary btn-sm">Hubungi Kantor ${DEALER.phone}</a>
      </div>
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modalClose.focus();
  document.getElementById('modal-to-calc')?.addEventListener('click', () => {
    closeVehicleModal();
    if (v.priceRef > 0 && calcModel) {
      calcModel.value = v.id;
      updateCalc();
    }
  });
}

function closeVehicleModal() {
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-open-vehicle]');
  if (trigger) {
    openVehicleModal(trigger.dataset.openVehicle);
  }
});
modalClose?.addEventListener('click', closeVehicleModal);
modal?.addEventListener('click', (e) => {
  if (e.target === modal) closeVehicleModal();
});

/* 6. Credit Estimate Calculator */
const calcModel = document.getElementById('calc-model');
const calcDp = document.getElementById('calc-dp');
const calcDpPct = document.getElementById('calc-dp-pct');
const calcTenor = document.getElementById('calc-tenor');
const outDp = document.getElementById('calc-out-dp');
const outMonthly = document.getElementById('calc-out-monthly');

function initCalc() {
  if (!calcModel) return;
  const priced = VEHICLES.filter((v) => v.priceRef > 0);
  calcModel.innerHTML = priced.map((v) => `<option value="${v.id}">${v.name} (${v.priceLabel}*)</option>`).join('');
  updateCalc();
}

function updateCalc() {
  if (!calcModel || !calcDp || !calcTenor) return;
  const v = VEHICLES.find((x) => x.id === calcModel.value);
  if (!v || !v.priceRef) return;
  const dpPct = Number(calcDp.value);
  const months = Number(calcTenor.value);
  const dpAmount = v.priceRef * (dpPct / 100);
  const principal = v.priceRef - dpAmount;
  const annualFlatRate = 0.065;
  const years = months / 12;
  const totalInterest = principal * annualFlatRate * years;
  const monthly = (principal + totalInterest) / months;

  if (calcDpPct) calcDpPct.textContent = `${dpPct}%`;
  if (outDp) outDp.textContent = formatRupiah(dpAmount);
  if (outMonthly) outMonthly.textContent = formatRupiah(monthly);
}

calcModel?.addEventListener('change', updateCalc);
calcDp?.addEventListener('input', updateCalc);
calcTenor?.addEventListener('change', updateCalc);
initCalc();

/* 7. Render Sales Team Directory */
const salesGrid = document.getElementById('sales-grid');
if (salesGrid) {
  salesGrid.innerHTML = SALES_TEAM.map((s) => `
    <article class="sales-card">
      <div class="sales-top">
        <div class="sales-avatar" aria-hidden="true">${s.initials}</div>
        <div>
          <h3 class="sales-name">${s.name}</h3>
          <p class="sales-role">${s.role}</p>
          <p class="sales-area">${s.area}</p>
        </div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:auto;">
        <a href="#lokasi" class="btn btn-outline btn-sm">Hubungi Dealer</a>
        <a href="${DEALER.phoneHref}" class="btn btn-primary btn-sm">Telepon Kantor</a>
      </div>
    </article>
  `).join('');
}

/* 8. FAQ Chatbot */
const faqToggle = document.getElementById('faq-toggle');
const faqPanel = document.getElementById('faq-panel');
const faqClose = document.getElementById('faq-close');
const faqMessages = document.getElementById('faq-messages');
const faqForm = document.getElementById('faq-form');
const faqInput = document.getElementById('faq-input');
const faqHint = document.getElementById('faq-hint');
let faqInit = false;

function appendMsg(text, role, chips) {
  const box = document.createElement('div');
  box.className = `faq-msg ${role === 'user' ? 'faq-user' : 'faq-bot'}`;
  const p = document.createElement('p');
  p.style.margin = '0';
  p.textContent = text;
  box.appendChild(p);
  if (chips && chips.length) {
    const wrap = document.createElement('div');
    wrap.className = 'faq-chips';
    chips.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'faq-chip';
      btn.textContent = f.question;
      btn.addEventListener('click', () => handleFaq(f.question, f));
      wrap.appendChild(btn);
    });
    box.appendChild(wrap);
  }
  faqMessages.appendChild(box);
  faqMessages.scrollTop = faqMessages.scrollHeight;
}

function handleFaq(raw, direct) {
  faqHint.hidden = true;
  const q = String(raw || '').trim();
  if (!q) {
    faqHint.textContent = 'Silakan ketik pertanyaan Anda terlebih dahulu.';
    faqHint.hidden = false;
    return;
  }
  appendMsg(q, 'user');
  faqInput.value = '';
  if (direct) {
    appendMsg(direct.answer, 'bot');
    return;
  }
  const lower = q.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const f of FAQS) {
    let score = 0;
    for (const kw of f.keywords) {
      if (lower.includes(kw)) score += kw.includes(' ') ? 4 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = f;
    }
  }
  if (best && bestScore >= 2) {
    appendMsg(best.answer, 'bot');
  } else {
    appendMsg('Maaf, saya belum menemukan jawaban yang cocok di daftar FAQ. Silakan hubungi kantor dealer di (0911) 3682299.', 'bot');
  }
}

function setFaq(open) {
  faqPanel.hidden = !open;
  faqToggle.setAttribute('aria-expanded', String(open));
  if (open && !faqInit) {
    faqInit = true;
    appendMsg('Halo, ada informasi seputar unit Daihatsu, kredit, servis, atau lokasi Passo Ambon yang ingin Anda cari?', 'bot', FAQS);
  }
  if (open) faqInput.focus();
}

faqToggle?.addEventListener('click', () => setFaq(faqPanel.hidden));
faqClose?.addEventListener('click', () => setFaq(false));
faqForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  handleFaq(faqInput.value, null);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (modal && !modal.hidden) closeVehicleModal();
    else if (faqPanel && !faqPanel.hidden) setFaq(false);
    else if (drawer && drawer.classList.contains('is-open')) setDrawer(false);
  }
});
