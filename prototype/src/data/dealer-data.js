export const DEALER = {
  name: 'PT Kharisma Sentosa Daihatsu Ambon',
  shortName: 'Kharisma Sentosa Ambon',
  address: 'Jl. Laksdya Leo Wattimena, Kelurahan Passo, Kecamatan Baguala, Kota Ambon, Maluku 97232',
  phone: '(0911) 3682299',
  phoneHref: 'tel:09113682299',
  whatsapp: '',
  hoursWeekday: '08.00 - 16.30 WIT',
  hoursSaturday: '08.00 - 12.00 WIT',
  hoursSunday: 'Tutup (Minggu & Libur Nasional)',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=PT+Kharisma+Sentosa+Daihatsu+Passo+Ambon',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=PT+Kharisma+Sentosa+Daihatsu+Passo+Ambon&t=&z=15&ie=UTF8&iwloc=&output=embed'
};

export const formatRupiah = (n) => 'Rp ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const CATEGORY_COLORS = {
  SUV: [
    { name: 'Dark Navy Blue', hex: '#143c70', border: '#143c70', tone: 'chromatic' },
    { name: 'Icy White', hex: '#f4f4f2', border: '#cfcfcb', tone: 'white' },
    { name: 'Classic Silver Metallic', hex: '#c2c6cc', border: '#aeb3ba', tone: 'silver' },
    { name: 'Rock Grey Metallic', hex: '#5f646c', border: '#5f646c', tone: 'grey' },
    { name: 'Compagno Red', hex: '#b8142a', border: '#b8142a', tone: 'chromatic' },
    { name: 'Ultra Black Solid', hex: '#1a1d22', border: '#1a1d22', tone: 'black' }
  ],
  MPV: [
    { name: 'Classic Silver Metallic', hex: '#c2c6cc', border: '#aeb3ba', tone: 'silver' },
    { name: 'Icy White', hex: '#f4f4f2', border: '#cfcfcb', tone: 'white' },
    { name: 'Rock Grey Metallic', hex: '#5f646c', border: '#5f646c', tone: 'grey' },
    { name: 'Compagno Red', hex: '#b8142a', border: '#b8142a', tone: 'chromatic' },
    { name: 'Ultra Black Solid', hex: '#1a1d22', border: '#1a1d22', tone: 'black' }
  ],
  Hatchback: [
    { name: 'Compagno Red', hex: '#b8142a', border: '#b8142a', tone: 'chromatic' },
    { name: 'Icy White', hex: '#f4f4f2', border: '#cfcfcb', tone: 'white' },
    { name: 'Classic Silver Metallic', hex: '#c2c6cc', border: '#aeb3ba', tone: 'silver' },
    { name: 'Dark Navy Blue', hex: '#143c70', border: '#143c70', tone: 'chromatic' },
    { name: 'Rock Grey Metallic', hex: '#5f646c', border: '#5f646c', tone: 'grey' },
    { name: 'Ultra Black Solid', hex: '#1a1d22', border: '#1a1d22', tone: 'black' }
  ],
  Niaga: [
    { name: 'Icy White', hex: '#f4f4f2', border: '#cfcfcb', tone: 'white' },
    { name: 'Classic Silver Metallic', hex: '#c2c6cc', border: '#aeb3ba', tone: 'silver' },
    { name: 'Rock Grey Metallic', hex: '#5f646c', border: '#5f646c', tone: 'grey' },
    { name: 'Ultra Black Solid', hex: '#1a1d22', border: '#1a1d22', tone: 'black' }
  ]
};

export function getColorsForVehicle(vehicle) {
  if (vehicle?.id === 'new-rocky') {
    return [
      { name: 'Icy White', hex: '#f4f4f2', border: '#cfcfcb', tone: 'white' },
      { name: 'Compagno Red', hex: '#b8142a', border: '#b8142a', tone: 'chromatic' },
      { name: 'Dark Navy Blue', hex: '#143c70', border: '#143c70', tone: 'chromatic' },
      { name: 'Classic Silver Metallic', hex: '#c2c6cc', border: '#aeb3ba', tone: 'silver' },
      { name: 'Rock Grey Metallic', hex: '#5f646c', border: '#5f646c', tone: 'grey' },
      { name: 'Ultra Black Solid', hex: '#1a1d22', border: '#1a1d22', tone: 'black' }
    ];
  }
  if (vehicle?.id === 'new-terios' || vehicle?.id === 'all-new-xenia' || vehicle?.id === 'new-sigra') {
    const base = CATEGORY_COLORS[vehicle.category] || CATEGORY_COLORS.MPV;
    return base.filter((c) => c.name !== 'Dark Navy Blue');
  }
  return CATEGORY_COLORS[vehicle?.category] || CATEGORY_COLORS.MPV;
}

export function buildWhatsAppUrl(rawPhone, text) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (!digits || digits.length < 9) return null;
  let normalized = digits;
  if (normalized.startsWith('0')) normalized = '62' + normalized.slice(1);
  if (!normalized.startsWith('62')) return null;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(text || '')}`;
}

export const VEHICLES = [
  {
    id: 'rocky-hybrid',
    name: 'Rocky e-Smart Hybrid',
    category: 'SUV',
    priceRef: 299850000,
    priceLabel: 'Rp 299.850.000',
    image: '/assets/cars/rocky-hybrid.png',
    stageImage: '/assets/cars/rocky-hybrid-stage.png',
    paintMask: '/assets/cars/rocky-hybrid-mask.png',
    defaultColor: 'Dark Navy Blue',
    stageBackdrop: '/assets/stages/stage-coastal.jpg',
    seats: '5 Penumpang',
    seatsShort: '5',
    seatsNum: 5,
    transmission: 'Otomatis (e-Smart)',
    transShort: 'e-Smart',
    engine: '1.2L Hybrid Series',
    engineShort: '1.2L Hybrid',
    fuel: 'Bensin + Motor Listrik',
    dimensions: '4.030 x 1.710 x 1.635 mm',
    lengthMm: 4030,
    widthMm: 1710,
    heightMm: 1635,
    tagline: 'SUV hybrid kompak dengan tarikan motor listrik responsif dan konsumsi BBM hemat untuk aktivitas harian serta tanjakan Ambon.',
    variants: [
      { name: '1.2 e-Smart Hybrid', trans: 'Otomatis', price: 'Rp 299.850.000*' }
    ]
  },
  {
    id: 'new-terios',
    name: 'New Terios',
    category: 'SUV',
    priceRef: 249450000,
    priceLabel: 'Rp 249.450.000',
    image: '/assets/cars/new-terios.png',
    stageImage: '/assets/cars/new-terios-stage.png',
    defaultColor: 'Classic Silver Metallic',
    stageBackdrop: '/assets/stages/stage-coastal.jpg',
    seats: '7 Penumpang',
    seatsShort: '7',
    seatsNum: 7,
    transmission: 'Manual / Otomatis',
    transShort: 'MT / AT',
    engine: '1.5L 2NR-VE Dual VVT-i',
    engineShort: '1.5L',
    fuel: 'Bensin',
    dimensions: '4.455 x 1.695 x 1.705 mm',
    lengthMm: 4455,
    widthMm: 1695,
    heightMm: 1705,
    tagline: 'SUV 7 penumpang berpostur tinggi dan tangguh untuk perjalanan keluarga di jalanan kota maupun jalur pesisir Maluku.',
    variants: [
      { name: 'X MT', trans: 'Manual', price: 'Rp 249.450.000*' },
      { name: 'R MT', trans: 'Manual', price: 'Konfirmasi OTR Ambon' },
      { name: 'R Custom AT', trans: 'Otomatis', price: 'Konfirmasi OTR Ambon' }
    ]
  },
  {
    id: 'all-new-xenia',
    name: 'All New Xenia',
    category: 'MPV',
    priceRef: 229650000,
    priceLabel: 'Rp 229.650.000',
    image: '/assets/cars/all-new-xenia.png',
    stageImage: '/assets/cars/all-new-xenia-stage.png',
    defaultColor: 'Classic Silver Metallic',
    stageBackdrop: '/assets/stages/stage-studio.jpg',
    seats: '7 Penumpang',
    seatsShort: '7',
    seatsNum: 7,
    transmission: 'Manual / CVT',
    transShort: 'MT / CVT',
    engine: '1.3L / 1.5L Dual VVT-i',
    engineShort: '1.3L / 1.5L',
    fuel: 'Bensin',
    dimensions: '4.395 x 1.730 x 1.700 mm',
    lengthMm: 4395,
    widthMm: 1730,
    heightMm: 1700,
    tagline: 'MPV keluarga 7 penumpang dengan kabin lega, suspensi nyaman, serta pilihan mesin 1.3L atau 1.5L (Manual / CVT).',
    variants: [
      { name: '1.3 M MT', trans: 'Manual', price: 'Rp 229.650.000*' },
      { name: '1.3 X CVT', trans: 'CVT', price: 'Konfirmasi OTR Ambon' },
      { name: '1.5 R CVT', trans: 'CVT', price: 'Konfirmasi OTR Ambon' }
    ]
  },
  {
    id: 'new-sigra',
    name: 'New Sigra',
    category: 'MPV',
    priceRef: 144200000,
    priceLabel: 'Rp 144.200.000',
    image: '/assets/cars/new-sigra.png',
    stageImage: '/assets/cars/new-sigra-stage.png',
    defaultColor: 'Classic Silver Metallic',
    stageBackdrop: '/assets/stages/stage-studio.jpg',
    seats: '7 Penumpang',
    seatsShort: '7',
    seatsNum: 7,
    transmission: 'Manual / Otomatis',
    transShort: 'MT / AT',
    engine: '1.0L / 1.2L VVT-i',
    engineShort: '1.0L / 1.2L',
    fuel: 'Bensin',
    dimensions: '4.110 x 1.655 x 1.600 mm',
    lengthMm: 4110,
    widthMm: 1655,
    heightMm: 1600,
    tagline: 'MPV kompak 7 penumpang yang hemat bahan bakar dan ramah biaya perawatan untuk mobilitas keluarga sehari-hari.',
    variants: [
      { name: '1.0 D MT', trans: 'Manual', price: 'Rp 144.200.000*' },
      { name: '1.2 X AT', trans: 'Otomatis', price: 'Konfirmasi OTR Ambon' },
      { name: '1.2 R Deluxe AT', trans: 'Otomatis', price: 'Konfirmasi OTR Ambon' }
    ]
  },
  {
    id: 'new-rocky',
    name: 'New Rocky',
    category: 'SUV',
    priceRef: 215800000,
    priceLabel: 'Rp 215.800.000',
    image: '/assets/cars/new-rocky.png',
    stageImage: '/assets/cars/new-rocky-stage.png',
    paintMask: '/assets/cars/new-rocky-mask.png',
    defaultColor: 'Icy White',
    stageBackdrop: '/assets/stages/stage-coastal.jpg',
    seats: '5 Penumpang',
    seatsShort: '5',
    seatsNum: 5,
    transmission: 'Manual / CVT',
    transShort: 'MT / CVT',
    engine: '1.2L WA-VE / 1.0L Turbo',
    engineShort: '1.2L / 1.0T',
    fuel: 'Bensin',
    dimensions: '4.030 x 1.710 x 1.635 mm',
    lengthMm: 4030,
    widthMm: 1710,
    heightMm: 1635,
    tagline: 'SUV 5 penumpang bergaya modern dengan opsi mesin 1.2L hemat BBM atau 1.0L Turbo CVT untuk tanjakan bertenaga.',
    variants: [
      { name: '1.2 M MT', trans: 'Manual', price: 'Rp 215.800.000*' },
      { name: '1.2 X CVT', trans: 'CVT', price: 'Konfirmasi OTR Ambon' },
      { name: '1.0 R TC CVT', trans: 'CVT', price: 'Konfirmasi OTR Ambon' }
    ]
  },
  {
    id: 'new-sirion',
    name: 'New Sirion',
    category: 'Hatchback',
    priceRef: 236350000,
    priceLabel: 'Rp 236.350.000',
    image: '/assets/cars/new-sirion.png',
    stageImage: '/assets/cars/new-sirion-stage.png',
    paintMask: '/assets/cars/new-sirion-mask.png',
    defaultColor: 'Compagno Red',
    stageBackdrop: '/assets/stages/stage-urban.jpg',
    seats: '5 Penumpang',
    seatsShort: '5',
    seatsNum: 5,
    transmission: 'CVT',
    transShort: 'CVT',
    engine: '1.3L 1NR-VE Dual VVT-i',
    engineShort: '1.3L',
    fuel: 'Bensin',
    dimensions: '3.895 x 1.735 x 1.525 mm',
    lengthMm: 3895,
    widthMm: 1735,
    heightMm: 1525,
    tagline: 'Hatchback 5 penumpang bertransmisi CVT halus dengan desain sporty dan kelengkapan keselamatan berkendara harian.',
    variants: [
      { name: '1.3 X CVT', trans: 'CVT', price: 'Rp 236.350.000*' },
      { name: '1.3 R CVT', trans: 'CVT', price: 'Konfirmasi OTR Ambon' }
    ]
  },
  {
    id: 'all-new-ayla',
    name: 'All New Ayla',
    category: 'Hatchback',
    priceRef: 141200000,
    priceLabel: 'Rp 141.200.000',
    image: '/assets/cars/all-new-ayla.png',
    stageImage: '/assets/cars/all-new-ayla-stage.png',
    paintMask: '/assets/cars/all-new-ayla-mask.png',
    defaultColor: 'Compagno Red',
    stageBackdrop: '/assets/stages/stage-urban.jpg',
    seats: '5 Penumpang',
    seatsShort: '5',
    seatsNum: 5,
    transmission: 'Manual / CVT',
    transShort: 'MT / CVT',
    engine: '1.0L / 1.2L WA-VE',
    engineShort: '1.0L / 1.2L',
    fuel: 'Bensin',
    dimensions: '3.760 x 1.665 x 1.515 mm',
    lengthMm: 3760,
    widthMm: 1665,
    heightMm: 1515,
    tagline: 'City car kompak yang lincah, mudah bermanuver di jalan padat maupun area parkir sempit, dan irit biaya operasional.',
    variants: [
      { name: '1.0 M MT', trans: 'Manual', price: 'Rp 141.200.000*' },
      { name: '1.2 R CVT', trans: 'CVT', price: 'Konfirmasi OTR Ambon' }
    ]
  },
  {
    id: 'luxio',
    name: 'Luxio',
    category: 'MPV',
    priceRef: 245250000,
    priceLabel: 'Rp 245.250.000',
    image: '/assets/cars/luxio.png',
    stageImage: '/assets/cars/luxio-stage.png',
    defaultColor: 'Rock Grey Metallic',
    stageBackdrop: '/assets/stages/stage-studio.jpg',
    seats: '8 Penumpang',
    seatsShort: '8',
    seatsNum: 8,
    transmission: 'Manual / Otomatis',
    transShort: 'MT / AT',
    engine: '1.5L 3SZ-VE DOHC VVT-i',
    engineShort: '1.5L',
    fuel: 'Bensin',
    dimensions: '4.215 x 1.665 x 1.915 mm',
    lengthMm: 4215,
    widthMm: 1665,
    heightMm: 1915,
    tagline: 'MPV berpintu geser dengan atap tinggi dan kabin ekstra lapang untuk kenyamanan perjalanan keluarga maupun armada eksekutif.',
    variants: [
      { name: '1.5 D MT', trans: 'Manual', price: 'Rp 245.250.000*' },
      { name: '1.5 X AT', trans: 'Otomatis', price: 'Konfirmasi OTR Ambon' }
    ]
  },
  {
    id: 'gran-max-minibus',
    name: 'Gran Max Minibus',
    category: 'Niaga',
    priceRef: 0,
    priceLabel: 'Konfirmasi OTR Ambon',
    image: '/assets/cars/gran-max-minibus.png',
    stageImage: '/assets/cars/gran-max-minibus-stage.png',
    defaultColor: 'Classic Silver Metallic',
    stageBackdrop: '/assets/stages/stage-industrial.jpg',
    seats: '9 - 11 Penumpang',
    seatsShort: '9-11',
    seatsNum: 11,
    transmission: 'Manual',
    transShort: 'Manual',
    engine: '1.3L / 1.5L',
    engineShort: '1.3L / 1.5L',
    fuel: 'Bensin',
    dimensions: '4.045 x 1.665 x 1.900 mm',
    lengthMm: 4045,
    widthMm: 1665,
    heightMm: 1900,
    tagline: 'Kendaraan angkut penumpang 9 hingga 11 kursi yang tangguh, irit perawatan, dan siap diandalkan untuk usaha antar-jemput maupun instansi.',
    variants: [
      { name: '1.3 D FF', trans: 'Manual', price: 'Konfirmasi OTR Ambon' },
      { name: '1.5 D PS', trans: 'Manual', price: 'Konfirmasi OTR Ambon' }
    ]
  },
  {
    id: 'gran-max-pickup',
    name: 'Gran Max Pick Up',
    category: 'Niaga',
    priceRef: 0,
    priceLabel: 'Konfirmasi OTR Ambon',
    image: '/assets/cars/gran-max-pickup.png',
    stageImage: '/assets/cars/gran-max-pickup-stage.png',
    defaultColor: 'Icy White',
    stageBackdrop: '/assets/stages/stage-industrial.jpg',
    seats: '3 Penumpang',
    seatsShort: '3',
    seatsNum: 3,
    transmission: 'Manual',
    transShort: 'Manual',
    engine: '1.3L K3-DE / 1.5L 2NR-VE',
    engineShort: '1.3L / 1.5L',
    fuel: 'Bensin',
    dimensions: '4.195 x 1.665 x 1.850 mm',
    lengthMm: 4195,
    widthMm: 1665,
    heightMm: 1850,
    tagline: 'Pikap bak terbuka berkapasitas besar dan rangka kuat untuk menunjang angkutan toko, proyek, hingga distribusi hasil bumi Maluku.',
    variants: [
      { name: '1.3 STD GL', trans: 'Manual', price: 'Konfirmasi OTR Ambon' },
      { name: '1.5 STD AC PS', trans: 'Manual', price: 'Konfirmasi OTR Ambon' }
    ]
  }
];

export const SALES_TEAM = [
  {
    id: 'sales-1',
    index: '01',
    tier: 1,
    tierLabel: 'Pimpinan Penjualan',
    sampleLabel: 'Slot Contoh',
    name: '[Contoh] Konsultan 01',
    initials: 'K1',
    role: 'Sales Supervisor',
    area: 'Koordinasi penjualan ritel & korporat, persetujuan struktur kredit, serta alokasi unit prioritas di showroom Passo Ambon.',
    coverage: 'Kota Ambon, Passo & Koordinasi Maluku',
    services: ['Persetujuan Kredit', 'Alokasi Unit Prioritas', 'Pembelian Korporat'],
    tag: 'Pimpinan & Kredit',
    image: '/assets/sales/sales-01.jpg',
    focusModels: ['All New Xenia', 'Rocky e-Smart Hybrid', 'New Terios'],
    languages: 'Indonesia, Melayu Ambon',
    responseNote: 'Senin - Sabtu (Jam WIT)',
    phone: '[Isi Nomor Asli]'
  },
  {
    id: 'sales-2',
    index: '02',
    tier: 2,
    tierLabel: 'Spesialis Senior',
    sampleLabel: 'Slot Contoh',
    name: '[Contoh] Konsultan 02',
    initials: 'K2',
    role: 'Senior Sales Executive',
    area: 'Konsultasi lini SUV & Hybrid beserta simulasi tenor kredit keluarga yang disesuaikan anggaran bulanan.',
    coverage: 'Kota Ambon, Sirimau & Nusaniwe',
    services: ['Simulasi Kredit Keluarga', 'Test Drive SUV & Hybrid'],
    tag: 'SUV & Hybrid',
    image: '/assets/sales/sales-02.jpg',
    focusModels: ['Rocky e-Smart Hybrid', 'New Terios', 'New Rocky'],
    languages: 'Indonesia, Melayu Ambon',
    responseNote: 'Senin - Sabtu (Jam WIT)',
    phone: '[Isi Nomor Asli]'
  },
  {
    id: 'sales-3',
    index: '03',
    tier: 2,
    tierLabel: 'Spesialis Senior',
    sampleLabel: 'Slot Contoh',
    name: '[Contoh] Konsultan 03',
    initials: 'K3',
    role: 'Senior Fleet & Commercial',
    area: 'Pengadaan armada niaga Gran Max Pick Up, Minibus, dan Luxio untuk operasional usaha lokal maupun instansi.',
    coverage: 'Passo, Baguala & Armada Usaha Maluku',
    services: ['Pengadaan Fleet Usaha', 'Konsultasi Karoseri & Niaga'],
    tag: 'Fleet & Niaga',
    image: '/assets/sales/sales-03.jpg',
    focusModels: ['Gran Max Pick Up', 'Gran Max Minibus', 'Luxio'],
    languages: 'Indonesia, Melayu Ambon',
    responseNote: 'Senin - Sabtu (Jam WIT)',
    phone: '[Isi Nomor Asli]'
  },
  {
    id: 'sales-4',
    index: '04',
    tier: 3,
    tierLabel: 'Konsultan Penjualan',
    sampleLabel: 'Slot Contoh',
    name: '[Contoh] Konsultan 04',
    initials: 'K4',
    role: 'Sales Executive',
    area: 'Pendampingan pembelian mobil pertama, taksiran tukar tambah unit lama, dan penjadwalan test drive di Passo.',
    coverage: 'Passo, Poka, Rumah Tiga & Teluk Ambon',
    services: ['Tukar Tambah Unit Lama', 'Jadwal Test Drive Passo'],
    tag: 'Tukar Tambah',
    image: '/assets/sales/sales-06.jpg',
    focusModels: ['All New Ayla', 'New Sirion', 'New Sigra'],
    languages: 'Indonesia, Melayu Ambon',
    responseNote: 'Senin - Sabtu (Jam WIT)',
    phone: '[Isi Nomor Asli]'
  }
];

export const ARTICLES = [
  {
    slug: 'persiapan-servis-berkala-bengkel-resmi',
    date: '27 Desember 2026',
    category: 'Panduan Servis',
    image: '/assets/sections/parts-workshop-macro.jpg',
    title: 'Tips Agar Servis Berkala Daihatsu di Passo Berjalan Lebih Cepat dan Tepat',
    excerpt: 'Checklist sederhana sebelum membawa kendaraan Anda ke bengkel resmi Daihatsu Ambon supaya teknisi langsung menangani titik yang dibutuhkan.',
    body: `
      <p>Merawat mobil sesuai interval kilometer membantu menjaga performa mesin, efisiensi bahan bakar, dan nilai jual kembali kendaraan Anda. Sebelum berkunjung ke bengkel resmi PT Kharisma Sentosa Daihatsu di kawasan Passo, Ambon, siapkan tiga hal berikut:</p>
      <ol>
        <li><strong>Catat gejala berkendara sejak awal.</strong> Perhatikan jika ada bunyi di bagian kaki-kaki saat melewati jalan berlubang, hembusan AC yang mulai berkurang, atau getaran halus ketika mengerem. Catatan singkat ini memudahkan kepala mekanik melakukan diagnosa tanpa menebak-nebak.</li>
        <li><strong>Sertakan buku servis dan riwayat penggantian komponen.</strong> Dengan riwayat yang jelas, tim servis bisa segera memetakan komponen fast-moving seperti oli mesin, filter oli, filter udara, dan kampas rem mana yang memang perlu diganti.</li>
        <li><strong>Ambil jadwal kedatangan lebih dulu.</strong> Anda dapat memesan slot kedatangan Senin sampai Sabtu (waktu WIT) melalui halaman <a href="/servis.html" style="color:var(--accent); font-weight:700;">Booking Servis Bengkel</a> atau menghubungi kantor kami di (0911) 3682299 untuk menghindari antrean panjang.</li>
      </ol>
      <p><em>Catatan: Seluruh artikel panduan dapat disesuaikan dan ditambah secara berkala melalui Dashboard WordPress dealer.</em></p>
    `
  },
  {
    slug: 'pertimbangan-memilih-mobil-keluarga-ambon',
    date: '20 Desember 2026',
    category: 'Tips Pembelian',
    image: '/assets/sections/promo-finance-brochure.jpg',
    title: 'Memilih Sigra, All New Xenia, atau Terios untuk Jalanan Ambon & Maluku',
    excerpt: 'Membandingkan kapasitas kabin, ground clearance, dan karakter mesin tiga mobil keluarga favorit Daihatsu agar sesuai rute harian Anda.',
    body: `
      <p>Setiap keluarga di Ambon memiliki kebutuhan rute dan kapasitas yang berbeda. Agar tidak salah pilih sebelum menentukan uang muka atau memesan test drive, bandingkan karakter ketiganya:</p>
      <ul>
        <li><strong>New Sigra (7 Penumpang):</strong> Cocok untuk keluarga muda dan penggunaan dalam kota. Dimensinya ringkas dengan pilihan mesin 1.0L maupun 1.2L yang ekonomis untuk antar-jemput sekolah dan kantor.</li>
        <li><strong>All New Xenia (7 Penumpang):</strong> Menawarkan ruang kaki dan bagasi yang lebih luas untuk perjalanan akhir pekan sekeluarga, lengkap dengan opsi mesin 1.3L dan 1.5L serta transmisi CVT yang halus.</li>
        <li><strong>New Terios (7 Penumpang):</strong> Memadukan daya angkut 7 penumpang dengan postur SUV tinggi, ideal bagi Anda yang sering melewati jalanan pesisir, genangan hujan, atau kontur menanjak di luar pusat kota.</li>
      </ul>
      <p>Masih ragu di antara dua model? Coba fitur <a href="/katalog.html#bandingkan" style="color:var(--accent); font-weight:700;">Bandingkan 2 Unit</a> di Katalog Mobil atau jadwalkan konsultasi langsung di halaman <a href="/tim-sales.html" style="color:var(--accent); font-weight:700;">Tim Sales Ambon</a>.</p>
    `
  },
  {
    slug: 'mengenal-layanan-3s-daihatsu-passo',
    date: '14 Desember 2026',
    category: 'Info Dealer',
    image: '/assets/sections/fleet-niaga-logistics.jpg',
    title: 'Layanan 3S & Armada Niaga Gran Max di PT Kharisma Sentosa Ambon',
    excerpt: 'Mengurus pembelian unit pribadi maupun armada usaha, perawatan berkala, hingga suku cadang asli Daihatsu dalam satu lokasi di Passo.',
    body: `
      <p>Kehadiran fasilitas terpadu <strong>3S (Sales, Service, Spare Parts)</strong> di Jl. Laksdya Leo Wattimena, Passo, Kecamatan Baguala memudahkan pemilik mobil pribadi maupun pelaku usaha di Ambon untuk mengurus seluruh kebutuhan kendaraan dalam satu alamat:</p>
      <ul>
        <li><strong>Sales (Penjualan Ritel &amp; Niaga):</strong> Melayani konsultasi pembelian tunai, pembiayaan kredit, tukar tambah unit lama, hingga pengadaan armada niaga seperti Gran Max Pick Up, Minibus, dan Luxio bagi bisnis distribusi maupun instansi.</li>
        <li><strong>Service (Bengkel Resmi):</strong> Penanganan servis berkala, perawatan AC, sistem rem, hingga diagnosa kelistrikan dan mesin oleh teknisi terlatih sesuai standar Daihatsu.</li>
        <li><strong>Spare Parts (Suku Cadang Asli):</strong> Pemesanan komponen asli yang presisi sesuai model dan tahun produksi kendaraan Anda.</li>
      </ul>
      <p>Cek jam operasional WIT dan peta rute menuju showroom kami di halaman <a href="/lokasi.html" style="color:var(--accent); font-weight:700;">Lokasi Showroom Passo</a>.</p>
    `
  },
  {
    slug: 'checklist-dokumen-kredit-mobil-daihatsu-ambon',
    date: '08 Desember 2026',
    category: 'Panduan Kredit',
    image: '/assets/sections/leasing-desk-brochure.jpg',
    title: 'Syarat Dokumen Pengajuan Kredit Mobil Daihatsu di Ambon agar Cepat Disetujui',
    excerpt: 'Daftar kelengkapan berkas untuk pemohon perorangan maupun pelaku usaha sebelum mengajukan simulasi DP dan cicilan melalui leasing.',
    body: `
      <p>Proses pengajuan kredit mobil baru umumnya berlangsung jauh lebih cepat apabila berkas dasar sudah lengkap sebelum tim survei leasing melakukan verifikasi. Berikut daftar dokumen yang perlu disiapkan:</p>
      <ul>
        <li><strong>Pemohon Perorangan / Karyawan:</strong> KTP pemohon (serta KTP pasangan bila sudah menikah), Kartu Keluarga, NPWP, bukti domisili atau rekening listrik/PBB, serta slip gaji 3 bulan terakhir atau surat keterangan penghasilan.</li>
        <li><strong>Pemohon Wiraswasta / Pemilik Usaha:</strong> KTP pemohon &amp; pasangan, Kartu Keluarga, NPWP, mutasi rekening koran 3 bulan terakhir, serta dokumen legalitas usaha (NIB / SKU / SIUP) sesuai ketentuan lembaga pembiayaan.</li>
        <li><strong>Menentukan Gambaran DP &amp; Tenor:</strong> Anda bisa menghitung estimasi awal angsuran bulanan memakai halaman <a href="/simulasi.html" style="color:var(--accent); font-weight:700;">Simulasi Kredit</a>, lalu mengonfirmasi harga OTR Ambon final bersama konsultan sales kami.</li>
      </ul>
      <p><em>Catatan: Ketentuan uang muka minimum, besaran suku bunga, dan persyaratan khusus mengikuti verifikasi resmi lembaga pembiayaan rekanan dealer.</em></p>
    `
  }
];

export const FAQS = [
  {
    id: 1,
    question: 'Di mana alamat showroom & bengkel Daihatsu Kharisma Sentosa Ambon?',
    answer: 'Berlokasi di Jl. Laksdya Leo Wattimena, Kelurahan Passo, Kecamatan Baguala, Kota Ambon, Maluku 97232 (satu lokasi terpadu untuk penjualan, bengkel, dan suku cadang).',
    keywords: ['alamat', 'lokasi', 'showroom', 'passo', 'baguala', 'maps', 'dimana'],
    suggested: true
  },
  {
    id: 2,
    question: 'Kapan jam buka showroom dan bengkel resmi Ambon?',
    answer: 'Buka Senin sampai Jumat pukul 08.00 - 16.30 WIT, dan Sabtu pukul 08.00 - 12.00 WIT. Tutup pada hari Minggu dan libur nasional.',
    keywords: ['jam buka', 'operasional', 'tutup', 'sabtu', 'minggu', 'wit', 'jadwal'],
    suggested: true
  },
  {
    id: 3,
    question: 'Bagaimana cara cek harga OTR Ambon dan promo terbaru?',
    answer: 'Harga di katalog merupakan estimasi awal. Pilih model yang Anda minati di Katalog Mobil, lalu hubungi tim sales kami atau kantor (0911) 3682299 untuk rincian OTR Ambon, diskon, dan ketersediaan warna.',
    keywords: ['harga', 'otr', 'pricelist', 'biaya', 'promo', 'diskon'],
    suggested: true
  },
  {
    id: 4,
    question: 'Apa syarat dokumen kredit mobil baru dan bisa DP berapa?',
    answer: 'Syarat umum meliputi KTP pemohon/pasangan, KK, NPWP, bukti tempat tinggal, serta bukti penghasilan atau rekening koran usaha. Anda bisa mengatur simulasi DP mulai 20% dan tenor 12-60 bulan di menu Simulasi Kredit.',
    keywords: ['kredit', 'cicilan', 'dp', 'uang muka', 'tenor', 'syarat kredit', 'simulasi'],
    suggested: true
  },
  {
    id: 5,
    question: 'Bagaimana cara booking jadwal servis atau cek suku cadang?',
    answer: 'Gunakan formulir online di halaman Servis & Bengkel pada menu Layanan untuk memilih tanggal dan jam kedatangan (WIT), atau telepon langsung ke (0911) 3682299.',
    keywords: ['servis', 'service', 'bengkel', 'booking', 'oli', 'perawatan', 'sparepart', 'suku cadang'],
    suggested: true
  },
  {
    id: 6,
    question: 'Apakah melayani test drive dan tukar tambah mobil lama?',
    answer: 'Ya. Anda dapat menjadwalkan test drive di showroom Passo (Senin - Sabtu WIT) serta menaksir tukar tambah mobil lama Anda melalui formulir Hubungi Kami atau Tim Sales.',
    keywords: ['test drive', 'uji coba', 'tukar tambah', 'trade in', 'trade-in', 'mobil lama'],
    suggested: false
  },
  {
    id: 7,
    question: 'Apakah melayani pembelian untuk wilayah Seram & luar Pulau Ambon?',
    answer: 'Tim kami melayani koordinasi pembelian, dokumen STNK/BPKB, dan pengiriman untuk wilayah Kota Ambon, Pulau Seram, serta area Maluku. Hubungi tim sales untuk cek alur wilayah Anda.',
    keywords: ['seram', 'masohi', 'luar pulau', 'luar kota', 'maluku', 'pengiriman', 'kirim', 'stnk', 'bpkb', 'cabang'],
    suggested: false
  },
  {
    id: 8,
    question: 'Apakah tersedia pengadaan armada usaha Gran Max & Luxio?',
    answer: 'Ya, PT Kharisma Sentosa melayani pengadaan armada niaga Gran Max Pick Up, Minibus, dan Luxio untuk usaha maupun instansi. Konsultasi unit usaha dapat dipilih melalui menu Tim Sales.',
    keywords: ['armada', 'fleet', 'niaga', 'perusahaan', 'instansi', 'koperasi', 'usaha', 'karoseri', 'box'],
    suggested: false
  }
];
