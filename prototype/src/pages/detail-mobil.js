import gsap from 'gsap';
import { initLayout } from '../components/layout.js';
import { initScrollChoreography, isReducedMotion } from '../components/motion.js';
import { VEHICLES, formatRupiah, getColorsForVehicle } from '../data/dealer-data.js';
import { saveLastInterest, copyTextToClipboard } from '../utils/human-logic.js';
import { getLang, applyTranslations } from '../utils/i18n.js';

initLayout('detail');

const reduced = isReducedMotion();
const params = new URLSearchParams(window.location.search);
const id = params.get('id') || 'all-new-xenia';
const v = VEHICLES.find((x) => x.id === id) || VEHICLES[2];

const colors = getColorsForVehicle(v);
const defaultColorName = v.defaultColor || colors[0]?.name || 'Icy White';
let pickedVariant = v.variants[0]?.name || '';
let pickedPrice = v.variants[0]?.price || v.priceLabel;
let pickedPriceEn = v.variants[0]?.priceEn || v.priceLabelEn || v.priceLabel;
let pickedColor = colors.some((c) => c.name === defaultColorName) ? defaultColorName : (colors[0]?.name || 'Icy White');
let miniDpPct = 25;
let activeInspectTab = 'exterior';
let activePinId = '';

// Preload all official factory color PNGs & detail JPGs for BMW-instant smooth switching
function preloadOfficialMedia() {
  colors.forEach((c) => {
    const im = new Image();
    im.src = c.image;
  });
  if (v.details) {
    Object.values(v.details).forEach((d) => {
      if (d?.image) {
        const im = new Image();
        im.src = d.image;
      }
    });
  }
}
preloadOfficialMedia();

function activeColorObj() {
  return colors.find((c) => c.name === pickedColor) || colors[0];
}

function buildUnitSummary() {
  const en = getLang() === 'en';
  const base = pickedVariant ? `${v.name} - ${pickedVariant}` : v.name;
  return `${base} (${en ? 'Color' : 'Warna'}: ${pickedColor})`;
}

saveLastInterest({
  id: v.id,
  name: v.name,
  variant: pickedVariant,
  summary: buildUnitSummary(),
  source: 'detail'
});

function syncMetaTitle() {
  const en = getLang() === 'en';
  document.title = en
    ? `Daihatsu ${v.name} Ambon | Price, Colors, Interior & Specs`
    : `Daihatsu ${v.name} Ambon | Harga, Warna & Spesifikasi`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute(
      'content',
      en
        ? `${v.name} (${v.categoryEn || v.category}, ${v.seatsEn || v.seats}, ${v.engineEn || v.engine}): ${v.taglineEn || v.tagline}`
        : `${v.name} (${v.category}, ${v.seats}, ${v.engine}): ${v.tagline} Mulai ${v.priceLabel} di PT Kharisma Sentosa Daihatsu Ambon.`
    );
  }
}
syncMetaTitle();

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

// 1. Full-Bleed Atmospheric Vehicle Stage Hero
const heroEl = document.getElementById('vdp-hero');
function renderHeroStage(animateIntro = false) {
  if (!heroEl) return;
  const en = getLang() === 'en';
  const curColor = activeColorObj();
  const displayPrice = en ? (pickedPriceEn || pickedPrice) : pickedPrice;
  const stageSrc = curColor?.image || v.stageImage;

  heroEl.innerHTML = `
    <div class="vdp-hero-backdrop" style="background-image:url('${v.stageBackdrop}')" aria-hidden="true"></div>
    <div class="vdp-hero-scrim" aria-hidden="true"></div>
    <div class="vdp-watermark" aria-hidden="true">${v.name.toUpperCase()}</div>

    <div class="container vdp-hero-inner">
      <nav class="breadcrumbs vdp-crumbs" aria-label="Breadcrumb">
        <a href="/index.html">${en ? 'Home' : 'Beranda'}</a><span>/</span>
        <a href="/katalog.html">${en ? 'Models' : 'Model Mobil'}</a><span>/</span>
        <span>${v.name}</span>
      </nav>

      <div class="vdp-stage-grid">
        <div class="vdp-copy-col">
          <span class="vdp-cat-eyebrow">${en ? (v.categoryEn || v.category) : v.category}</span>
          <h1 class="vdp-title" id="detail-title">${v.name}</h1>
          <div class="vdp-price-block">
            <span class="vdp-price-cap" id="picked-label">${pickedVariant}</span>
            <strong class="vdp-price-big" id="picked-price">${displayPrice}</strong>
          </div>
          <div class="vdp-cta-row">
            <a id="detail-contact-cta" href="/kontak.html?unit=${encodeURIComponent(buildUnitSummary())}&topik=Tanya+Harga+%2F+Promo" class="btn btn-primary btn-lg">
              <span>${en ? 'Ask Ambon OTR Price' : 'Tanya Harga OTR Ambon'}</span>
              <span class="btn-arrow-box" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
              </span>
            </a>
            ${v.priceRef > 0 ? `<a id="detail-sim-cta" href="/simulasi.html?model=${v.id}&dp=${miniDpPct}" class="btn btn-glass btn-lg">${en ? 'Credit Simulator' : 'Simulasi Kredit'}</a>` : ''}
            <a href="/katalog.html?compare=${v.id}#bandingkan" class="btn btn-outline-light btn-lg">${en ? 'Compare' : 'Bandingkan'}</a>
            <button type="button" id="detail-share-btn" class="btn btn-outline-light btn-lg">${en ? 'Copy Link' : 'Salin Link'}</button>
          </div>
        </div>

        <div class="vdp-car-col">
          <div class="vdp-car-render-box">
            <span class="vdp-car-shadow" aria-hidden="true"></span>
            <img src="${stageSrc}" alt="" class="vdp-car-img-base" id="vdp-car-img-base" width="1280" height="800" aria-hidden="true">
            <img src="${stageSrc}" alt="Daihatsu ${v.name} - ${pickedColor}" class="vdp-car-img" id="vdp-car-img" width="1280" height="800" fetchpriority="high">
          </div>
          <div class="vdp-stage-color-deck" id="vdp-color-box"></div>
        </div>
      </div>

      <div class="vdp-stat-bar">
        <div class="vdp-stat">
          <strong>${v.seatsShort}</strong>
          <span>${en ? 'Seats' : 'Kursi'}</span>
        </div>
        <div class="vdp-stat">
          <strong>${v.engineShort}</strong>
          <span>${en ? 'Engine' : 'Mesin'}</span>
        </div>
        <div class="vdp-stat">
          <strong>${en ? (v.transShortEn || v.transShort) : v.transShort}</strong>
          <span>${en ? 'Transmission' : 'Transmisi'}</span>
        </div>
        <div class="vdp-stat">
          <strong>${en ? (v.categoryEn || v.category) : v.category}</strong>
          <span>${en ? 'Segment' : 'Segmen'}</span>
        </div>
      </div>
    </div>
  `;

  document.getElementById('detail-share-btn')?.addEventListener('click', async (ev) => {
    const btn = ev.currentTarget;
    const isEn = getLang() === 'en';
    const ok = await copyTextToClipboard(window.location.href);
    btn.textContent = ok ? (isEn ? 'Link Copied' : 'Link Tersalin') : (isEn ? 'Copy Failed' : 'Gagal Menyalin');
    setTimeout(() => { btn.textContent = isEn ? 'Copy Link' : 'Salin Link'; }, 2200);
  });

  renderColorPicker();

  if (animateIntro && !reduced) {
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

// 2B. BMW-Style Preloaded Studio Reveal Color Switcher
function parseRupiahToInt(str) {
  const digits = String(str || '').replace(/\D/g, '');
  const num = Number(digits);
  return num > 1000000 ? num : 0;
}

function applyVisualVehicleColor(colorObj) {
  const carImgEl = document.getElementById('vdp-car-img');
  const baseImgEl = document.getElementById('vdp-car-img-base');
  const pillText = document.getElementById('vdp-stage-color-text');
  const pillDot = document.querySelector('#vdp-stage-color-deck-dot');
  const noteEl = document.getElementById('vdp-color-note');
  const en = getLang() === 'en';

  if (pillDot && colorObj?.hex) pillDot.style.background = colorObj.hex;
  if (!carImgEl || !colorObj) return;

  const targetSrc = colorObj.image || v.stageImage;
  const isDefault = colorObj.name === defaultColorName;

  if (baseImgEl && carImgEl.src) {
    baseImgEl.src = carImgEl.src;
  }

  const swapNow = () => {
    carImgEl.src = targetSrc;
    carImgEl.alt = `Daihatsu ${v.name} - ${colorObj.name}`;

    // Sync Panel 2 image if currently viewing Exterior Studio
    if (activeInspectTab === 'exterior') {
      const bpImg = document.getElementById('bp-hd-img');
      if (bpImg) bpImg.src = targetSrc;
    }

    if (!reduced) {
      gsap.fromTo(
        carImgEl,
        { clipPath: 'inset(0 100% 0 0)', opacity: 0.9 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.44, ease: 'power3.out', clearProps: 'clipPath,opacity' }
      );
    }
  };

  const pre = new Image();
  pre.onload = swapNow;
  pre.onerror = swapNow;
  pre.src = targetSrc;

  if (pillText) {
    pillText.textContent = isDefault
      ? `${en ? 'Standard Color' : 'Warna Standar'}: ${colorObj.name}`
      : `${en ? 'Selected Color' : 'Warna Dipilih'}: ${colorObj.name}`;
  }
  if (noteEl) {
    noteEl.textContent = en
      ? `Official Daihatsu studio render: ${colorObj.name}. Final color stock confirmed via Passo sales.`
      : `Tampilan resmi warna ${colorObj.name}. Ketersediaan stok warna final dikonfirmasi tim sales Passo.`;
  }
}

function renderColorPicker() {
  const colorBox = document.getElementById('vdp-color-box');
  if (!colorBox) return;
  const activeObj = activeColorObj();
  const isDefault = pickedColor === defaultColorName;
  const en = getLang() === 'en';
  colorBox.innerHTML = `
    <div class="vdp-stage-color-meta">
      <span class="vdp-stage-dot" id="vdp-stage-color-deck-dot" style="background:${activeObj?.hex || '#f4f4f2'}"></span>
      <span id="vdp-stage-color-text">${isDefault ? (en ? 'Standard Color' : 'Warna Standar') : (en ? 'Selected Color' : 'Warna Dipilih')}: ${pickedColor}</span>
    </div>
    <div class="vdp-stage-swatch-row" role="radiogroup" aria-label="${en ? 'Select vehicle body color' : 'Pilih warna unit langsung'}">
      ${colors.map((c) => {
        const active = c.name === pickedColor;
        return `
          <button
            type="button"
            class="vdp-stage-swatch-btn ${active ? 'is-active' : ''}"
            data-cname="${c.name}"
            role="radio"
            aria-checked="${active}"
            aria-label="${c.name}"
            title="${c.name}"
          >
            <span class="vdp-stage-swatch-dot" style="background:${c.hex};border-color:${c.border};"></span>
          </button>
        `;
      }).join('')}
    </div>
    <p class="vdp-stage-color-note" id="vdp-color-note">${
      en
        ? `Official Daihatsu studio render: ${pickedColor}. Final color stock confirmed via Passo sales.`
        : `Tampilan resmi warna ${pickedColor}. Ketersediaan stok warna final dikonfirmasi tim sales Passo.`
    }</p>
  `;

  colorBox.querySelectorAll('.vdp-stage-swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.cname === pickedColor) return;
      pickedColor = btn.dataset.cname;
      const chosenObj = activeColorObj();
      syncDetailLinks();
      renderColorPicker();
      applyVisualVehicleColor(chosenObj);
    });
  });
}

renderHeroStage(true);

// 2. Interactive Trim / Variant Selector Cards
const varRoot = document.getElementById('detail-variants');
const varCount = document.getElementById('variant-count-label');

function renderVariants() {
  const en = getLang() === 'en';
  if (varCount) {
    varCount.textContent = en ? `${v.variants.length} Available Variants` : `${v.variants.length} Varian Tersedia`;
  }
  if (!varRoot) return;
  varRoot.innerHTML = v.variants.map((vr, i) => {
    const isPicked = vr.name === pickedVariant;
    const transTxt = en ? (vr.transEn || vr.trans) : vr.trans;
    const priceTxt = en ? (vr.priceEn || vr.price) : vr.price;
    return `
      <button type="button" class="trim-card ${isPicked ? 'is-picked' : ''}" data-idx="${i}" role="radio" aria-checked="${isPicked}">
        <div class="trim-card-top">
          <span class="trim-idx">0${i + 1}</span>
          <span class="trim-check" aria-hidden="true">${isPicked ? (en ? 'Active' : 'Aktif') : (en ? 'Select' : 'Pilih')}</span>
        </div>
        <h3 class="trim-name">${vr.name}</h3>
        <div class="trim-meta">
          <span>${transTxt}</span>
          <strong>${priceTxt}</strong>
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
      pickedPriceEn = vr.priceEn || vr.price;

      const priceEl = document.getElementById('picked-price');
      const labelEl = document.getElementById('picked-label');
      if (priceEl) {
        priceEl.textContent = getLang() === 'en' ? pickedPriceEn : pickedPrice;
        if (!reduced) {
          gsap.fromTo(priceEl, { opacity: 0.3, y: 6 }, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'transform,opacity' });
        }
      }
      if (labelEl) labelEl.textContent = pickedVariant;
      syncDetailLinks();
      renderVariants();
      renderMiniCalc();
    });
  });
}
renderVariants();

const miniCalcEl = document.getElementById('vdp-mini-calc');
function renderMiniCalc() {
  if (!miniCalcEl || v.priceRef <= 0) return;
  const en = getLang() === 'en';
  miniCalcEl.hidden = false;
  const activePrice = parseRupiahToInt(pickedPrice) || v.priceRef;
  const dp = activePrice * (miniDpPct / 100);
  const principal = Math.max(0, activePrice - dp);
  const totalInterest = principal * 0.065 * 5;
  const monthly = Math.round((principal + totalInterest) / 60);

  miniCalcEl.innerHTML = `
    <div class="vdp-subblock-head">
      <span class="mini-label">${en ? `Installment Estimate (${pickedVariant || v.name}, 60 Mos)` : `Estimasi Cicilan (${pickedVariant || v.name}, Tenor 60 Bln)`}</span>
      <div class="vdp-dp-pills" role="group" aria-label="${en ? 'Choose down payment percentage' : 'Pilih persentase DP'}">
        ${[20, 25, 30].map((d) => `
          <button type="button" class="sim-pill-btn ${d === miniDpPct ? 'is-active' : ''}" data-dp="${d}">DP ${d}%</button>
        `).join('')}
      </div>
    </div>
    <div class="vdp-mini-calc-readout">
      <div>
        <span>${en ? 'Estimated Monthly' : 'Estimasi Angsuran'}</span>
        <strong>${formatRupiah(monthly)} <small>/ ${en ? 'mo*' : 'bln*'}</small></strong>
      </div>
      <div>
        <span>${en ? `Down Payment (${miniDpPct}%)` : `Uang Muka (${miniDpPct}%)`}</span>
        <strong>${formatRupiah(dp)}</strong>
      </div>
    </div>
    <p class="vdp-mini-calc-note">${
      en
        ? '*Indicative calculation with 6.5% flat rate. Confirm final leasing quote in Ambon.'
        : '*Simulasi indikatif bunga flat 6,5%/thn. Hitungan final mengikuti lembaga pembiayaan di Ambon.'
    }</p>
  `;

  miniCalcEl.querySelectorAll('.sim-pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      miniDpPct = Number(btn.dataset.dp) || 25;
      const simCta = document.getElementById('detail-sim-cta');
      if (simCta) simCta.href = `/simulasi.html?model=${v.id}&dp=${miniDpPct}`;
      renderMiniCalc();
    });
  });
}
renderMiniCalc();

// 3. BMW-Inspired Multi-View Studio: 3D Exterior + Real Exterior Detail + Real Interior Cockpit + Real Cabin Space
const bpEl = document.getElementById('vdp-blueprint');
function renderStudioDetailsPanel() {
  if (!bpEl) return;
  const en = getLang() === 'en';
  const curColor = activeColorObj();
  const extImg = v.details?.ext?.image || curColor?.image || v.stageImage;
  const intImg = v.details?.int?.image || curColor?.image || v.stageImage;
  const cabImg = v.details?.cab?.image || intImg;

  const hotspots = [
    {
      id: 'front',
      num: '01',
      label: en ? 'Fascia & LED' : 'Fascia & LED',
      title: en ? `Front Styling · ${v.name}` : `Desain Depan · ${v.name}`,
      desc: v.details?.ext ? (en ? v.details.ext.titleEn : v.details.ext.titleId) : (en ? v.categoryEn : v.category),
      x: '24%',
      y: '54%',
      targetTab: 'detail'
    },
    {
      id: 'wheel',
      num: '02',
      label: en ? 'Dimensions & Stance' : 'Dimensi & Kaki-Kaki',
      title: en ? `Dimensions ${v.lengthMm.toLocaleString('id-ID')} x ${v.widthMm.toLocaleString('id-ID')} mm` : `Proporsi ${v.lengthMm.toLocaleString('id-ID')} x ${v.widthMm.toLocaleString('id-ID')} mm`,
      desc: en ? `Overall height ${v.heightMm.toLocaleString('id-ID')} mm engineered for Ambon roads.` : `Tinggi bodi ${v.heightMm.toLocaleString('id-ID')} mm untuk kestabilan di jalanan Ambon.`,
      x: '49%',
      y: '68%',
      targetTab: 'exterior'
    },
    {
      id: 'cabin',
      num: '03',
      label: en ? 'Interior & Cabin' : 'Interior & Kabin',
      title: `${en ? (v.seatsEn || v.seats) : v.seats} | ${v.engineShort}`,
      desc: v.details?.int ? (en ? v.details.int.titleEn : v.details.int.titleId) : v.engine,
      x: '61%',
      y: '34%',
      targetTab: 'interior'
    }
  ];

  const views = {
    exterior: {
      src: curColor?.image || v.stageImage,
      title: `${v.name} - ${pickedColor}`,
      sub: en ? 'Official exterior studio render (drag for 3D tilt)' : 'Tampilan studio resmi eksterior (geser untuk efek 3D)',
      isPhoto: false
    },
    detail: {
      src: extImg,
      title: en ? (v.details?.ext?.titleEn || 'Exterior Detail') : (v.details?.ext?.titleId || 'Detail Eksterior'),
      sub: en ? 'Official Daihatsu exterior close-up' : 'Foto resmi detail eksterior Daihatsu',
      isPhoto: true
    },
    interior: {
      src: intImg,
      title: en ? (v.details?.int?.titleEn || 'Interior & Cockpit') : (v.details?.int?.titleId || 'Interior & Kokpit'),
      sub: en ? 'Official Daihatsu cockpit & dashboard' : 'Foto resmi interior & kokpit Daihatsu',
      isPhoto: true
    },
    cabin: {
      src: cabImg,
      title: en ? (v.details?.cab?.titleEn || 'Cabin & Space') : (v.details?.cab?.titleId || 'Kabin & Kapasitas'),
      sub: en ? 'Official cabin & feature highlight' : 'Foto resmi ruang kabin & fitur utama',
      isPhoto: true
    }
  };

  const activeView = views[activeInspectTab] || views.exterior;

  bpEl.innerHTML = `
    <div class="bp-hd-card" id="bp-hd-card">
      <div class="bp-hd-head">
        <span class="bp-hd-badge">${en ? 'EXTERIOR & INTERIOR STUDIO' : 'STUDIO EKSTERIOR & INTERIOR'}</span>
        <div class="bp-hd-modes" role="tablist" aria-label="${en ? 'Vehicle inspection view modes' : 'Mode tampilan eksterior dan interior'}">
          <button type="button" class="bp-mode-btn ${activeInspectTab === 'exterior' ? 'is-active' : ''}" data-vtab="exterior" role="tab" aria-selected="${activeInspectTab === 'exterior'}">${en ? '3D Exterior' : 'Eksterior 3D'}</button>
          <button type="button" class="bp-mode-btn ${activeInspectTab === 'detail' ? 'is-active' : ''}" data-vtab="detail" role="tab" aria-selected="${activeInspectTab === 'detail'}">${en ? 'Exterior Detail' : 'Detail Eksterior'}</button>
          <button type="button" class="bp-mode-btn ${activeInspectTab === 'interior' ? 'is-active' : ''}" data-vtab="interior" role="tab" aria-selected="${activeInspectTab === 'interior'}">${en ? 'Interior & Cockpit' : 'Interior & Kokpit'}</button>
          <button type="button" class="bp-mode-btn ${activeInspectTab === 'cabin' ? 'is-active' : ''}" data-vtab="cabin" role="tab" aria-selected="${activeInspectTab === 'cabin'}">${en ? 'Cabin & Features' : 'Kabin & Fitur'}</button>
        </div>
      </div>

      <div class="bp-hd-viewport mode-full ${activeView.isPhoto ? 'is-photo-mode' : ''}" id="bp-hd-viewport">
        <div class="bp-hd-grid-floor" aria-hidden="true"></div>
        <div class="bp-hd-height-guide" aria-hidden="true">
          <span>${en ? 'H' : 'T'} ${v.heightMm.toLocaleString('id-ID')} mm</span>
        </div>
        <div class="bp-hd-car-wrap" id="bp-hd-car-wrap">
          <span class="bp-hd-floor-shadow" aria-hidden="true"></span>
          <img src="${activeView.src}" alt="Daihatsu ${v.name} - ${activeView.title}" class="bp-hd-img ${activeView.isPhoto ? 'is-photo-view' : ''}" id="bp-hd-img" width="1200" height="750">
          ${hotspots.map((h) => `
            <button
              type="button"
              class="bp-hotspot ${activePinId === h.id ? 'is-active' : ''}"
              data-hsid="${h.id}"
              style="left:${h.x};top:${h.y};"
              aria-label="${h.label}"
            >
              <span>${h.num}</span>
            </button>
          `).join('')}
        </div>
        <div class="bp-hd-length-guide" aria-hidden="true">
          <span>${en ? 'Length' : 'Panjang'} ${v.lengthMm.toLocaleString('id-ID')} mm</span>
        </div>
        <div class="bp-hd-hint" id="bp-hd-hint">${en ? 'Drag for 3D tilt or click pins 01-03 to open detail & cabin views' : 'Geser/drag gambar untuk efek 3D atau klik titik 01-03'}</div>
      </div>

      <div class="bp-hd-caption-bar">
        <strong id="bp-cap-title">${activeView.title}</strong>
        <span id="bp-cap-sub">${activeView.sub}</span>
      </div>

      <div class="bp-hs-readout" id="bp-hs-readout" hidden>
        <div>
          <strong id="bp-hs-title"></strong>
          <p id="bp-hs-desc"></p>
        </div>
        <button type="button" class="bp-hs-reset" id="bp-hs-reset">${en ? 'Reset View' : 'Reset Tampilan'}</button>
      </div>
    </div>

    <div class="vdp-spec-matrix">
      <div class="vdp-spec-cell"><span>${en ? 'Overall Length' : 'Panjang Keseluruhan'}</span><strong>${v.lengthMm.toLocaleString('id-ID')} mm</strong></div>
      <div class="vdp-spec-cell"><span>${en ? 'Overall Width' : 'Lebar Keseluruhan'}</span><strong>${v.widthMm.toLocaleString('id-ID')} mm</strong></div>
      <div class="vdp-spec-cell"><span>${en ? 'Overall Height' : 'Tinggi Keseluruhan'}</span><strong>${v.heightMm.toLocaleString('id-ID')} mm</strong></div>
      <div class="vdp-spec-cell"><span>${en ? 'Fuel Type' : 'Bahan Bakar'}</span><strong>${en ? (v.fuelEn || v.fuel) : v.fuel}</strong></div>
      <div class="vdp-spec-cell vdp-spec-cell-wide"><span>${en ? 'Engine Specification' : 'Spesifikasi Mesin'}</span><strong>${en ? (v.engineEn || v.engine) : v.engine}</strong></div>
      <div class="vdp-spec-cell vdp-spec-cell-wide"><span>${en ? 'Model Summary' : 'Ringkasan Unit'}</span><strong>${en ? (v.taglineEn || v.tagline) : v.tagline}</strong></div>
    </div>
  `;

  const vp = document.getElementById('bp-hd-viewport');
  const wrap = document.getElementById('bp-hd-car-wrap');
  const imgEl = document.getElementById('bp-hd-img');
  const capTitle = document.getElementById('bp-cap-title');
  const capSub = document.getElementById('bp-cap-sub');
  const readout = document.getElementById('bp-hs-readout');
  const rTitle = document.getElementById('bp-hs-title');
  const rDesc = document.getElementById('bp-hs-desc');
  const resetBtn = document.getElementById('bp-hs-reset');

  const switchView = (tabKey, keepReadout = false) => {
    activeInspectTab = tabKey;
    const vw = views[tabKey] || views.exterior;
    bpEl.querySelectorAll('.bp-mode-btn[data-vtab]').forEach((b) => {
      const act = b.dataset.vtab === tabKey;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', String(act));
    });
    if (vp) vp.classList.toggle('is-photo-mode', vw.isPhoto);
    if (wrap) wrap.style.transform = '';
    if (imgEl) {
      imgEl.classList.toggle('is-photo-view', vw.isPhoto);
      imgEl.src = vw.src;
      imgEl.alt = `Daihatsu ${v.name} - ${vw.title}`;
      if (!reduced) {
        gsap.fromTo(imgEl, { opacity: 0.25, scale: 1.02 }, { opacity: 1, scale: 1, duration: 0.36, ease: 'power2.out', clearProps: 'transform,opacity' });
      }
    }
    if (capTitle) capTitle.textContent = vw.title;
    if (capSub) capSub.textContent = vw.sub;
    if (!keepReadout && readout) readout.hidden = true;
  };

  bpEl.querySelectorAll('.bp-mode-btn[data-vtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePinId = '';
      bpEl.querySelectorAll('.bp-hotspot').forEach((p) => p.classList.remove('is-active'));
      switchView(btn.dataset.vtab, false);
    });
  });

  bpEl.querySelectorAll('.bp-hotspot').forEach((pin) => {
    pin.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const item = hotspots.find((h) => h.id === pin.dataset.hsid);
      if (!item) return;
      activePinId = item.id;
      if (rTitle) rTitle.textContent = item.title;
      if (rDesc) rDesc.textContent = item.desc;
      if (readout) readout.hidden = false;
      switchView(item.targetTab, true);
    });
  });

  resetBtn?.addEventListener('click', () => {
    activePinId = '';
    bpEl.querySelectorAll('.bp-hotspot').forEach((p) => p.classList.remove('is-active'));
    switchView('exterior', false);
  });

  if (vp && wrap && !reduced) {
    let dragging = false;
    let startX = 0;
    let startY = 0;

    vp.addEventListener('pointerdown', (e) => {
      if (activeInspectTab !== 'exterior' || e.target.closest('.bp-hotspot')) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      vp.classList.add('is-dragging');
      vp.setPointerCapture?.(e.pointerId);
    });

    vp.addEventListener('pointermove', (e) => {
      if (activeInspectTab !== 'exterior') return;
      if (dragging) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const rotY = Math.max(-16, Math.min(16, dx * 0.14));
        const rotX = Math.max(-9, Math.min(9, -dy * 0.09));
        wrap.style.transform = `perspective(920px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(1.06)`;
        return;
      }
      if (e.pointerType === 'touch') return;
      const rect = vp.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      const ry = Math.max(-7, Math.min(7, nx * 6.5));
      const rx = Math.max(-5, Math.min(5, -ny * 4.5));
      wrap.style.transform = `perspective(1050px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.03)`;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      vp.classList.remove('is-dragging');
      wrap.style.transform = '';
    };

    vp.addEventListener('pointerup', endDrag);
    vp.addEventListener('pointercancel', endDrag);
    vp.addEventListener('pointerleave', () => {
      dragging = false;
      vp.classList.remove('is-dragging');
      if (activeInspectTab === 'exterior' && !activePinId) wrap.style.transform = '';
    });
  }
}
renderStudioDetailsPanel();

// 4. Related Models (VW Horizon-Break)
const related = document.getElementById('related-grid');
function renderRelated() {
  if (!related) return;
  const en = getLang() === 'en';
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
          <span>${r.seatsShort} ${en ? 'Seats' : 'Kursi'}</span>
          <span>${en ? (r.transShortEn || r.transShort) : r.transShort}</span>
        </div>
        <p class="katalog-price">${r.priceRef > 0 ? `<strong>${r.priceLabel}*</strong>` : `<strong>${en ? (r.priceLabelEn || r.priceLabel) : r.priceLabel}</strong>`}</p>
      </div>
    </article>
  `).join('');
}
renderRelated();

requestAnimationFrame(() => initScrollChoreography());

window.addEventListener('ks:lang-change', () => {
  syncMetaTitle();
  syncDetailLinks();
  renderHeroStage(false);
  renderVariants();
  renderMiniCalc();
  renderStudioDetailsPanel();
  renderRelated();
  applyTranslations(document);
});
