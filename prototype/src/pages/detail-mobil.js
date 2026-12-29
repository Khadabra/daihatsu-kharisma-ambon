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

document.title = `Daihatsu ${v.name} Ambon | Harga, Warna & Spesifikasi`;
const metaDesc = document.querySelector('meta[name="description"]');
if (metaDesc) {
  metaDesc.setAttribute('content', `${v.name} (${v.category}, ${v.seats}, ${v.engine}): ${v.tagline} Mulai ${v.priceLabel} di PT Kharisma Sentosa Daihatsu Ambon.`);
}

const colors = getColorsForVehicle(v);
const defaultColorName = v.defaultColor || colors[0]?.name || 'Icy White';
let pickedVariant = v.variants[0]?.name || '';
let pickedPrice = v.variants[0]?.price || v.priceLabel;
let pickedColor = colors.some((c) => c.name === defaultColorName) ? defaultColorName : (colors[0]?.name || 'Icy White');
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
          <div class="vdp-car-render-box">
            <span class="vdp-car-shadow" aria-hidden="true"></span>
            <img src="${v.stageImage}" alt="Daihatsu ${v.name}" class="vdp-car-img" id="vdp-car-img" width="1280" height="800" fetchpriority="high">
            <canvas class="vdp-car-canvas" id="vdp-car-canvas" width="1280" height="800" hidden aria-hidden="true"></canvas>
          </div>
          <div class="vdp-stage-color-deck" id="vdp-color-box"></div>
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
          <strong>${v.category}</strong>
          <span>Segmen</span>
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
      renderMiniCalc();
    });
  });
}
renderVariants();

// 2B. Live Automotive Visual Color Switcher + Inline Mini Credit Estimate
let paintBufferReady = false;
let paintBufferLoading = false;
let cachedCarData = null;
let cachedMaskAlpha = null;
let cachedMedLum = 0.52;

function loadImageEl(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function ensurePaintBuffers() {
  if (paintBufferReady || paintBufferLoading || !v.paintMask) return paintBufferReady;
  paintBufferLoading = true;
  try {
    const [carImg, maskImg] = await Promise.all([
      loadImageEl(v.stageImage),
      loadImageEl(v.paintMask)
    ]);
    const W = 1280;
    const H = 800;
    const offCar = document.createElement('canvas');
    offCar.width = W;
    offCar.height = H;
    const ctxC = offCar.getContext('2d', { willReadFrequently: true });
    ctxC.drawImage(carImg, 0, 0, W, H);
    cachedCarData = ctxC.getImageData(0, 0, W, H).data;

    const offMask = document.createElement('canvas');
    offMask.width = W;
    offMask.height = H;
    const ctxM = offMask.getContext('2d', { willReadFrequently: true });
    ctxM.drawImage(maskImg, 0, 0, W, H);
    const mData = ctxM.getImageData(0, 0, W, H).data;

    cachedMaskAlpha = new Float32Array(W * H);
    const lums = [];
    for (let i = 0; i < W * H; i++) {
      const mVal = mData[i * 4] / 255.0;
      cachedMaskAlpha[i] = mVal;
      if (mVal > 0.65 && (i % 7 === 0)) {
        const idx = i * 4;
        const l = (0.299 * cachedCarData[idx] + 0.587 * cachedCarData[idx + 1] + 0.114 * cachedCarData[idx + 2]) / 255.0;
        lums.push(l);
      }
    }
    if (lums.length) {
      lums.sort((a, b) => a - b);
      cachedMedLum = Math.max(0.22, lums[Math.floor(lums.length * 0.5)]);
    }
    paintBufferReady = true;
  } catch {
    paintBufferReady = false;
  } finally {
    paintBufferLoading = false;
  }
  return paintBufferReady;
}

function hexToRgbNorm(hex) {
  const clean = String(hex || '#f4f4f2').replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16) / 255.0,
    parseInt(clean.slice(2, 4), 16) / 255.0,
    parseInt(clean.slice(4, 6), 16) / 255.0
  ];
}

function parseRupiahToInt(str) {
  const digits = String(str || '').replace(/\D/g, '');
  const num = Number(digits);
  return num > 1000000 ? num : 0;
}

function syncInspectorPreview(srcOverride, filterCss) {
  const bpImg = document.getElementById('bp-hd-img');
  if (!bpImg) return;
  bpImg.src = srcOverride || v.stageImage;
  bpImg.style.filter = filterCss || '';
}

async function applyVisualVehicleColor(colorObj) {
  const carImgEl = document.getElementById('vdp-car-img');
  const canvasEl = document.getElementById('vdp-car-canvas');
  const pillText = document.getElementById('vdp-stage-color-text');
  const pillDot = document.querySelector('#vdp-stage-color-deck-dot');
  const noteEl = document.getElementById('vdp-color-note');

  if (pillDot && colorObj?.hex) pillDot.style.background = colorObj.hex;
  if (!carImgEl || !colorObj) return;

  const isDefault = colorObj.name === defaultColorName;

  // Reset to original factory render cleanly when default swatch selected
  if (isDefault) {
    carImgEl.style.filter = '';
    carImgEl.style.opacity = '1';
    if (canvasEl) canvasEl.hidden = true;
    syncInspectorPreview(v.stageImage, '');
    if (pillText) pillText.textContent = `Warna Asli: ${colorObj.name}`;
    if (noteEl) noteEl.textContent = 'Menampilkan warna standar unit. Pilih warna langsung di atas untuk pratinjau.';
    return;
  }

  // Case A: Precision pixel-masked HD body recoloring on canvas
  if (v.paintMask && canvasEl) {
    const ok = await ensurePaintBuffers();
    if (ok && cachedCarData && cachedMaskAlpha) {
      const W = 1280;
      const H = 800;
      const ctx = canvasEl.getContext('2d');
      const out = ctx.createImageData(W, H);
      const dst = out.data;
      const [tr, tg, tb] = hexToRgbNorm(colorObj.hex);
      const tLum = 0.299 * tr + 0.587 * tg + 0.114 * tb;
      const med = cachedMedLum;

      for (let i = 0; i < W * H; i++) {
        const idx = i * 4;
        const r = cachedCarData[idx];
        const g = cachedCarData[idx + 1];
        const b = cachedCarData[idx + 2];
        const a = cachedCarData[idx + 3];
        const rawM = cachedMaskAlpha[i];

        if (rawM <= 0.32 || a < 10) {
          dst[idx] = r;
          dst[idx + 1] = g;
          dst[idx + 2] = b;
          dst[idx + 3] = a;
          continue;
        }

        const m = Math.min(1, Math.max(0, (rawM - 0.32) / 0.68));
        const rn = r / 255.0;
        const gn = g / 255.0;
        const bn = b / 255.0;
        const lum = 0.299 * rn + 0.587 * gn + 0.114 * bn;
        const rel = Math.min(1.85, Math.max(0.16, lum / med));

        let pr, pg, pb;
        if (tLum > 0.78) {
          const lift = Math.min(1.0, Math.max(0.35, 0.46 + 0.56 * rel));
          pr = lift * tr;
          pg = lift * tg;
          pb = lift * tb;
        } else if (tLum < 0.14) {
          const dark = Math.min(0.42, Math.max(0.03, Math.pow(rel, 1.1) * 0.24));
          const spec = Math.min(0.48, Math.max(0.0, (rel - 1.15) / 0.7));
          pr = Math.min(1.0, dark + spec);
          pg = pr;
          pb = pr;
        } else {
          const shade = Math.pow(rel, 0.94);
          const spec = Math.min(0.52, Math.max(0.0, (rel - 1.18) / 0.65)) * (1.0 - tLum * 0.6);
          pr = Math.min(1.0, tr * shade * (1.0 - spec) + spec);
          pg = Math.min(1.0, tg * shade * (1.0 - spec) + spec);
          pb = Math.min(1.0, tb * shade * (1.0 - spec) + spec);
        }

        dst[idx] = Math.round((rn * (1.0 - m) + pr * m) * 255);
        dst[idx + 1] = Math.round((gn * (1.0 - m) + pg * m) * 255);
        dst[idx + 2] = Math.round((bn * (1.0 - m) + pb * m) * 255);
        dst[idx + 3] = a;
      }

      ctx.putImageData(out, 0, 0);
      canvasEl.hidden = false;
      carImgEl.style.filter = '';
      carImgEl.style.opacity = '0';
      try {
        syncInspectorPreview(canvasEl.toDataURL('image/png'), '');
      } catch {
        syncInspectorPreview(v.stageImage, '');
      }
      if (!reduced) {
        gsap.fromTo(canvasEl, { opacity: 0.2 }, { opacity: 1, duration: 0.28, ease: 'power2.out', clearProps: 'opacity' });
      }
      if (pillText) pillText.textContent = `Simulasi Warna: ${colorObj.name}`;
      if (noteEl) noteEl.textContent = `Pratinjau warna ${colorObj.name}. Ketersediaan unit final dikonfirmasi tim sales Passo.`;
      return;
    }
  }

  // Case B: Studio tonal calibration for Silver/White/Grey vehicles (zero fake tire/glass artifacts)
  if (canvasEl) canvasEl.hidden = true;
  carImgEl.style.opacity = '1';
  let appliedFilter = '';
  if (colorObj.tone === 'white') {
    appliedFilter = 'brightness(1.13) contrast(1.05) saturate(0.85)';
    if (pillText) pillText.textContent = `Simulasi Tone: ${colorObj.name}`;
    if (noteEl) noteEl.textContent = `Pratinjau tone ${colorObj.name}. Pilihan warna diteruskan ke tim sales untuk cek stok Passo.`;
  } else if (colorObj.tone === 'silver') {
    appliedFilter = defaultColorName === 'Icy White' ? 'brightness(0.92) contrast(1.08)' : '';
    if (pillText) pillText.textContent = `Simulasi Tone: ${colorObj.name}`;
    if (noteEl) noteEl.textContent = `Pratinjau tone ${colorObj.name}. Pilihan warna diteruskan ke tim sales untuk cek stok Passo.`;
  } else if (colorObj.tone === 'grey') {
    appliedFilter = 'brightness(0.76) contrast(1.15) saturate(0.9)';
    if (pillText) pillText.textContent = `Simulasi Tone: ${colorObj.name}`;
    if (noteEl) noteEl.textContent = `Pratinjau tone ${colorObj.name}. Pilihan warna diteruskan ke tim sales untuk cek stok Passo.`;
  } else if (colorObj.tone === 'black') {
    appliedFilter = 'brightness(0.56) contrast(1.28) saturate(0.8)';
    if (pillText) pillText.textContent = `Simulasi Tone: ${colorObj.name}`;
    if (noteEl) noteEl.textContent = `Pratinjau tone ${colorObj.name}. Pilihan warna diteruskan ke tim sales untuk cek stok Passo.`;
  } else {
    if (pillText) pillText.textContent = `Pilihan Warna: ${colorObj.name} (Foto: ${defaultColorName})`;
    if (noteEl) noteEl.textContent = `Foto unit menampilkan ${defaultColorName}; preferensi ${colorObj.name} otomatis masuk ke pesan sales.`;
  }
  carImgEl.style.filter = appliedFilter;
  syncInspectorPreview(v.stageImage, appliedFilter);
}

const colorBox = document.getElementById('vdp-color-box');
function renderColorPicker() {
  if (!colorBox) return;
  const activeObj = colors.find((c) => c.name === pickedColor) || colors[0];
  colorBox.innerHTML = `
    <div class="vdp-stage-color-meta">
      <span class="vdp-stage-dot" id="vdp-stage-color-deck-dot" style="background:${activeObj?.hex || '#f4f4f2'}"></span>
      <span id="vdp-stage-color-text">Warna Asli: ${pickedColor}</span>
    </div>
    <div class="vdp-stage-swatch-row" role="radiogroup" aria-label="Pilih warna unit langsung">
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
    <p class="vdp-stage-color-note" id="vdp-color-note">Menampilkan warna standar unit. Pilih warna langsung di atas untuk pratinjau.</p>
  `;

  colorBox.querySelectorAll('.vdp-stage-swatch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.cname === pickedColor) return;
      pickedColor = btn.dataset.cname;
      const chosenObj = colors.find((c) => c.name === pickedColor);
      syncDetailLinks();
      renderColorPicker();
      applyVisualVehicleColor(chosenObj);
    });
  });
}
renderColorPicker();
if (v.paintMask) ensurePaintBuffers();

const miniCalcEl = document.getElementById('vdp-mini-calc');
function renderMiniCalc() {
  if (!miniCalcEl || v.priceRef <= 0) return;
  miniCalcEl.hidden = false;
  const activePrice = parseRupiahToInt(pickedPrice) || v.priceRef;
  const dp = activePrice * (miniDpPct / 100);
  const principal = Math.max(0, activePrice - dp);
  const totalInterest = principal * 0.065 * 5;
  const monthly = Math.round((principal + totalInterest) / 60);

  miniCalcEl.innerHTML = `
    <div class="vdp-subblock-head">
      <span class="mini-label">Estimasi Cicilan (${pickedVariant || v.name}, Tenor 60 Bln)</span>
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

// 3. Interactive 3D Showroom Inspector (GLB auto-hook + Drag-to-Tilt, Hotspots, Day/Night Beam) + Non-Redundant Specs
const bpEl = document.getElementById('vdp-blueprint');
if (bpEl) {
  let inspectMode = 'full';
  let nightMode = false;
  let activePinId = '';

  const hotspots = [
    {
      id: 'front',
      num: '01',
      label: 'Fascia & LED',
      title: `Desain Depan ${v.name}`,
      desc: `Grill khas Daihatsu dan pencahayaan depan modern (${v.category}).`,
      x: '24%',
      y: '54%',
      mode: 'front'
    },
    {
      id: 'wheel',
      num: '02',
      label: 'Roda & Dimensi',
      title: `Proporsi ${v.lengthMm.toLocaleString('id-ID')} x ${v.widthMm.toLocaleString('id-ID')} mm`,
      desc: `Kestabilan bodi untuk jalanan Ambon dengan tinggi ${v.heightMm.toLocaleString('id-ID')} mm.`,
      x: '49%',
      y: '68%',
      mode: 'side'
    },
    {
      id: 'cabin',
      num: '03',
      label: 'Kabin & Mesin',
      title: `${v.seats} | ${v.engineShort}`,
      desc: `${v.engine} dipadukan transmisi ${v.transmission}.`,
      x: '61%',
      y: '34%',
      mode: 'full'
    }
  ];

  bpEl.innerHTML = `
    <div class="bp-hd-card" id="bp-hd-card">
      <div class="bp-hd-head">
        <span class="bp-hd-badge" id="bp-hd-badge">${v.model3dUrl ? 'Model 3D Interaktif' : 'Showroom 3D Studio HD'}</span>
        <div class="bp-hd-modes" role="group" aria-label="Mode tampilan detail mobil">
          <button type="button" class="bp-mode-btn is-active" data-mode="full">Tampak 3D</button>
          <button type="button" class="bp-mode-btn" data-mode="front">Detail Depan</button>
          <button type="button" class="bp-mode-btn" data-mode="side">Samping &amp; Velg</button>
          <button type="button" class="bp-mode-btn bp-mode-night" id="bp-night-btn" aria-pressed="false">Malam (Lampu)</button>
        </div>
      </div>

      <div class="bp-hd-viewport mode-full" id="bp-hd-viewport" title="Geser kursor atau drag untuk memiringkan sudut 3D">
        <div class="bp-hd-grid-floor" aria-hidden="true"></div>
        <div class="bp-hd-headlight-beam" aria-hidden="true"></div>
        <div class="bp-hd-height-guide" aria-hidden="true">
          <span>T ${v.heightMm.toLocaleString('id-ID')} mm</span>
        </div>
        <div class="bp-hd-car-wrap" id="bp-hd-car-wrap">
          <span class="bp-hd-floor-shadow" aria-hidden="true"></span>
          <img src="${v.stageImage}" alt="Inspeksi detail HD Daihatsu ${v.name}" class="bp-hd-img" id="bp-hd-img" width="1280" height="800">
          ${hotspots.map((h) => `
            <button
              type="button"
              class="bp-hotspot"
              data-hsid="${h.id}"
              data-mode="${h.mode}"
              style="left:${h.x};top:${h.y};"
              aria-label="${h.label}"
            >
              <span>${h.num}</span>
            </button>
          `).join('')}
        </div>
        <div class="bp-hd-length-guide" aria-hidden="true">
          <span>Panjang ${v.lengthMm.toLocaleString('id-ID')} mm</span>
        </div>
        <div class="bp-hd-hint" id="bp-hd-hint">Geser/drag gambar untuk efek 3D atau klik titik 01-03</div>
      </div>

      <div class="bp-hs-readout" id="bp-hs-readout" hidden>
        <div>
          <strong id="bp-hs-title"></strong>
          <p id="bp-hs-desc"></p>
        </div>
        <button type="button" class="bp-hs-reset" id="bp-hs-reset">Reset 3D</button>
      </div>
    </div>

    <div class="vdp-spec-matrix">
      <div class="vdp-spec-cell"><span>Panjang Keseluruhan</span><strong>${v.lengthMm.toLocaleString('id-ID')} mm</strong></div>
      <div class="vdp-spec-cell"><span>Lebar Keseluruhan</span><strong>${v.widthMm.toLocaleString('id-ID')} mm</strong></div>
      <div class="vdp-spec-cell"><span>Tinggi Keseluruhan</span><strong>${v.heightMm.toLocaleString('id-ID')} mm</strong></div>
      <div class="vdp-spec-cell"><span>Bahan Bakar</span><strong>${v.fuel}</strong></div>
      <div class="vdp-spec-cell vdp-spec-cell-wide"><span>Spesifikasi Mesin</span><strong>${v.engine}</strong></div>
      <div class="vdp-spec-cell vdp-spec-cell-wide"><span>Ringkasan Unit</span><strong>${v.tagline || 'Spesifikasi resmi dealer Daihatsu Kharisma Sentosa Ambon.'}</strong></div>
    </div>
  `;

  // Optional real .glb 3D WebGL viewer auto-upgrade when asset URL exists (WordPress-ready hook)
  if (v.model3dUrl) {
    const vpEl = document.getElementById('bp-hd-viewport');
    const scriptId = 'daihatsu-model-viewer-cdn';
    if (!document.getElementById(scriptId)) {
      const s = document.createElement('script');
      s.id = scriptId;
      s.type = 'module';
      s.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';
      document.head.appendChild(s);
    }
    if (vpEl) {
      vpEl.innerHTML = `<model-viewer src="${v.model3dUrl}" alt="Model 3D Daihatsu ${v.name}" camera-controls auto-rotate shadow-intensity="1" exposure="1.05" style="width:100%;height:100%;min-height:280px;"></model-viewer>`;
    }
  } else {
    const card = document.getElementById('bp-hd-card');
    const vp = document.getElementById('bp-hd-viewport');
    const wrap = document.getElementById('bp-hd-car-wrap');
    const nightBtn = document.getElementById('bp-night-btn');
    const readout = document.getElementById('bp-hs-readout');
    const rTitle = document.getElementById('bp-hs-title');
    const rDesc = document.getElementById('bp-hs-desc');
    const resetBtn = document.getElementById('bp-hs-reset');

    const applyMode = (mode) => {
      inspectMode = mode || 'full';
      bpEl.querySelectorAll('.bp-mode-btn[data-mode]').forEach((b) => b.classList.toggle('is-active', b.dataset.mode === inspectMode));
      if (vp) {
        vp.classList.remove('mode-full', 'mode-front', 'mode-side');
        vp.classList.add(`mode-${inspectMode}`);
      }
      if (wrap) wrap.style.transform = '';
    };

    bpEl.querySelectorAll('.bp-mode-btn[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePinId = '';
        bpEl.querySelectorAll('.bp-hotspot').forEach((p) => p.classList.remove('is-active'));
        if (readout) readout.hidden = true;
        applyMode(btn.dataset.mode);
      });
    });

    nightBtn?.addEventListener('click', () => {
      nightMode = !nightMode;
      nightBtn.classList.toggle('is-active', nightMode);
      nightBtn.setAttribute('aria-pressed', String(nightMode));
      if (card) card.classList.toggle('is-night', nightMode);
    });

    bpEl.querySelectorAll('.bp-hotspot').forEach((pin) => {
      pin.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const item = hotspots.find((h) => h.id === pin.dataset.hsid);
        if (!item) return;
        activePinId = item.id;
        bpEl.querySelectorAll('.bp-hotspot').forEach((p) => p.classList.toggle('is-active', p === pin));
        applyMode(item.mode);
        if (rTitle) rTitle.textContent = item.title;
        if (rDesc) rDesc.textContent = item.desc;
        if (readout) readout.hidden = false;
      });
    });

    resetBtn?.addEventListener('click', () => {
      activePinId = '';
      bpEl.querySelectorAll('.bp-hotspot').forEach((p) => p.classList.remove('is-active'));
      if (readout) readout.hidden = true;
      applyMode('full');
    });

    if (vp && wrap && !reduced) {
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let rotY = 0;
      let rotX = 0;

      vp.addEventListener('pointerdown', (e) => {
        if (inspectMode !== 'full' || e.target.closest('.bp-hotspot')) return;
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        vp.classList.add('is-dragging');
        vp.setPointerCapture?.(e.pointerId);
      });

      vp.addEventListener('pointermove', (e) => {
        if (inspectMode !== 'full') return;
        if (dragging) {
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          rotY = Math.max(-16, Math.min(16, dx * 0.14));
          rotX = Math.max(-9, Math.min(9, -dy * 0.09));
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
        if (inspectMode === 'full' && !activePinId) wrap.style.transform = '';
      });
    }
  }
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
