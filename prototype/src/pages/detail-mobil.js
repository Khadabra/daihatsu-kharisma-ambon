import gsap from 'gsap';
import { initLayout } from '../components/layout.js';
import { initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { VEHICLES, formatRupiah, getColorsForVehicle } from '../data/dealer-data.js';
import { saveLastInterest, copyTextToClipboard } from '../utils/human-logic.js';

initLayout('detail');

const reduced = isReducedMotion();
const params = new URLSearchParams(window.location.search);
const id = params.get('id') || 'all-new-xenia';
const v = VEHICLES.find((x) => x.id === id) || VEHICLES[2];

document.title = `${v.name} | Daihatsu Kharisma Sentosa Ambon`;

const colors = getColorsForVehicle(v);
let pickedVariant = v.variants[0]?.name || '';
let pickedPrice = v.variants[0]?.price || v.priceLabel;
let pickedColor = colors[0]?.name || 'Icy White';
let miniDpPct = 25;

function buildUnitSummary() {
  const base = pickedVariant ? `${v.name} - ${pickedVariant}` : v.name;
  return `${base} (Warna: ${pickedColor})`;
}

saveLastInterest({
  id: v.id,
  name: v.name,
  variant: pickedVariant,
  summary: buildUnitSummary(),
  source: 'detail'
});

// 1. Full-Bleed Atmospheric Vehicle Stage Hero
const heroEl = document.getElementById('vdp-hero');
if (heroEl) {
  heroEl.innerHTML = `
    <div class="vdp-hero-backdrop" style="background-image:url('${v.stageBackdrop}')" aria-hidden="true"></div>
    <div class="vdp-hero-scrim" aria-hidden="true"></div>
    <div class="vdp-watermark" aria-hidden="true">${v.name.toUpperCase()}</div>

    <div class="container vdp-hero-inner">
      <nav class="breadcrumbs vdp-crumbs" aria-label="Breadcrumb">
        <a href="/index.html">Beranda</a><span>/</span>
        <a href="/katalog.html">Model Mobil</a><span>/</span>
        <span>${v.name}</span>
      </nav>

      <div class="vdp-stage-grid">
        <div class="vdp-copy-col">
          <span class="vdp-cat-eyebrow">${v.category}</span>
          <h1 class="vdp-title" id="detail-title">${v.name}</h1>
          <div class="vdp-price-block">
            <span class="vdp-price-cap" id="picked-label">${pickedVariant}</span>
            <strong class="vdp-price-big" id="picked-price">${pickedPrice}</strong>
          </div>
          <div class="vdp-cta-row">
            <a id="detail-contact-cta" href="/kontak.html?unit=${encodeURIComponent(buildUnitSummary())}&topik=Tanya+Harga+%2F+Promo" class="btn btn-primary btn-lg">
              <span>Tanya Harga OTR Ambon</span>
              <span class="btn-arrow-box" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </span>
            </a>
            ${v.priceRef > 0 ? `<a id="detail-sim-cta" href="/simulasi.html?model=${v.id}&dp=25" class="btn btn-glass btn-lg">Simulasi Kredit</a>` : ''}
            <a href="/katalog.html?compare=${v.id}#bandingkan" class="btn btn-outline-light btn-lg">Bandingkan</a>
            <button type="button" id="detail-share-btn" class="btn btn-outline-light btn-lg">Salin Link</button>
          </div>
        </div>

        <div class="vdp-car-col">
          <span class="vdp-car-shadow" aria-hidden="true"></span>
          <img src="${v.stageImage}" alt="Daihatsu ${v.name}" class="vdp-car-img" width="640" height="380" fetchpriority="high">
        </div>
      </div>

      <div class="vdp-stat-bar">
        <div class="vdp-stat">
          <strong>${v.seatsShort}</strong>
          <span>Kursi</span>
        </div>
        <div class="vdp-stat">
          <strong>${v.engineShort}</strong>
          <span>Mesin</span>
        </div>
        <div class="vdp-stat">
          <strong>${v.transShort}</strong>
          <span>Transmisi</span>
        </div>
        <div class="vdp-stat">
          <strong>${v.lengthMm.toLocaleString('id-ID')} <small>mm</small></strong>
          <span>Panjang</span>
        </div>
      </div>
    </div>
  `;

  if (!reduced) {
    gsap.fromTo(
      heroEl.querySelector('.vdp-car-img'),
      { opacity: 0, x: 34, scale: 0.96 },
      { opacity: 1, x: 0, scale: 1, duration: 0.78, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
    gsap.fromTo(
      heroEl.querySelectorAll('.vdp-stat'),
      { opacity: 0.01, y: 14 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, delay: 0.14, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }
}

function syncDetailLinks() {
  saveLastInterest({
    id: v.id,
    name: v.name,
    variant: pickedVariant,
    summary: buildUnitSummary(),
    source: 'detail'
  });
  const ctaEl = document.getElementById('detail-contact-cta');
  if (ctaEl) {
    ctaEl.href = `/kontak.html?unit=${encodeURIComponent(buildUnitSummary())}&topik=Tanya+Harga+%2F+Promo`;
  }
}

document.getElementById('detail-share-btn')?.addEventListener('click', async (ev) => {
  const btn = ev.currentTarget;
  const ok = await copyTextToClipboard(window.location.href);
  btn.textContent = ok ? 'Link Tersalin' : 'Gagal Menyalin';
  setTimeout(() => { btn.textContent = 'Salin Link'; }, 2200);
});

// 2. Interactive Trim / Variant Selector Cards
const varRoot = document.getElementById('detail-variants');
const varCount = document.getElementById('variant-count-label');
if (varCount) varCount.textContent = `${v.variants.length} Varian Tersedia`;

function renderVariants() {
  if (!varRoot) return;
  varRoot.innerHTML = v.variants.map((vr, i) => {
    const isPicked = vr.name === pickedVariant;
    return `
      <button type="button" class="trim-card ${isPicked ? 'is-picked' : ''}" data-idx="${i}" role="radio" aria-checked="${isPicked}">
        <div class="trim-card-top">
          <span class="trim-idx">0${i + 1}</span>
          <span class="trim-check" aria-hidden="true">${isPicked ? 'Aktif' : 'Pilih'}</span>
        </div>
        <h3 class="trim-name">${vr.name}</h3>
        <div class="trim-meta">
          <span>${vr.trans}</span>
          <strong>${vr.price}</strong>
        </div>
      </button>
    `;
  }).join('');

  varRoot.querySelectorAll('.trim-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const vr = v.variants[Number(btn.dataset.idx)];
      if (!vr || vr.name === pickedVariant) return;
      pickedVariant = vr.name;
      pickedPrice = vr.price;

      const priceEl = document.getElementById('picked-price');
      const labelEl = document.getElementById('picked-label');
      if (priceEl) {
        priceEl.textContent = pickedPrice;
        if (!reduced) {
          gsap.fromTo(priceEl, { opacity: 0.3, y: 6 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' });
        }
      }
      if (labelEl) labelEl.textContent = pickedVariant;
      syncDetailLinks();
      renderVariants();
    });
  });
}
renderVariants();

// 2B. Color Swatch Preference + Inline Mini Credit Estimate
const colorBox = document.getElementById('vdp-color-box');
function renderColorPicker() {
  if (!colorBox) return;
  colorBox.innerHTML = `
    <div class="vdp-subblock-head">
      <span class="mini-label">Pilihan Warna Referensi</span>
      <strong class="vdp-color-active">${pickedColor}</strong>
    </div>
    <div class="vdp-swatch-row" role="radiogroup" aria-label="Pilih preferensi warna unit">
      ${colors.map((c) => {
        const active = c.name === pickedColor;
        return `
          <button
            type="button"
            class="vdp-swatch-btn ${active ? 'is-active' : ''}"
            data-cname="${c.name}"
            role="radio"
            aria-checked="${active}"
            aria-label="${c.name}"
            title="${c.name}"
          >
            <span class="vdp-swatch-dot" style="background:${c.hex};border-color:${c.border};"></span>
            <span class="vdp-swatch-name">${c.name}</span>
          </button>
        `;
      }).join('')}
    </div>
    <p class="vdp-color-note">Foto unit sebagai ilustrasi. Pilihan warna diteruskan ke tim sales untuk cek ketersediaan stok di Passo.</p>
  `;

  colorBox.querySelectorAll('.vdp-swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.cname === pickedColor) return;
      pickedColor = btn.dataset.cname;
      syncDetailLinks();
      renderColorPicker();
    });
  });
}
renderColorPicker();

const miniCalcEl = document.getElementById('vdp-mini-calc');
function renderMiniCalc() {
  if (!miniCalcEl || v.priceRef <= 0) return;
  miniCalcEl.hidden = false;
  const dp = v.priceRef * (miniDpPct / 100);
  const principal = Math.max(0, v.priceRef - dp);
  const totalInterest = principal * 0.065 * 5;
  const monthly = Math.round((principal + totalInterest) / 60);

  miniCalcEl.innerHTML = `
    <div class="vdp-subblock-head">
      <span class="mini-label">Estimasi Cicilan Cepat (Tenor 60 Bln)</span>
      <div class="vdp-dp-pills" role="group" aria-label="Pilih persentase DP">
        ${[20, 25, 30].map((d) => `
          <button type="button" class="sim-pill-btn ${d === miniDpPct ? 'is-active' : ''}" data-dp="${d}">DP ${d}%</button>
        `).join('')}
      </div>
    </div>
    <div class="vdp-mini-calc-readout">
      <div>
        <span>Estimasi Angsuran</span>
        <strong>${formatRupiah(monthly)} <small>/ bln*</small></strong>
      </div>
      <div>
        <span>Uang Muka (${miniDpPct}%)</span>
        <strong>${formatRupiah(dp)}</strong>
      </div>
      <a href="/simulasi.html?model=${v.id}&dp=${miniDpPct}" class="btn btn-outline btn-sm">Ubah Tenor</a>
    </div>
  `;

  miniCalcEl.querySelectorAll('[data-dp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      miniDpPct = Number(btn.dataset.dp);
      const simCta = document.getElementById('detail-sim-cta');
      if (simCta) simCta.href = `/simulasi.html?model=${v.id}&dp=${miniDpPct}`;
      renderMiniCalc();
    });
  });
}
renderMiniCalc();

// 3. Dark Architectural SVG Dimension Blueprint + Spec Matrix
const bpEl = document.getElementById('vdp-blueprint');
if (bpEl) {
  bpEl.innerHTML = `
    <div class="bp-diagram-card">
      <div class="bp-svg-wrap" role="img" aria-label="Diagram dimensi panjang ${v.lengthMm} mm, lebar ${v.widthMm} mm, tinggi ${v.heightMm} mm">
        <svg viewBox="0 0 450 190" fill="none" xmlns="http://www.w3.org/2000/svg" class="bp-svg">
          <!-- Side Profile Silhouette -->
          <path d="M40 118 L50 88 Q60 62 102 56 L212 52 Q260 52 284 78 L336 86 Q358 90 360 112 L360 124 L40 124 Z" stroke="rgba(255,255,255,0.78)" stroke-width="2" fill="rgba(255,255,255,0.04)"/>
          <path d="M110 62 L210 59 Q246 59 266 82 L104 84 Z" stroke="rgba(255,255,255,0.34)" stroke-width="1.5"/>
          <circle cx="104" cy="126" r="24" fill="#111317" stroke="rgba(255,255,255,0.85)" stroke-width="2"/>
          <circle cx="104" cy="126" r="10" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
          <circle cx="300" cy="126" r="24" fill="#111317" stroke="rgba(255,255,255,0.85)" stroke-width="2"/>
          <circle cx="300" cy="126" r="10" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>

          <!-- Length Dimension Line -->
          <line x1="40" y1="168" x2="360" y2="168" stroke="#D4002A" stroke-width="1.8"/>
          <line x1="40" y1="158" x2="40" y2="176" stroke="#D4002A" stroke-width="1.8"/>
          <line x1="360" y1="158" x2="360" y2="176" stroke="#D4002A" stroke-width="1.8"/>
          <text x="200" y="162" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="600" font-family="Manrope, sans-serif">P ${v.lengthMm.toLocaleString('id-ID')} mm</text>

          <!-- Height Dimension Line -->
          <line x1="392" y1="52" x2="392" y2="150" stroke="rgba(255,255,255,0.55)" stroke-width="1.5"/>
          <line x1="384" y1="52" x2="400" y2="52" stroke="rgba(255,255,255,0.55)" stroke-width="1.5"/>
          <line x1="384" y1="150" x2="400" y2="150" stroke="rgba(255,255,255,0.55)" stroke-width="1.5"/>
          <text x="392" y="38" text-anchor="middle" fill="#D4D8DF" font-size="12" font-weight="600" font-family="Manrope, sans-serif">T ${v.heightMm.toLocaleString('id-ID')} mm</text>
        </svg>
      </div>
      <div class="bp-dim-pills">
        <div><span>Panjang</span><strong>${v.lengthMm.toLocaleString('id-ID')} mm</strong></div>
        <div><span>Lebar</span><strong>${v.widthMm.toLocaleString('id-ID')} mm</strong></div>
        <div><span>Tinggi</span><strong>${v.heightMm.toLocaleString('id-ID')} mm</strong></div>
      </div>
    </div>

    <div class="vdp-spec-matrix">
      <div class="vdp-spec-cell"><span>Mesin</span><strong>${v.engine}</strong></div>
      <div class="vdp-spec-cell"><span>Bahan Bakar</span><strong>${v.fuel}</strong></div>
      <div class="vdp-spec-cell"><span>Transmisi</span><strong>${v.transmission}</strong></div>
      <div class="vdp-spec-cell"><span>Kapasitas</span><strong>${v.seats}</strong></div>
      <div class="vdp-spec-cell"><span>Segmen</span><strong>${v.category}</strong></div>
      <div class="vdp-spec-cell"><span>Dimensi (P x L x T)</span><strong>${v.dimensions}</strong></div>
    </div>
  `;
}

// 4. Related Models (VW Horizon-Break)
const related = document.getElementById('related-grid');
if (related) {
  related.innerHTML = VEHICLES.filter((x) => x.id !== v.id).slice(0, 4).map((r) => `
    <article class="katalog-card katalog-card-compact">
      <a href="/detail-mobil.html?id=${r.id}" class="katalog-stage-link">
        <div class="vw-card-stage katalog-stage">
          <div class="vw-card-backdrop vw-bg-${r.category.toLowerCase()}" style="background-image:url('${r.stageBackdrop}')" aria-hidden="true"></div>
          <span class="vw-card-shadow" aria-hidden="true"></span>
          <img src="${r.stageImage}" alt="Daihatsu ${r.name}" class="vw-card-car" width="640" height="380" loading="lazy">
        </div>
      </a>
      <div class="katalog-card-body">
        <h3 class="katalog-name"><a href="/detail-mobil.html?id=${r.id}">${r.name}</a></h3>
        <div class="katalog-specs-row">
          <span>${r.seatsShort} Kursi</span>
          <span>${r.transShort}</span>
        </div>
        <p class="katalog-price">${r.priceRef > 0 ? `<strong>${r.priceLabel}*</strong>` : `<strong>${r.priceLabel}</strong>`}</p>
      </div>
    </article>
  `).join('');
}

requestAnimationFrame(() => initScrollChoreography());
