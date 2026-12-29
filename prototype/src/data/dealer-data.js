export const DEALER = {
  name: 'PT Kharisma Sentosa Daihatsu Ambon',
  shortName: 'Kharisma Sentosa Ambon',
  address: 'Jl. Laksdya Leo Wattimena, Kelurahan Passo, Kecamatan Baguala, Kota Ambon, Maluku 97232',
  phone: '(0911) 3682299',
  phoneHref: 'tel:09113682299',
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
    tagline: 'SUV hybrid kompak dengan efisiensi tinggi untuk mobilitas modern di Kota Ambon.',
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
    tagline: 'SUV 7 penumpang dengan ground clearance tinggi untuk jalur kota dan luar kota di Maluku.',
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
    tagline: 'MPV keluarga serbaguna dengan kabin lapang dan pilihan mesin 1.3L atau 1.5L.',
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
    tagline: 'Mobil keluarga kompak 7 penumpang yang hemat untuk aktivitas harian.',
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
    tagline: 'SUV kompak lincah dengan pilihan mesin 1.2L irit atau 1.0L turbo responsif.',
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
    tagline: 'City hatchback bergaya sporty dengan fitur keselamatan harian yang lengkap.',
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
    tagline: 'Hatchback ringkas, mudah diparkir, dan ekonomis untuk penggunaan dalam kota.',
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
    tagline: 'Kabin pintu geser ekstra lega untuk keluarga besar maupun operasional usaha.',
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
    tagline: 'Kendaraan penumpang niaga dengan daya tampung luas dan perawatan praktis.',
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
    tagline: 'Bak terbuka tangguh untuk distribusi barang, proyek, dan usaha lokal.',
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
    title: 'Persiapan Sebelum Melakukan Servis Berkala di Bengkel Resmi',
    excerpt: 'Beberapa hal sederhana yang perlu disiapkan agar perawatan rutin kendaraan Daihatsu Anda berjalan lebih cepat dan teratur.',
    body: `
      <p>Sebelum membawa kendaraan Daihatsu Anda ke bengkel resmi di kawasan Passo, Ambon, beberapa langkah praktis berikut dapat membantu tim teknisi menangani kendaraan dengan lebih tepat:</p>
      <ol>
        <li><strong>Catat keluhan ringan saat berkendara.</strong> Misalnya bunyi di bagian kaki-kaki, AC terasa kurang dingin, atau getaran saat pengereman.</li>
        <li><strong>Bawa buku servis kendaraan.</strong> Riwayat perawatan berkala memudahkan teknisi mengecek komponen yang sudah atau perlu diganti sesuai interval kilometer.</li>
        <li><strong>Ajukan jadwal kunjungan lebih awal.</strong> Gunakan formulir pada halaman <a href="/servis.html" style="color:var(--accent); font-weight:700;">Servis &amp; Bengkel</a> atau hubungi telepon kantor (0911) 3682299 untuk memastikan ketersediaan slot.</li>
      </ol>
      <p><em>Catatan: Artikel ini adalah konten awal prototype. Seluruh artikel resmi dealer dapat diperbarui langsung melalui Dashboard WordPress.</em></p>
    `
  },
  {
    slug: 'pertimbangan-memilih-mobil-keluarga-ambon',
    date: '20 Desember 2026',
    category: 'Tips Pembelian',
    image: '/assets/sections/promo-finance-brochure.jpg',
    title: 'Pertimbangan Memilih Mobil Keluarga untuk Jalanan Ambon',
    excerpt: 'Membandingkan kapasitas penumpang, efisiensi bahan bakar, dan dimensi saat memilih antara Sigra, Xenia, dan Terios.',
    body: `
      <p>Memilih mobil keluarga sebaiknya disesuaikan dengan rute harian dan jumlah penumpang di rumah:</p>
      <ul>
        <li><strong>New Sigra:</strong> Pilihan kompak 7 penumpang dengan mesin 1.0L dan 1.2L yang ekonomis untuk perjalanan harian dalam kota.</li>
        <li><strong>All New Xenia:</strong> Kabin lebih lapang dengan pilihan mesin 1.3L dan 1.5L serta transmisi manual atau CVT.</li>
        <li><strong>New Terios:</strong> Karakter SUV 7 penumpang dengan posisi berkendara tinggi untuk jalur yang bervariasi di sekitar Ambon dan Maluku.</li>
      </ul>
      <p>Gunakan fitur <strong>Bandingkan 2 Unit</strong> di halaman <a href="/katalog.html" style="color:var(--accent); font-weight:700;">Katalog Mobil</a> untuk melihat perbedaan spesifikasi secara berdampingan.</p>
    `
  },
  {
    slug: 'mengenal-layanan-3s-daihatsu-passo',
    date: '14 Desember 2026',
    category: 'Info Dealer',
    image: '/assets/sections/fleet-niaga-logistics.jpg',
    title: 'Mengenal Layanan 3S di PT Kharisma Sentosa Daihatsu Ambon',
    excerpt: 'Sales, Service, dan Spare Parts dalam satu lokasi di kawasan Passo untuk kemudahan pembelian dan perawatan jangka panjang.',
    body: `
      <p>Konsep layanan <strong>3S (Sales, Service, Spare Parts)</strong> memudahkan pemilik kendaraan Daihatsu mengurus seluruh kebutuhan mobil dalam satu tempat di kawasan Passo, Kecamatan Baguala, Kota Ambon:</p>
      <ul>
        <li><strong>Sales:</strong> Informasi lineup lengkap 10 model Daihatsu, simulasi kredit, tukar tambah, dan jadwal test drive.</li>
        <li><strong>Service:</strong> Bengkel resmi untuk servis berkala dan perbaikan umum sesuai standar pabrikan.</li>
        <li><strong>Spare Parts:</strong> Permintaan suku cadang asli sesuai tipe dan tahun produksi kendaraan.</li>
      </ul>
      <p>Silakan lihat detail alamat dan jam operasional WIT di halaman <a href="/lokasi.html" style="color:var(--accent); font-weight:700;">Lokasi Showroom</a>.</p>
    `
  },
  {
    slug: 'checklist-dokumen-kredit-mobil-daihatsu-ambon',
    date: '08 Desember 2026',
    category: 'Panduan Kredit',
    image: '/assets/sections/leasing-desk-brochure.jpg',
    title: 'Checklist Dokumen Pengajuan Kredit Mobil Baru di Ambon',
    excerpt: 'Rincian dokumen perorangan dan usaha yang umum diminta lembaga pembiayaan agar proses survei kredit berjalan lancar.',
    body: `
      <p>Sebelum mengajukan pembiayaan kredit kendaraan Daihatsu baru melalui mitra leasing di Ambon, siapkan dokumen dasar berikut agar proses verifikasi berjalan lebih cepat:</p>
      <ul>
        <li><strong>Pemohon perorangan:</strong> KTP pemohon (dan pasangan jika menikah), Kartu Keluarga, NPWP, bukti tempat tinggal, serta slip gaji atau bukti penghasilan.</li>
        <li><strong>Pemohon wirausaha atau badan usaha:</strong> KTP pengurus, Kartu Keluarga, NPWP, rekening koran 3 bulan terakhir, serta dokumen legalitas usaha sesuai ketentuan leasing.</li>
        <li><strong>Estimasi awal angsuran:</strong> Gunakan halaman <a href="/simulasi.html" style="color:var(--accent); font-weight:700;">Simulasi Kredit</a> untuk menyiapkan kisaran DP dan tenor sebelum berdiskusi dengan tim sales.</li>
      </ul>
      <p><em>Catatan: Ketentuan dokumen, uang muka, dan suku bunga mengikuti hasil verifikasi resmi lembaga pembiayaan rekanan dealer.</em></p>
    `
  }
];

export const FAQS = [
  {
    id: 1,
    question: 'Di mana alamat showroom Daihatsu Kharisma Sentosa Ambon?',
    answer: 'Showroom berada di kawasan Jl. Laksdya Leo Wattimena, Kelurahan Passo, Kecamatan Baguala, Kota Ambon, Maluku 97232.',
    keywords: ['alamat', 'lokasi', 'showroom', 'passo', 'baguala', 'maps', 'dimana'],
    suggested: true
  },
  {
    id: 2,
    question: 'Kapan jam buka showroom dan bengkel?',
    answer: 'Senin sampai Jumat pukul 08.00 - 16.30 WIT, Sabtu pukul 08.00 - 12.00 WIT. Minggu dan hari libur nasional tutup.',
    keywords: ['jam buka', 'operasional', 'tutup', 'sabtu', 'minggu', 'wit', 'jadwal'],
    suggested: true
  },
  {
    id: 3,
    question: 'Bagaimana cara cek harga OTR Ambon terbaru?',
    answer: 'Harga yang tampil di katalog merupakan estimasi referensi. Pilih unit di halaman Katalog Mobil lalu hubungi tim sales kami untuk daftar harga OTR Ambon dan promo terbaru.',
    keywords: ['harga', 'otr', 'pricelist', 'biaya', 'promo', 'diskon'],
    suggested: true
  },
  {
    id: 4,
    question: 'Apa saja syarat pengajuan kredit mobil baru?',
    answer: 'Dokumen umum meliputi KTP pemohon (dan pasangan jika menikah), Kartu Keluarga, NPWP, bukti tempat tinggal, serta bukti penghasilan. Buka menu Simulasi Kredit untuk gambaran awal angsuran.',
    keywords: ['kredit', 'cicilan', 'dp', 'uang muka', 'tenor', 'syarat kredit', 'simulasi'],
    suggested: true
  },
  {
    id: 5,
    question: 'Bagaimana cara booking servis bengkel resmi?',
    answer: 'Buka halaman Servis & Bengkel pada menu Layanan untuk mengisi formulir booking, atau hubungi telepon kantor (0911) 3682299.',
    keywords: ['servis', 'service', 'bengkel', 'booking', 'oli', 'perawatan'],
    suggested: true
  }
];
