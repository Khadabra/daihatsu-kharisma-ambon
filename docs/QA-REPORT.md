# QA-REPORT.md: Daihatsu Kharisma Sentosa Ambon (WordPress)

Tanggal pengujian: 27 Desember 2026
Lingkungan pengujian: **WordPress Playground CLI (PHP 8.3, WordPress latest, SQLite)** pada `http://127.0.0.1:9400` + pengujian unit Node.js + audit statis PowerShell + uji browser langsung (Chrome DevTools).

> Semua hasil di bawah berasal dari pengujian aktual yang dijalankan di workspace ini. Skor Lighthouse/Core Web Vitals lapangan tidak diukur dan tidak diklaim.

---

## 1. Ringkasan Hasil Pengujian Fungsional

| Area | Metode | Hasil Aktual | Status |
|---|---|---|---|
| Beranda (`/`) | HTTP + Browser | HTTP 200, `fatal=False`, CSS/JS termuat, 1 `<h1>`, 0 console error | PASS |
| Katalog Mobil (`/mobil/`) | HTTP + Browser | HTTP 200, `fatal=False`, 6 unit tampil, 1 `<h1>`, 0 console error | PASS |
| Filter Kategori & Cari (`/mobil/`) | Browser | Tab `SUV` memfilter ke 2 unit (`New Terios`, `Daihatsu Rocky`); pencarian `xenia` di tab `SUV` menampilkan empty state; di `Semua Unit` menampilkan `All New Xenia` | PASS |
| Detail Mobil (`/mobil/daihatsu-xenia/`) | HTTP + Browser | HTTP 200, `fatal=False`, klik `Pilih Tipe` (`1.3 X CVT`) memperbarui label varian terpilih | PASS |
| Tim Sales (`/tim-sales/`) | HTTP + Browser | HTTP 200, `fatal=False`, 3 kartu tampil, 0 console error; urutan heading diperbaiki dari `h1->h3` ke `h1->h2` | PASS |
| Servis & Bengkel (`/servis-bengkel/`) | HTTP + Browser | HTTP 200, `fatal=False`, 1 `<h1>`, 0 console error | PASS |
| Lokasi Dealer (`/lokasi-dealer/`) | HTTP + Browser | HTTP 200, `fatal=False`, 1 `<h1>`, 0 console error; instruksi admin disembunyikan dari pengunjung publik | PASS |
| Berita & Promo (`/berita-promo/`) | HTTP + Browser | HTTP 200, `fatal=False`, 1 `<h1>`, 0 console error; pos default `Hello world!` dihapus di blueprint uji | PASS |
| Detail Artikel (`/panduan-persiapan-servis-berkala-daihatsu/`) | HTTP + Browser | HTTP 200, merender `single.php` (`single-post`), breadcrumb & `<h1>` artikel sesuai, 0 console error | PASS |
| Tentang Kami (`/tentang-kami/`) | HTTP + Browser | HTTP 200, `fatal=False`, 1 `<h1>`, 0 console error | PASS |
| Hubungi Kami (`/hubungi-kami/`) | HTTP + Browser | HTTP 200, `fatal=False`, 1 `<h1>`, 0 console error | PASS |
| Submit Form (Pengunjung / Logged-out) | Browser | `POST /wp-json/kharisma/v1/inquiry` mengembalikan **HTTP 201** + pesan konfirmasi hijau | PASS |
| Submit Form (Admin / Logged-in) | curl + Cookie Jar + `X-WP-Nonce` | `POST /wp-json/kharisma/v1/inquiry` dengan `hasAdminBar=True` mengembalikan **HTTP 201** (`id: 40`) | PASS |
| REST API FAQ (`/wp-json/kharisma/v1/faq`) | Invoke-RestMethod | HTTP 200, 10 FAQ, hanya field publik (`name, phone, whatsapp_url, greeting, contact_url`), `email` tidak bocor, `rawHtmlEntities=False` | PASS |

---

## 2. Pengujian FAQ Chatbot (Unit Test + Live Browser)

- **Unit test pencocokan (Node.js terhadap `assets/js/faq-chatbot.js`):** **11/11 PASS**
  - `empty` -> `empty`
  - `whitespace` -> `empty`
  - `dimana lokasi showroom passo?` -> `match #1`
  - `jam buka sabtu sampai jam berapa?` -> `match #2`
  - `minta daftar harga otr ambon` -> `match #3`
  - `syarat kredit dan dp berapa` -> `match #4`
  - `mau booking servis ganti oli` -> `match #5`
  - `showroom bengkel` -> `ambiguous #1,#5,#2`
  - `resep nasi goreng spesial` -> `no_match`
  - `cuaca jakarta besok hujan` -> `no_match`
  - `asdfghjkl zxcvbnm` -> `no_match`
- **Uji Browser Live (`/`):**
  - Membuka widget `Tanya FAQ` menampilkan 5 chip pertanyaan populer.
  - Submit kosong menampilkan hint validasi `Silakan ketik pertanyaan Anda terlebih dahulu.`
  - Submit `jam buka sabtu` menampilkan jawaban bersih dengan tanda pisah `–` (setelah perbaikan `html_entity_decode()`).
  - Submit `resep nasi goreng` menampilkan fallback jujur + tombol CTA ke halaman Hubungi Kami (otomatis berubah ke tombol WhatsApp Sales setelah nomor WA diisi di Pengaturan Dealer).
  - Menekan `Escape` menutup widget dan mengembalikan fokus ke tombol peluncur.

---

## 3. Pengujian Responsif & Aksesibilitas

Pengujian visual dilakukan pada 5 viewport (`360x740`, `390x844`, `768x1024`, `1024x768`, `1440x900`). Pengukuran angka `scrollWidth <= innerWidth` via JS tidak tersedia karena izin `evaluate_script` dibatasi pada sesi browser ini; seluruh pengecekan overflow dilakukan secara visual melalui screenshot.

- **360x740:** Visual PASS, tidak ada overflow/terpotong.
- **390x844:** Visual PASS; drawer menu mobile terbuka & tertutup dengan `Escape` dan manajemen fokus berjalan baik.
- **768x1024:** Visual PASS, grid berubah rapi ke 2 kolom.
- **1024x768:** Visual PASS, menu desktop muat 1 baris bersama tombol `Hubungi Sales`.
- **1440x900:** Visual PASS, grid 3 kolom seimbang.

### Pengukuran Kontras Warna WCAG AA (Dihitung dari `assets/css/tokens.css`)

- `ink` (`#141619`) di atas `bg` (`#FAF9F7`): **17.23:1** (PASS AA/AAA)
- `ink` (`#141619`) di atas `surface` (`#FFFFFF`): **18.13:1** (PASS AA/AAA)
- `ink-muted` (`#4A5058`) di atas `surface` (`#FFFFFF`): **8.14:1** (PASS AA/AAA)
- `white` di atas `accent` (`#C8102E`): **5.88:1** (PASS AA)
- `white` di atas `wa` (`#0F7A40`): **5.41:1** (PASS AA, diperbaiki dari `#128C4A` yang sebelumnya `4.31:1`)
- `white` di atas `wa-hover` (`#0B5E31`): **7.90:1** (PASS AAA)
- `dark-ink` (`#F4F5F7`) di atas `dark` (`#16181D`): **16.28:1** (PASS AA/AAA)
- `dark-muted` (`#B8BFC9`) di atas `dark` (`#16181D`): **9.58:1** (PASS AA/AAA)

---

## 4. Audit Keamanan & Kode Statis

- **38 file (PHP, JS, CSS) diperiksa:**
  - `emDash` (`—`): **0**
  - File PHP tanpa guard `ABSPATH`: **0**
  - Fungsi berbahaya (`eval`, `shell_exec`, `passthru`, `system`, `proc_open`) / raw `$wpdb->query`: **0**
  - Seluruh tautan eksternal `target="_blank"` memiliki `rel="noopener noreferrer"`.
- **Bug nyata yang ditemukan saat QA dan sudah diperbaiki:**
  1. **[HIGH]** Form `/hubungi-kami/` gagal HTTP 403 `invalid_nonce` untuk pengguna yang sedang login -> diperbaiki dengan mengirim header `X-WP-Nonce` (`wp_rest`) pada `functions.php` & `assets/js/forms.js`.
  2. **[MEDIUM]** Jawaban chatbot FAQ menampilkan entitas HTML mentah `&#8211;` -> diperbaiki dengan `html_entity_decode()` pada `class-faq-api.php`.
  3. **[MEDIUM]** Drawer menu mobile terpotong oleh WordPress Admin Bar saat login -> diperbaiki dengan offset `.admin-bar .ks-header` & `.admin-bar .ks-drawer` (`top: 32px` desktop, `46px` mobile).
  4. **[MEDIUM]** Permalink artikel blog mengarah ke beranda pada blueprint awal -> diperbaiki dengan `$wp_rewrite->set_permalink_structure('/%postname%/')` dan `$wp_rewrite->flush_rules(true)` pada `blueprint-test.json` & `class-seeder.php`.
  5. **[LOW]** Kontras tombol WhatsApp `#128C4A` (`4.31:1`) -> diperdalam ke `#0F7A40` (`5.41:1`).
  6. **[LOW]** Lompatan heading `h1 -> h3` pada `/tim-sales/` -> diperbaiki menjadi `h1 -> h2`.
  7. **[LOW]** Pesan fallback peta publik `/lokasi-dealer/` menampilkan petunjuk admin -> dibatasi hanya tampil untuk pengguna `manage_options`.
  8. **[LOW]** Atribut `autocomplete="name"` dan `autocomplete="tel"` ditambahkan ke `inquiry-form.php`.

---

## 5. Pengemasan ZIP

- `dist/kharisma-core.zip`: **9** file, `25,113` byte, `0` backslash (kompatibel Linux & Windows)
- `dist/kharisma-dealer.zip`: **29** file, `46,785` byte, `0` backslash (kompatibel Linux & Windows)

---

## 6. Keterbatasan yang Diketahui & Item Belum Diuji

- `phpcs` (WordPress Coding Standards CLI) dan *Theme Check* plugin tidak terpasang di PC lokal ini sehingga tidak dijalankan otomatis.
- Instalasi ulang manual dari file `.zip` pada hosting produksi cPanel/MySQL belum dilakukan (pengujian dijalankan lewat mount folder pada WordPress Playground SQLite).
- Skor Lighthouse / Web Vitals lapangan (LCP, INP, CLS) **belum diukur**.
- Pengukuran visual kontras & overflow dilakukan melalui perhitungan token + screenshot (izin `evaluate_script` browser dibatasi).
- Pengelolaan upload media galeri di dalam `wp-admin` (Meta Box `wp.media`) belum diklik manual di browser.

---

## 7. Checklist Konfirmasi Dealer (Wajib Sebelum Live)

Status website saat ini: **Siap untuk Demo & Pengisian Konten Awal (BELUM final produksi)**. Item berikut wajib dikonfirmasi pihak **PT Kharisma Sentosa Daihatsu Ambon**:

- [ ] Logo resmi dealer (untuk diunggah di Identitas Situs)
- [ ] Alamat lengkap beserta nomor gedung final showroom Passo
- [ ] Nomor WhatsApp resmi Sales & WhatsApp Bengkel/Servis
- [ ] URL embed Google Maps resmi showroom
- [ ] Daftar harga OTR Ambon terbaru per model & per varian
- [ ] Foto resmi seluruh unit Daihatsu (eksterior & interior)
- [ ] Nama, jabatan, nomor WA, dan foto asli konsultan Tim Sales (mengganti 3 `[Data Contoh]`)
- [ ] Verifikasi jam operasional showroom & bengkel (WIT)
