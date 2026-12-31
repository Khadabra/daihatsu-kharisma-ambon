const STORAGE_KEY = 'ks_lang';

export function getLang() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'en' ? 'en' : 'id';
  } catch {
    return 'id';
  }
}

// Dual-language dictionary covering navigation, chrome, headings, buttons, labels, and FAQ
const DICT = {
  id: {
    'skip.main': 'Lewati ke konten utama',
    'nav.models': 'Model Mobil',
    'nav.services': 'Layanan',
    'nav.sales': 'Tim Sales',
    'nav.delivery': 'Gallery Delivery',
    'nav.news': 'Berita',
    'nav.dealer': 'Dealer',
    'nav.contact': 'Hubungi Kami',
    'mega.segment': 'Segmen Unit',
    'mega.allModels': 'Semua Model',
    'mega.viewAll': 'Lihat Semua Katalog',
    'mega.compare': 'Bandingkan 2 Unit',
    'mega.sim': 'Simulasi Kredit',
    'mega.svcSimTitle': 'Simulasi Kredit & Tukar Tambah',
    'mega.svcSimSub': 'Atur DP mulai 20% & estimasi cicilan',
    'mega.svcBookTitle': 'Servis & Suku Cadang Asli',
    'mega.svcBookSub': 'Booking jadwal bengkel Passo (WIT)',
    'mega.svcTdTitle': 'Jadwal Test Drive',
    'mega.svcTdSub': 'Uji coba unit langsung di Ambon',
    'mega.dealerLocTitle': 'Lokasi Showroom Passo',
    'mega.dealerLocSub': 'Peta interaktif, alamat & jam WIT',
    'mega.dealerAboutTitle': 'Tentang Kami',
    'mega.dealerAboutSub': 'Profil dealer resmi 3S di Ambon',
    'drawer.title': 'Menu Dealer',
    'drawer.models': 'Model Mobil',
    'drawer.allModels': 'Semua Model (10 Unit)',
    'drawer.compare': 'Bandingkan 2 Unit',
    'drawer.services': 'Layanan',
    'drawer.sim': 'Simulasi Kredit & Trade-In',
    'drawer.svcBook': 'Servis & Bengkel Resmi',
    'drawer.td': 'Jadwal Test Drive',
    'drawer.dealer': 'Dealer',
    'drawer.sales': 'Tim Sales',
    'drawer.delivery': 'Gallery Delivery',
    'drawer.loc': 'Lokasi Showroom',
    'drawer.news': 'Berita & Panduan',
    'drawer.about': 'Tentang Kami',
    'drawer.contact': 'Hubungi Kami',
    'footer.pages': 'Halaman',
    'footer.home': 'Beranda',
    'footer.hours': 'Jam Operasional (WIT)',
    'footer.monFri': 'Senin - Jumat',
    'footer.sat': 'Sabtu',
    'footer.sun': 'Minggu & Libur: Tutup',
    'footer.disclaimer': 'Seluruh informasi harga OTR Ambon, promo berlaku, dan ketersediaan unit mengikuti konfirmasi resmi PT Kharisma Sentosa Daihatsu Ambon.',
    'footer.bottomNote': 'Harga OTR dan promo mengikuti konfirmasi resmi dealer.',
    'dock.loc': 'Lokasi',
    'dock.sim': 'Simulasi',
    'dock.svc': 'Servis',
    'dock.faq': 'Tanya FAQ',
    'faq.heading': 'Asisten FAQ Daihatsu Ambon',
    'faq.placeholder': 'Tulis pertanyaan, cth: harga xenia...',
    'faq.send': 'Kirim pertanyaan'
  },
  en: {
    'skip.main': 'Skip to main content',
    'nav.models': 'Models',
    'nav.services': 'Services',
    'nav.sales': 'Sales Team',
    'nav.delivery': 'Delivery Gallery',
    'nav.news': 'News',
    'nav.dealer': 'Dealer',
    'nav.contact': 'Contact Us',
    'mega.segment': 'Vehicle Segment',
    'mega.allModels': 'All Models',
    'mega.viewAll': 'View Full Catalog',
    'mega.compare': 'Compare 2 Models',
    'mega.sim': 'Credit Simulator',
    'mega.svcSimTitle': 'Credit Simulation & Trade-In',
    'mega.svcSimSub': 'Customize down payment from 20% & monthly plan',
    'mega.svcBookTitle': 'Service & Genuine Parts',
    'mega.svcBookSub': 'Book your Passo workshop visit (WIT)',
    'mega.svcTdTitle': 'Book a Test Drive',
    'mega.svcTdSub': 'Experience your Daihatsu in Ambon',
    'mega.dealerLocTitle': 'Passo Showroom Location',
    'mega.dealerLocSub': 'Interactive map, address & WIT hours',
    'mega.dealerAboutTitle': 'About Us',
    'mega.dealerAboutSub': 'Official 3S Daihatsu dealer profile in Ambon',
    'drawer.title': 'Dealer Menu',
    'drawer.models': 'Models',
    'drawer.allModels': 'All Models (10 Units)',
    'drawer.compare': 'Compare 2 Models',
    'drawer.services': 'Services',
    'drawer.sim': 'Credit Simulation & Trade-In',
    'drawer.svcBook': 'Service & Official Workshop',
    'drawer.td': 'Book Test Drive',
    'drawer.dealer': 'Dealer',
    'drawer.sales': 'Sales Team',
    'drawer.delivery': 'Delivery Gallery',
    'drawer.loc': 'Showroom Location',
    'drawer.news': 'News & Guides',
    'drawer.about': 'About Us',
    'drawer.contact': 'Contact Us',
    'footer.pages': 'Pages',
    'footer.home': 'Home',
    'footer.hours': 'Operating Hours (WIT)',
    'footer.monFri': 'Monday - Friday',
    'footer.sat': 'Saturday',
    'footer.sun': 'Sunday & Holidays: Closed',
    'footer.disclaimer': 'All Ambon OTR prices, active promotions, and unit availability are subject to official confirmation by PT Kharisma Sentosa Daihatsu Ambon.',
    'footer.bottomNote': 'OTR pricing and promotions follow official dealer confirmation.',
    'dock.loc': 'Location',
    'dock.sim': 'Credit',
    'dock.svc': 'Service',
    'dock.faq': 'Ask FAQ',
    'faq.heading': 'Daihatsu Ambon FAQ Assistant',
    'faq.placeholder': 'Ask a question, e.g.: xenia price...',
    'faq.send': 'Send question'
  }
};

// Exact phrase translations applied seamlessly across page headings, buttons, and UI labels when EN is active
const PHRASE_MAP_EN = new Map([
  ['Beranda', 'Home'],
  ['Model Mobil', 'Models'],
  ['Layanan', 'Services'],
  ['Tim Sales', 'Sales Team'],
  ['Gallery Delivery', 'Delivery Gallery'],
  ['Berita', 'News'],
  ['Kenali Rocky Hybrid', 'Explore Rocky Hybrid'],
  ['Dealer Resmi Daihatsu Ambon', 'Official Daihatsu Dealer Ambon'],
  ['Lineup Resmi Siap Jalan.', 'Official Road-Ready Lineup.'],
  ['Lihat 10 Model', 'View 10 Models'],
  ['Bengkel Resmi & Suku Cadang', 'Official Workshop & Genuine Parts'],
  ['Layanan 3S Passo.', 'Passo 3S Services.'],
  ['Booking Servis', 'Book Service'],
  ['Lineup Showroom Ambon', 'Ambon Showroom Lineup'],
  ['Bengkel Resmi 3S', 'Official 3S Workshop'],
  ['Simulasi Kredit', 'Credit Simulator'],
  ['Lokasi Showroom', 'Showroom Location'],
  ['Tentang Kami', 'About Us'],
  ['Hubungi Kami', 'Contact Us'],
  ['Lihat Katalog 10 Unit', 'Explore All 10 Models'],
  ['Lihat Semua 10 Unit & Bandingkan', 'View All 10 Models & Compare'],
  ['Klik & geser kartu untuk melihat model lain', 'Click & drag cards to browse models'],
  ['Standar Layanan 3S', '3S Service Standard'],
  ['Simulasi Kredit & Tukar Tambah', 'Credit Simulation & Trade-In'],
  ['Bengkel Resmi & Suku Cadang Asli', 'Official Workshop & Genuine Parts'],
  ['Konsultasi Sales & Test Drive', 'Sales Consultation & Test Drive'],
  ['Hitung Cicilan Sekarang', 'Calculate Monthly Payment'],
  ['Jadwalkan Servis', 'Schedule Service'],
  ['Hubungi Tim Sales', 'Contact Sales Team'],
  ['Buka Simulasi Kredit', 'Open Credit Simulator'],
  ['Cek Lokasi Passo', 'Check Passo Location'],
  ['Semua (10)', 'All (10)'],
  ['Semua (6)', 'All (6)'],
  ['SUV & Hybrid', 'SUV & Hybrid'],
  ['MPV & City Car', 'MPV & City Car'],
  ['Armada Niaga', 'Commercial Fleet'],
  ['Niaga', 'Commercial'],
  ['Baca Artikel Lengkap', 'Read Full Article'],
  ['Baca Artikel', 'Read Article'],
  ['Lihat Semua Berita', 'View All News'],
  ['8 Sales Konsultan', '8 Sales Consultants'],
  ['Melayani seluruh lini penumpang & niaga Daihatsu di Ambon dan Maluku', 'Serving all Daihatsu passenger & commercial models across Ambon and Maluku'],
  ['Jadwalkan Kunjungan Showroom', 'Schedule Showroom Visit'],
  ['Temui Tim Sales Passo', 'Meet Passo Sales Team'],
  ['Tanya Harga OTR Ambon', 'Ask Ambon OTR Price'],
  ['Bandingkan', 'Compare'],
  ['Salin Link', 'Copy Link'],
  ['Daftar Varian & Harga', 'Variants & Pricing'],
  ['Tanya ke Sales', 'Ask Sales Team'],
  ['Model Lainnya', 'Related Models'],
  ['Hubungi', 'Contact'],
  ['Batal', 'Cancel'],
  ['Lanjut ke WhatsApp', 'Continue to WhatsApp'],
  ['Showroom Passo, Ambon', 'Passo Showroom, Ambon'],
  ['Sales Konsultan', 'Sales Consultant'],
  ['Siap Jadwalkan Serah Terima Unit Anda?', 'Ready to Schedule Your Unit Handover?'],
  ['Konsultasikan pilihan tipe, ketersediaan warna, hingga skema kredit terbaik langsung bersama tim sales kami.', 'Discuss trim options, color availability, and tailored financing directly with our sales consultants.'],
  ['Mulai Perjalanan Baru Bersama Daihatsu Ambon', 'Start a New Journey With Daihatsu Ambon'],
  ['1 Showroom Resmi 3S · Passo, Ambon', '1 Official 3S Showroom · Passo, Ambon'],
  ['Gallery Delivery · Passo, Ambon', 'Delivery Gallery · Passo, Ambon'],
  ['Gallery Delivery Ambon', 'Ambon Delivery Gallery'],
  ['1 Showroom Resmi 3S · Passo', '1 Official 3S Showroom · Passo'],
  ['*Menampilkan foto ilustrasi dokumentasi sementara (dummy). Foto serah terima pelanggan asli diperbarui berkala melalui admin dealer.', '*Displaying temporary illustrative handover photos (dummy). Verified customer handover photos are updated periodically by the dealer admin.'],
  ['Dokumentasi Serah Terima Unit', 'Vehicle Handover Documentation'],
  ['Momen serah terima unit baru Daihatsu bersama keluarga dan mitra usaha di Showroom Resmi Passo, Kecamatan Baguala, Ambon.', 'Memorable new Daihatsu handover moments with families and business partners at our official Passo Showroom, Ambon.'],
  ['Konsultasi pembelian tunai, simulasi DP & cicilan, tukar tambah unit lama, hingga pengadaan armada niaga Gran Max di showroom resmi Passo.', 'Discuss cash purchase, DP & installment plans, trade-in appraisal, or Gran Max commercial fleet orders at our Passo showroom.'],
  ['Diskusikan harga OTR Ambon, simulasi uang muka & cicilan, taksasi tukar tambah unit lama, hingga pengadaan armada niaga Gran Max bersama tim kami di Passo.', 'Discuss Ambon OTR pricing, down payment & monthly installments, trade-in appraisals, or Gran Max fleet inquiries with our Passo team.'],
  ['Dari Pembelian hingga Perawatan Berkala', 'From Purchase to Periodic Maintenance'],
  ['Pilih Daihatsu Sesuai Kebutuhan Anda', 'Choose Daihatsu That Fits Your Journey'],
  ['Kabar & Panduan Otomotif Ambon', 'Ambon Automotive News & Guides'],
  ['Showroom & Pusat Layanan Resmi Passo', 'Official Passo Showroom & Service Center'],
  ['Pusat Layanan Terpadu di Satu Lokasi', 'Integrated 3S Facilities Under One Roof'],
  ['Kirim Pesan ke Showroom Passo', 'Send a Message to Passo Showroom']
]);

// Separate caches for leaf text vs formatting headings so EN -> ID restoration never dumps raw HTML markup
const originalTextMap = new WeakMap();
const originalHtmlMap = new WeakMap();

export function t(key) {
  const lang = getLang();
  return DICT[lang]?.[key] ?? DICT.id[key] ?? key;
}

export function applyTranslations(root = document) {
  const lang = getLang();
  document.documentElement.lang = lang;

  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const val = t(el.dataset.i18n);
    if (val) el.textContent = val;
  });

  root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const val = t(el.dataset.i18nPlaceholder);
    if (val) el.setAttribute('placeholder', val);
  });

  root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const val = t(el.dataset.i18nAria);
    if (val) el.setAttribute('aria-label', val);
  });

  // Walk visible text elements for seamless phrase translation without breaking icons/SVGs
  const textCandidates = root.querySelectorAll(
    'h1, h2, h3, p, a, button, span.eyebrow, span.sales-count-pill, span.sales-toolbar-sub, span.vw-drag-hint, label, .porsche-hero-tag, .btn-porsche-hero > span, .hero-seg-name, .breadcrumbs span, .mega-eyebrow'
  );
  textCandidates.forEach((el) => {
    if (
      el.hasAttribute('data-i18n') ||
      el.querySelector('[data-i18n], svg') ||
      el.closest('#lang-switch, #mobile-lang-switch, #faq-messages, pre')
    ) {
      return;
    }

    if (originalHtmlMap.has(el)) {
      if (lang === 'en') {
        el.textContent = PHRASE_MAP_EN.get(el.dataset.i18nOrig || '') || el.textContent;
      } else {
        el.innerHTML = originalHtmlMap.get(el);
      }
      return;
    }

    if (el.children.length > 0) {
      const fullNorm = el.textContent.replace(/\s+/g, ' ').trim();
      if (PHRASE_MAP_EN.has(fullNorm)) {
        originalHtmlMap.set(el, el.innerHTML);
        el.dataset.i18nOrig = fullNorm;
        if (lang === 'en') {
          el.textContent = PHRASE_MAP_EN.get(fullNorm);
        }
      }
      return;
    }

    const curNorm = el.textContent.replace(/\s+/g, ' ').trim();
    if (!curNorm) return;
    if (!originalTextMap.has(el) && PHRASE_MAP_EN.has(curNorm)) {
      originalTextMap.set(el, el.textContent);
    }
    if (originalTextMap.has(el)) {
      const orig = originalTextMap.get(el);
      const origNorm = orig.replace(/\s+/g, ' ').trim();
      el.textContent = lang === 'en' ? (PHRASE_MAP_EN.get(origNorm) || orig) : orig;
    }
  });

  // Sync switcher buttons state
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    const active = btn.dataset.setLang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

export function setLang(nextLang) {
  const normalized = nextLang === 'en' ? 'en' : 'id';
  const prev = getLang();
  try {
    localStorage.setItem(STORAGE_KEY, normalized);
  } catch {
    // ignore storage errors
  }
  applyTranslations(document);
  if (prev !== normalized) {
    window.dispatchEvent(new CustomEvent('ks:lang-change', { detail: { lang: normalized } }));
  }
}
