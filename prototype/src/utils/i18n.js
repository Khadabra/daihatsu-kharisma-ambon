const STORAGE_KEY = 'ks_lang';

export function getLang() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'en' ? 'en' : 'id';
  } catch {
    return 'id';
  }
}

// Dual-language dictionary covering navigation, mega-menus, drawer, footer, dock, and FAQ chrome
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
    'mega.svcSalesTitle': 'Konsultasi Unit & Harga OTR',
    'mega.svcSalesSub': 'Info harga Ambon & ketersediaan stok Passo',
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
    'footer.phoneLbl': 'Telepon',
    'footer.disclaimer': 'Seluruh informasi harga OTR Ambon, promo berlaku, dan ketersediaan unit mengikuti konfirmasi resmi PT Kharisma Sentosa Daihatsu Ambon.',
    'footer.bottomNote': 'Harga OTR dan promo mengikuti konfirmasi resmi dealer.',
    'dock.loc': 'Lokasi',
    'dock.sales': 'Tim Sales',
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
    'mega.svcSalesTitle': 'Model & Ambon OTR Advice',
    'mega.svcSalesSub': 'Confirm Ambon pricing & Passo unit stock',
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
    'footer.phoneLbl': 'Phone',
    'footer.disclaimer': 'All Ambon OTR prices, active promotions, and unit availability are subject to official confirmation by PT Kharisma Sentosa Daihatsu Ambon.',
    'footer.bottomNote': 'OTR pricing and promotions follow official dealer confirmation.',
    'dock.loc': 'Location',
    'dock.sales': 'Sales Team',
    'dock.svc': 'Service',
    'dock.faq': 'Ask FAQ',
    'faq.heading': 'Daihatsu Ambon FAQ Assistant',
    'faq.placeholder': 'Ask a question, e.g.: xenia price...',
    'faq.send': 'Send question'
  }
};

// Comprehensive Indonesian -> English phrase map covering all static HTML & subpage copy across the site
const PHRASE_MAP_EN = new Map([
  // Navigation, breadcrumbs, common actions
  ['Beranda', 'Home'],
  ['Model Mobil', 'Models'],
  ['Layanan', 'Services'],
  ['Tim Sales', 'Sales Team'],
  ['Tim Sales Ambon', 'Ambon Sales Team'],
  ['Gallery Delivery', 'Delivery Gallery'],
  ['Berita', 'News'],
  ['Berita & Panduan', 'News & Guides'],
  ['Artikel', 'Article'],
  ['Simulasi Kredit', 'Credit Simulator'],
  ['Simulasi', 'Simulation'],
  ['Lokasi Showroom', 'Showroom Location'],
  ['Tentang Kami', 'About Us'],
  ['Hubungi Kami', 'Contact Us'],
  ['Servis & Bengkel', 'Service & Workshop'],
  ['Detail Unit', 'Model Details'],
  ['Kembali ke Berita', 'Back to News'],
  ['Reset Filter', 'Reset Filters'],
  ['Pilih', 'Select'],
  ['Lainnya', 'Other'],
  ['Batal', 'Cancel'],
  ['Lanjut ke WhatsApp', 'Continue to WhatsApp'],
  ['Salin Link', 'Copy Link'],
  ['Salin Tautan', 'Copy Link'],
  ['Salin Alamat', 'Copy Address'],
  ['Salin Hitungan', 'Copy Estimate'],
  ['Bandingkan', 'Compare'],
  ['Baca Artikel Lengkap', 'Read Full Article'],
  ['Baca Artikel', 'Read Article'],
  ['Lihat Semua Berita', 'View All News'],

  // Hero & Homepage
  ['Kenali Rocky Hybrid', 'Explore Rocky Hybrid'],
  ['Dealer Resmi Daihatsu Ambon', 'Official Daihatsu Dealer Ambon'],
  ['Showroom Resmi Passo Ambon.', 'Official Passo Showroom Ambon.'],
  ['Showroom Passo Ambon', 'Passo Ambon Showroom'],
  ['Lineup Resmi Siap Jalan.', 'Official Road-Ready Lineup.'],
  ['Lihat 10 Model', 'View 10 Models'],
  ['Bengkel Resmi & Suku Cadang', 'Official Workshop & Genuine Parts'],
  ['Layanan 3S Passo.', 'Passo 3S Services.'],
  ['Booking Servis', 'Book Service'],
  ['Lineup Showroom Ambon', 'Ambon Showroom Lineup'],
  ['Bengkel Resmi 3S', 'Official 3S Workshop'],
  ['Model Lineup Daihatsu', 'Daihatsu Model Lineup'],
  ['Pilih Daihatsu Sesuai Kebutuhan Anda', 'Choose Daihatsu That Fits Your Journey'],
  ['Mulai dari mobil keluarga harian, SUV rute pesisir Maluku, hingga armada niaga Gran Max. Geser kartu unit atau saring sesuai kategori.', 'From daily family MPVs and Maluku coastal SUVs to Gran Max commercial fleets. Swipe cards or filter by segment.'],
  ['Lihat Katalog 10 Unit', 'Explore All 10 Models'],
  ['Lihat Semua 10 Unit & Bandingkan', 'View All 10 Models & Compare'],
  ['Klik & geser kartu untuk melihat model lain', 'Click & drag cards to browse models'],
  ['Standar Layanan 3S', '3S Service Standard'],
  ['Dari Pembelian hingga Perawatan Berkala', 'From Purchase to Periodic Maintenance'],
  ['Pusat Layanan Terpadu di Satu Lokasi', 'Integrated 3S Facilities Under One Roof'],
  ['Sorotan Tiap Segmen', 'Segment Highlights'],
  ['SOROTAN TIAP SEGMEN', 'SEGMENT HIGHLIGHTS'],
  ['SUV hybrid kompak dengan efisiensi tinggi untuk mobilitas modern di Kota Ambon.', 'Compact hybrid SUV with high efficiency for everyday mobility in Ambon City.'],
  ['Buka Katalog ›', 'Open Catalog ›'],
  ['Tanya Stok ›', 'Check Stock ›'],
  ['Booking Servis ›', 'Book Service ›'],
  ['Penjualan Unit Baru', 'New Vehicle Sales'],
  ['Unit Baru & Armada Usaha', 'New Units & Commercial Fleet'],
  ['Pilihan SUV, MPV keluarga, hatchback modern, hingga armada niaga Gran Max siap memenuhi kebutuhan mobilitas di Ambon dan Maluku.', 'Choose from SUVs, family MPVs, modern hatchbacks, and Gran Max commercial fleets tailored for Ambon and Maluku.'],
  ['HARGA OTR & KONSULTASI RESMI', 'OFFICIAL AMBON OTR & ADVICE'],
  ['Referensi Harga Showroom Passo', 'Passo Showroom Reference Price'],
  ['Kapasitas', 'Capacity'],
  ['Showroom Passo', 'Passo Showroom'],
  ['Katalog 10 Unit', '10-Model Catalog'],
  ['Cek spek & warna', 'Specs & colors'],
  ['Bandingkan Unit', 'Compare Models'],
  ['Komparasi 2 mobil', '2-car comparison'],
  ['Konsultan resmi', 'Official team'],
  ['Bengkel resmi Passo', 'Passo workshop'],
  ['Peta & jam WIT', 'Map & WIT hours'],
  ['Model Resmi', 'Official Models'],
  ['Hari WIT', 'WIT Days'],
  ['Satu Atap untuk Unit, Bengkel & Suku Cadang', 'One Roof for Vehicles, Workshop & Parts'],
  ['Harga OTR Ambon', 'Ambon OTR Pricing'],
  ['Test Drive Passo', 'Passo Test Drive'],
  ['Konsultasi pembelian unit baru, harga OTR Ambon, pengadaan armada Gran Max, hingga janji temu test drive langsung di Ambon.', 'Discuss new-car purchases, Ambon OTR pricing, Gran Max fleet orders, or schedule a test drive right in Ambon.'],
  ['Harga OTR & Stok Warna', 'OTR Pricing & Color Stock'],
  ['Konsultasi pembelian unit baru, harga OTR Ambon, serta jadwal test drive bersama tim sales resmi kami di Showroom Passo.', 'Discuss new vehicle purchases, Ambon OTR pricing, and test drive scheduling with our Passo sales team.'],
  ['Konsultasikan pilihan tipe, ketersediaan warna, serta jadwal test drive langsung bersama tim sales kami.', 'Discuss trim options, color availability, and test drive booking directly with our sales consultants.'],
  ['Konsultasi Harga OTR & Unit', 'Ambon OTR & Model Advice'],
  ['Info OTR, Stok & Jadwal Kunjungan Passo', 'OTR, Stock & Passo Visit Info'],
  ['Tanya Unit', 'Ask Model Info'],
  ['Lineup baru, harga OTR Ambon & test drive.', 'New vehicle lineup, Ambon OTR pricing & test drives.'],
  ['Armada Niaga', 'Commercial Fleet'],
  ['Lihat Katalog', 'View Catalog'],
  ['Serah terima unit', 'Unit handovers'],
  ['Detail & Tanya Harga OTR', 'Details & Ambon OTR'],
  ['Mesin', 'Engine'],
  ['10 Model Resmi · Passenger & Niaga', '10 Official Models · Passenger & Commercial'],
  ['Sesuai unit penumpang keluarga atau armada niaga', 'Matches family passenger or commercial fleet needs'],
  ['Diskusikan harga OTR Ambon, ketersediaan warna, test drive unit, hingga pengadaan armada niaga Gran Max bersama tim kami di Passo.', 'Discuss Ambon OTR pricing, color availability, test drives, or Gran Max commercial fleet procurement with our Passo team.'],
  ['Datang langsung untuk melihat unit display, mencoba kenyamanan kabin, serta berkonsultasi mengenai harga OTR Ambon, jadwal test drive, atau servis berkala.', 'Visit us to inspect display units, experience cabin comfort, and consult on Ambon OTR pricing, test drive booking, or periodic servicing.'],
  ['Pilih keperluan', 'Select inquiry topic'],
  ['SIMULASI ANGSURAN CEPAT', 'QUICK INSTALLMENT SIMULATOR'],
  ['Estimasi Angsuran Bulanan', 'Estimated Monthly Installment'],
  ['Tenor 60 Bln', '60-Mo Tenor'],
  ['Ilustrasi 6,5%/thn*', '6.5%/yr flat illustration*'],
  ['Simulasi Lengkap & Trade-In', 'Full Simulator & Trade-In'],
  ['Bengkel Resmi Passo', 'Passo Official Workshop'],
  ['Interval km, oli mesin, rem, aki, & AC.', 'Service intervals, engine oil, brakes, battery & A/C.'],
  ['Suku Cadang Asli', 'Genuine Parts'],
  ['Cek stok komponen via (0911) 3682299.', 'Check parts stock via (0911) 3682299.'],
  ['Kunjungi Showroom', 'Visit Showroom'],
  ['Senin - Jumat 08.00 - 16.30 · Sabtu 08.00 - 12.00', 'Monday - Friday 08:00 - 16:30 · Saturday 08:00 - 12:00'],
  ['Detail Lokasi & Jam Buka', 'Location & Hours Details'],
  ['Simulasi Kredit & Tukar Tambah', 'Credit Simulation & Trade-In'],
  ['Bengkel Resmi & Suku Cadang Asli', 'Official Workshop & Genuine Parts'],
  ['Konsultasi Sales & Test Drive', 'Sales Consultation & Test Drive'],
  ['Hitung Cicilan Sekarang', 'Calculate Monthly Payment'],
  ['Jadwalkan Servis', 'Schedule Service'],
  ['Hubungi Tim Sales', 'Contact Sales Team'],
  ['Buka Simulasi Kredit', 'Open Credit Simulator'],
  ['Cek Lokasi Passo', 'Check Passo Location'],
  ['Kabar & Panduan Otomotif Ambon', 'Ambon Automotive News & Guides'],
  ['Artikel Pemilik & Tips Pembelian', 'Owner Guides & Buying Tips'],

  // Catalog & Filters
  ['Katalog Mobil', 'Vehicle Catalog'],
  ['Katalog 10 Unit Daihatsu Ambon', 'Ambon Daihatsu 10-Model Catalog'],
  ['Semua Unit', 'All Models'],
  ['Pilih Varian', 'Select Variant'],
  ['Dimensi & Detail HD', 'Dimensions & Studio Details'],
  ['Tim Konsultan Sales Ambon', 'Ambon Sales Consultants'],
  ['Kantor: (0911) 3682299', 'Office: (0911) 3682299'],
  ['Hitung Kredit', 'Credit Calc'],
  ['Layanan Konsultasi dari Showroom Passo', 'Consultation Services from Passo Showroom'],
  ['Semua (10)', 'All (10)'],
  ['Semua (6)', 'All (6)'],
  ['Semua', 'All'],
  ['Niaga', 'Commercial'],
  ['10 Unit', '10 Models'],
  ['Otomatis / CVT', 'Automatic / CVT'],
  ['5 Kursi', '5 Seats'],
  ['7+ Kursi', '7+ Seats'],
  ['Model tidak ditemukan', 'No matching models found'],
  ['Coba ubah filter kategori, transmisi, kapasitas kursi, atau kata pencarian Anda.', 'Try adjusting the category, transmission, seating capacity, or search keyword.'],
  ['Perbandingan Visual', 'Visual Comparison'],
  ['Bandingkan 2 Unit Daihatsu Berdampingan', 'Compare 2 Daihatsu Models Side by Side'],
  ['Komparasi 2 mobil', '2-Car Comparison'],
  ['Kapasitas:', 'Capacity:'],
  ['Transmisi:', 'Transmission:'],
  ['*Harga estimasi referensi awal. Daftar harga OTR Ambon resmi, program promo berlaku, dan ketersediaan unit dikonfirmasi langsung melalui tim sales PT Kharisma Sentosa.', '*Starting reference prices only. Official Ambon OTR pricing, active promotions, and stock availability are confirmed via PT Kharisma Sentosa sales.'],

  // Detail Mobil
  ['Konfigurasi Awal', 'Initial Configuration'],
  ['Pilih Varian & Simulasi Cepat', 'Select Variant & Quick Estimate'],
  ['Harga Referensi', 'Reference Price'],
  ['Spesifikasi Teknis', 'Technical Specifications'],
  ['Dimensi & Inspeksi Detail HD', 'Dimensions & Interior / Exterior Studio'],
  ['Model Lainnya', 'Related Models'],
  ['Lihat Model Daihatsu Lainnya', 'Explore Other Daihatsu Models'],
  ['*Harga yang tercantum merupakan estimasi referensi awal. Daftar harga OTR Ambon resmi, program promo berlaku, dan ketersediaan warna dikonfirmasi langsung oleh tim sales PT Kharisma Sentosa.', '*Listed prices are starting reference figures. Final Ambon OTR prices, active promos, and color availability are confirmed directly with our Passo sales team.'],

  // Gallery Delivery & Tim Sales
  ['Gallery Delivery · Passo, Ambon', 'Delivery Gallery · Passo, Ambon'],
  ['Gallery Delivery Ambon', 'Ambon Delivery Gallery'],
  ['Showroom Resmi 3S Passo', 'Official 3S Passo Showroom'],
  ['Dokumentasi serah terima unit keluarga & mitra usaha Maluku', 'Customer & business fleet handover documentation across Maluku'],
  ['Momen serah terima unit baru Daihatsu bersama keluarga dan mitra usaha di Showroom Resmi Passo, Kecamatan Baguala, Ambon.', 'Memorable new Daihatsu handover moments with families and business partners at our official Passo Showroom, Ambon.'],
  ['Temui Tim Sales Passo', 'Meet Passo Sales Team'],
  ['*Menampilkan foto ilustrasi dokumentasi sementara (dummy). Foto serah terima pelanggan asli diperbarui berkala melalui admin dealer.', '*Displaying temporary illustrative handover photos (dummy). Verified customer handover photos are updated periodically by the dealer admin.'],
  ['Siap Jadwalkan Serah Terima Unit Anda?', 'Ready to Schedule Your Unit Handover?'],
  ['Konsultasikan pilihan tipe, ketersediaan warna, hingga skema kredit terbaik langsung bersama tim sales kami.', 'Discuss trim options, color availability, and tailored financing directly with our sales consultants.'],
  ['8 Sales Konsultan', '8 Sales Consultants'],
  ['Melayani seluruh lini penumpang & niaga Daihatsu di Ambon dan Maluku', 'Serving all Daihatsu passenger & commercial models across Ambon and Maluku'],
  ['Showroom Passo, Ambon', 'Passo Showroom, Ambon'],
  ['Sales Konsultan', 'Sales Consultant'],
  ['Hubungi', 'Contact'],
  ['Hubungi Tim Sales Daihatsu Ambon', 'Contact Daihatsu Ambon Sales Team'],
  ['Diskusikan pembelian tunai, kredit keluarga, hingga armada niaga bersama sales konsultan kami di Showroom Passo.', 'Discuss cash purchases, family financing, or commercial fleet inquiries directly with our Passo consultants.'],
  ['Klik tombol Hubungi pada kartu konsultan untuk konfirmasi lanjut ke WhatsApp konsultan sales resmi kami.', 'Click Contact on any consultant card to confirm and continue via WhatsApp with our sales consultant.'],
  ['Terakhir Dilihat', 'Last Viewed'],
  ['Jadwalkan Kunjungan Showroom', 'Schedule Showroom Visit'],
  ['1 Showroom Resmi 3S · Passo', '1 Official 3S Showroom · Passo'],
  ['1 Showroom Resmi 3S · Passo, Ambon', '1 Official 3S Showroom · Passo, Ambon'],
  ['Pusat Layanan Resmi · Passo, Ambon', 'Official Service Center · Passo, Ambon'],
  ['Konsultasi Pembelian & Pendampingan Wilayah', 'Purchase Consultation & Regional Coverage'],
  ['Transaksi terpusat di Showroom Resmi Passo dengan pendampingan area Kota Ambon, Seram, & Lease.', 'Transactions are centralized at our official Passo Showroom serving Ambon City, Seram, & Lease Islands.'],
  ['Siap Konsultasi Unit Pilihan Anda?', 'Ready to Discuss Your Chosen Daihatsu?'],
  ['Diskusikan harga OTR Ambon, simulasi uang muka & cicilan, taksasi tukar tambah unit lama, hingga pengadaan armada niaga Gran Max bersama tim kami di Passo.', 'Discuss Ambon OTR pricing, down payment & monthly installments, trade-in appraisals, or Gran Max fleet inquiries with our Passo team.'],

  // Simulasi Kredit
  ['Pembiayaan', 'Financing'],
  ['Simulasi Kredit & Tukar Tambah', 'Credit Simulation & Trade-In'],
  ['Rancang uang muka dan angsuran bulanan sesuai anggaran keluarga atau usaha, lengkap dengan pendampingan taksasi tukar tambah mobil lama Anda.', 'Plan your down payment and monthly budget for family or business vehicles, complete with trade-in appraisal assistance.'],
  ['1. Pilih Model & Atur Simulasi', '1. Choose Model & Adjust Terms'],
  ['Model Lineup Daihatsu', 'Daihatsu Model'],
  ['Uang Muka (DP)', 'Down Payment (DP)'],
  ['Geser persentase DP', 'Slide DP percentage'],
  ['Tenor Cicilan', 'Installment Tenor'],
  ['12 bln', '12 mos'],
  ['24 bln', '24 mos'],
  ['36 bln', '36 mos'],
  ['48 bln', '48 mos'],
  ['60 bln', '60 mos'],
  ['Saya ingin menukar tambah mobil lama', 'I want to trade in my existing vehicle'],
  ['Estimasi nilai unit lama', 'Estimated trade-in value'],
  ['Geser estimasi nilai tukar tambah', 'Slide trade-in value estimate'],
  ['*Simulasi indikatif bunga flat 6,5% per tahun. Hitungan resmi leasing mengikuti verifikasi unit & OTR Ambon.', '*Indicative estimate using 6.5% p.a. flat rate. Final leasing quotes follow unit & Ambon OTR verification.'],
  ['Referensi Awal', 'Reference Price'],
  ['60 Bulan', '60 Months'],
  ['Pokok', 'Principal'],
  ['Bunga', 'Interest'],
  ['Pokok Pinjaman', 'Loan Principal'],
  ['Minta Hitungan Resmi Sales', 'Request Official Sales Quote'],
  ['Dokumen Dasar', 'Required Documents'],
  ['Syarat Pengajuan Kredit Umum', 'General Financing Requirements'],
  ['Identitas', 'Identity'],
  ['KTP & KK', 'ID Card (KTP) & Family Card'],
  ['Pemohon & pasangan', 'Applicant & spouse'],
  ['NPWP', 'Tax ID (NPWP)'],
  ['Pribadi / badan usaha', 'Personal / business entity'],
  ['Bukti Domisili', 'Proof of Residence'],
  ['PBB / rekening listrik', 'Property tax / utility bill'],
  ['Bukti Penghasilan', 'Income Proof'],
  ['Slip gaji / mutasi 3 bln', '3-mo payslip / bank statement'],
  ['*Ilustrasi bunga flat 6,5%/thn. Hitungan final mengikuti leasing & OTR Ambon.', '*6.5%/yr flat rate illustration. Final terms follow leasing partner & Ambon OTR.'],

  // Servis & Bengkel
  ['Purna Jual', 'After-Sales'],
  ['Bengkel Resmi & Suku Cadang', 'Official Workshop & Genuine Parts'],
  ['Jaga performa mesin, rem, dan kaki-kaki tetap prima bersama teknisi bengkel resmi Passo menggunakan komponen asli Daihatsu sesuai tipe kendaraan.', 'Keep your engine, brakes, and suspension performing reliably with certified Passo technicians and genuine Daihatsu parts.'],
  ['Booking Jadwal Bengkel', 'Book Workshop Appointment'],
  ['Pilih hari Senin - Sabtu sesuai jam operasional WIT untuk menghindari antrean di bengkel.', 'Pick a Monday - Saturday slot matching WIT workshop hours to skip queues.'],
  ['Nama Lengkap *', 'Full Name *'],
  ['WhatsApp / Telepon *', 'WhatsApp / Phone *'],
  ['Unit & Tahun *', 'Vehicle Model & Year *'],
  ['Tanggal Kunjungan *', 'Preferred Date *'],
  ['Jenis Layanan', 'Service Type'],
  ['Servis Berkala', 'Periodic Maintenance'],
  ['Ganti Oli', 'Oil Change'],
  ['Cek AC / Rem', 'A/C & Brake Check'],
  ['Diagnosa & Perbaikan', 'Diagnostics & Repair'],
  ['Keluhan Ringan (opsional)', 'Brief Notes (optional)'],
  ['Buat Ringkasan Booking', 'Generate Booking Summary'],
  ['Bengkel Resmi Passo, Ambon', 'Passo Official Workshop, Ambon'],
  ['Jam WIT', 'WIT Hours'],
  ['Perawatan berkala & diagnosa di bengkel resmi Passo.', 'Periodic maintenance & diagnostics at our Passo workshop.'],
  ['Cek stok komponen Daihatsu di Passo', 'Check Daihatsu parts availability in Passo'],
  ['Senin - Jumat', 'Monday - Friday'],
  ['Sabtu', 'Saturday'],
  ['Minggu & Libur', 'Sundays & Holidays'],
  ['Tutup', 'Closed'],
  ['Telepon (0911) 3682299', 'Call (0911) 3682299'],

  // Berita & Artikel
  ['Artikel & Panduan Daihatsu Ambon', 'Daihatsu Ambon Articles & Guides'],
  ['Panduan memilih mobil sesuai rute Maluku, persiapan servis berkala di Passo, dan tips pembiayaan kredit.', 'Guides for choosing vehicles for Maluku roads, workshop maintenance prep, and financing tips.'],
  ['Semua Artikel', 'All Articles'],
  ['Semua Berita', 'All News'],
  ['Panduan Servis', 'Service Guide'],
  ['Tips Pembelian', 'Buying Tips'],
  ['Info Dealer', 'Dealer Info'],
  ['Panduan Kredit', 'Credit Guide'],
  ['Artikel tidak ditemukan', 'No articles found'],
  ['Pilih kategori lain atau hapus kata pencarian.', 'Choose another category or clear your search query.'],
  ['Artikel Lainnya', 'Related Articles'],
  ['Lihat semua unit', 'View all models'],

  // Lokasi & Tentang
  ['Showroom & Pusat Layanan Resmi Passo', 'Official Passo Showroom & Service Center'],
  ['Showroom & Bengkel Daihatsu Passo Ambon', 'Daihatsu Passo Ambon Showroom & Workshop'],
  ['Kredit & Tukar Tambah', 'Financing & Trade-In'],
  ['Simulasi DP & Jemput Berkas Kota Ambon', 'DP Simulation & Document Pickup in Ambon'],
  ['Pengadaan Armada Niaga', 'Commercial Fleet Procurement'],
  ['Gran Max Pick Up, Minibus & Luxio', 'Gran Max Pick Up, Minibus & Luxio'],
  ['Pilih Konsultan', 'Choose Consultant'],
  ['Sesuai jabatan, kredit keluarga, atau armada niaga', 'Matches family financing, retail, or commercial fleet needs'],
  ['Konfirmasi OTR Ambon', 'Confirm Ambon OTR'],
  ['Rincian harga terbaru, promo & ketersediaan warna', 'Latest pricing breakdown, active promos & color availability'],
  ['Jadwalkan uji coba atau serah terima unit', 'Schedule test drive or showroom unit handover'],
  ['Satu-satunya Pusat 3S Resmi Kami', 'Our Official 3S Center'],
  ['Alamat Resmi', 'Official Address'],
  ['Telepon', 'Phone'],
  ['Jam Operasional (WIT)', 'Operating Hours (WIT)'],
  ['Hari WIT', 'WIT Day'],
  ['Peta & Petunjuk Arah', 'Map & Directions'],
  ['Petunjuk Arah Google Maps', 'Get Google Maps Directions'],
  ['Tanya Sales & Booking Servis', 'Ask Sales & Book Service'],
  ['Layanan Cepat', 'Quick Actions'],
  ['Lihat Lokasi Showroom', 'View Showroom Location'],
  ['Berita & Panduan', 'News & Guides'],
  ['Baguala, Kota Ambon', 'Baguala, Ambon City'],
  ['Dealer Resmi', 'Official Dealer'],
  ['Tentang PT Kharisma Sentosa Daihatsu Ambon', 'About PT Kharisma Sentosa Daihatsu Ambon'],
  ['Identitas Resmi', 'Official Identity'],
  ['Satu Pusat 3S untuk Kota Ambon & Maluku', 'One Integrated 3S Hub for Ambon & Maluku'],
  ['PT Kharisma Sentosa mengelola penjualan unit baru Daihatsu, perawatan berkala di bengkel resmi, serta ketersediaan suku cadang asli di satu kawasan terpadu Passo.', 'PT Kharisma Sentosa operates new Daihatsu vehicle sales, certified periodic workshop maintenance, and genuine spare parts under one integrated Passo facility.'],
  ['SHOWROOM 3S PASSO', 'PASSO 3S SHOWROOM'],
  ['Jl. Laksdya Leo Wattimena, Kec. Baguala, Ambon', 'Jl. Laksdya Leo Wattimena, Baguala, Ambon'],
  ['10 Model · 8 Konsultan', '10 Models · 8 Consultants'],
  ['Pilihan 10 model Daihatsu mulai dari LCGC, MPV keluarga, SUV hingga armada niaga Gran Max dengan pendampingan 8 sales konsultan resmi.', 'Choose from 10 official Daihatsu models across LCGC, family MPV, SUV, and Gran Max commercial fleets guided by 8 official sales consultants.'],
  ['Buka Katalog Unit ›', 'Explore Model Catalog ›'],
  ['Bengkel Resmi & Perawatan', 'Official Workshop & Service'],
  ['Senin - Sabtu WIT', 'Mon - Sat WIT'],
  ['Fasilitas servis berkala, pengecekan rem, kaki-kaki, dan diagnosa elektronik langsung oleh teknisi bersertifikat Daihatsu di Passo.', 'Periodic maintenance, brake and suspension checks, and electronic diagnostics handled directly by certified Daihatsu technicians in Passo.'],
  ['Booking Jadwal Bengkel ›', 'Book Workshop Slot ›'],
  ['Suku Cadang Asli', 'Genuine Spare Parts'],
  ['Komponen Resmi Daihatsu', 'Genuine Daihatsu Parts'],
  ['Pemesanan komponen orisinal Daihatsu sesuai model, varian mesin, dan tahun perakitan untuk menjaga keawetan kendaraan jangka panjang.', 'Genuine Daihatsu OEM component ordering matched accurately to your vehicle model, engine variant, and production year.'],
  ['Cek Ketersediaan Stok ›', 'Check Parts Stock ›'],
  ['Cakupan Operasional', 'Operational Reach'],
  ['Terpusat di Passo, Melayani Pulau Ambon hingga Seram & Lease', 'Based in Passo, Serving Ambon Island through Seram & Lease'],
  ['Penyerahan unit dan pengurusan dokumen kendaraan dijalankan terkoordinasi di showroom resmi Passo agar pembeli dari dalam kota maupun luar pulau menerima unit secara tepat.', 'Vehicle handover and registration administration are coordinated directly at our official Passo showroom for buyers across Ambon City and surrounding islands.'],
  ['Area Dalam Kota', 'Ambon City Area'],
  ['Sirimau, Nusaniwe, Baguala & Teluk Ambon', 'Sirimau, Nusaniwe, Baguala & Teluk Ambon'],
  ['Antar Pulau Maluku', 'Outer Maluku Islands'],
  ['Seram, Haruku, Saparua & Nusa Laut (serah terima di Passo)', 'Seram, Haruku, Saparua & Nusa Laut (handover in Passo)'],
  ['Identitas & Jam WIT', 'Identity & WIT Hours'],
  ['08.00 - 16.30 WIT', '08:00 - 16:30 WIT'],
  ['08.00 - 12.00 WIT', '08:00 - 12:00 WIT'],
  ['Tim Konsultan Passo', 'Passo Consultant Team'],
  ['Konsultasi Langsung atau Jadwalkan Kunjungan', 'Direct Consultation or Showroom Visit'],
  ['Temui tim konsultan penjualan resmi kami untuk perbandingan unit, ketersediaan warna, dan jadwal test drive di Showroom Passo.', 'Meet our official sales consultants for model comparisons, color stock updates, and scheduled test drives at Passo Showroom.'],
  ['Kenali Tim Sales Passo', 'Meet Passo Sales Team'],
  ['Hubungi Showroom', 'Contact Showroom'],
  ['Penjualan unit baru, perawatan bengkel resmi, dan ketersediaan suku cadang asli terintegrasi di kawasan Passo.', 'New car sales, official workshop maintenance, and genuine spare parts integrated in Passo, Ambon.'],
  ['Sejarah resmi perusahaan dan foto showroom asli akan ditambahkan setelah konfirmasi pihak dealer.', 'Official company history and authentic showroom photography will be added upon dealer confirmation.'],
  ['Pusat Daihatsu Ambon', 'Ambon Daihatsu Center'],
  ['Kunjungan Showroom Passo', 'Visit Passo Showroom'],
  ['Datang langsung untuk melihat unit display, mencoba kenyamanan kabin, serta berkonsultasi mengenai harga OTR Ambon, cicilan, atau servis berkala.', 'Visit us to inspect display cars, check cabin comfort, and consult on Ambon OTR pricing, installments, or periodic servicing.'],
  ['Sales, Service & Spare Parts', 'Sales, Service & Spare Parts'],
  ['Konsultasi lineup, kredit & test drive', 'Lineup, financing & test drive consultation'],
  ['Servis berkala & perbaikan umum', 'Periodic maintenance & general repairs'],
  ['Pemesanan suku cadang asli sesuai model dan tahun unit.', 'Genuine OEM parts ordering matched to your model and production year.'],
  ['Pembeli Luar Pulau Ambon', 'Buyers Outside Ambon Island'],
  ['Koordinasi Serah Terima di Passo', 'Handover Coordination in Passo'],
  ['Melayani wilayah Seram & Lease dengan transaksi dan serah terima unit terpusat di Passo.', 'Serving Seram & Lease buyers with centralized transactions and unit handover in Passo.'],
  ['Nama Resmi', 'Legal Entity'],
  ['Alamat', 'Address'],
  ['Cakupan Dealer', 'Service Scope'],

  // Kontak
  ['Konsultasi Langsung', 'Direct Consultation'],
  ['Hubungi PT Kharisma Sentosa', 'Contact PT Kharisma Sentosa'],
  ['Diskusikan pembelian tunai, pengajuan kredit, pengadaan armada Gran Max, hingga janji temu test drive unit pilihan langsung di Ambon.', 'Discuss cash purchases, financing applications, Gran Max fleet orders, or schedule a test drive in Ambon.'],
  ['Kirim Pesan ke Showroom Passo', 'Send a Message to Passo Showroom'],
  ['Pilih keperluan Anda agar tim kami menyiapkan hitungan dan informasi unit secara tepat', 'Choose your inquiry topic so our team prepares accurate pricing and unit information'],
  ['Keperluan', 'Topic'],
  ['Harga / Promo', 'Price / Promo'],
  ['Tukar Tambah (Trade-In)', 'Vehicle Trade-In'],
  ['Armada Gran Max', 'Gran Max Fleet'],
  ['Test Drive di Passo', 'Test Drive in Passo'],
  ['Unit Pilihan (opsional)', 'Preferred Model (optional)'],
  ['Rencana Tanggal Test Drive (Senin - Sabtu)', 'Preferred Test Drive Date (Monday - Saturday)'],
  ['Kendaraan Lama (Merek, Tipe & Tahun)', 'Current Vehicle (Make, Model & Year)'],
  ['Pesan Tambahan', 'Additional Message'],
  ['Kirim Permintaan', 'Submit Inquiry']
]);

// Separate caches so formatted parent tags restore via innerHTML faithfully on EN -> ID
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

  // Walk visible static & heading elements without ever corrupting SVGs or child [data-i18n] nodes
  const textCandidates = root.querySelectorAll(
    'h1, h2, h3, p, a, button, li, dt, dd, th, td, label, span.eyebrow, span.sales-count-pill, span.sales-toolbar-sub, span.vw-drag-hint, .porsche-hero-tag, .btn > span, .btn-porsche-hero > span, .hero-seg-name, .breadcrumbs span, .mega-eyebrow, .regional-tab-copy strong, .regional-tab-copy span, .doc-strip-item > span, .sb-tag, .sb-cell-title, .sb-mini-foot, .sb-mini-sub, .sb-link-row, .sb-kicker-light, .sb-tenor-tag, .sb-readout-cap, .sb-calc-cta > span, .sb-gauge-meta span, .sb-t-chip > span, .sb-micro-label, .sb-slot-badge, .sb-capability-pills span, .sb-card-action-bar > span, .sb-mini-tags span, .sb-glass-tag, .sb-num-lbl, .pano-tag, .pano-spec, .tool-medallion strong, .tool-medallion span, .svc-chip, .svc-title, .svc-desc, .katalog-compare-badge, .sim-side-sub, .vdp-sec-cap, .mini-label, .sim-bar-legend span, .sim-calc-note, .price-footnote, .about-plate-kicker, .about-3s-tag, .about-reach-label'
  );

  textCandidates.forEach((el) => {
    if (
      el.hasAttribute('data-i18n') ||
      el.querySelector('[data-i18n], svg, input, select, textarea') ||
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

  syncLangButtons(lang);
}

let langTransitionTimer = null;

function syncLangButtons(lang) {
  document.querySelectorAll('.lang-switch').forEach((sw) => {
    sw.setAttribute('data-lang-state', lang);
  });
  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    const active = btn.dataset.setLang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

export function setLang(nextLang) {
  const normalized = nextLang === 'en' ? 'en' : 'id';
  const prev = getLang();
  if (prev === normalized) return;

  try {
    localStorage.setItem(STORAGE_KEY, normalized);
  } catch {
    // ignore storage errors
  }

  // Immediately glide the segmented thumb before page copy crossfades
  syncLangButtons(normalized);

  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    applyTranslations(document);
    window.dispatchEvent(new CustomEvent('ks:lang-change', { detail: { lang: normalized } }));
    return;
  }

  if (langTransitionTimer) {
    window.clearTimeout(langTransitionTimer);
    langTransitionTimer = null;
  }

  const root = document.documentElement;
  root.classList.remove('is-lang-entering');
  root.classList.add('is-lang-leaving');

  langTransitionTimer = window.setTimeout(() => {
    applyTranslations(document);
    window.dispatchEvent(new CustomEvent('ks:lang-change', { detail: { lang: normalized } }));
    root.classList.remove('is-lang-leaving');
    root.classList.add('is-lang-entering');
    void root.offsetWidth;
    window.requestAnimationFrame(() => {
      root.classList.remove('is-lang-entering');
    });
    langTransitionTimer = null;
  }, 165);
}
