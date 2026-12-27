# Panduan Instalasi, Konfigurasi, Pengelolaan Konten, dan Migrasi

Paket pengiriman ini terdiri dari dua berkas ZIP terpisah:

- `dist/kharisma-core.zip` (plugin pendamping data dealer, wajib dipasang terlebih dahulu)
- `dist/kharisma-dealer.zip` (tema tampilan frontend)

> **Catatan Penting:** File ZIP tema dan plugin **tidak berisi** database WordPress (`wp_posts`, `wp_options`, akun admin) maupun file foto yang diunggah ke `wp-content/uploads`. Lihat bagian **Migrasi** di bawah untuk memindahkan data dan media antar server.

---

## 1. Persyaratan Sistem

- WordPress `6.0` atau lebih baru
- PHP `8.0` atau lebih baru
- MySQL `5.7+` atau MariaDB `10.4+`
- SSL/HTTPS aktif pada domain produksi (diperlukan agar tautan embed Google Maps dan pengiriman form berjalan aman)
- Tidak memerlukan plugin berbayar (tanpa Elementor Pro, tanpa ACF Pro)

---

## 2. Panduan Instalasi (WordPress Baru)

1. Masuk ke Dashboard WordPress sebagai Administrator (`wp-admin`).
2. Buka **Plugin > Tambah Baru > Unggah Plugin**.
3. Unggah `kharisma-core.zip`, klik **Instal Sekarang**, lalu klik **Aktifkan Plugin**.
4. Buka **Tampilan > Tema > Tambah Baru > Unggah Tema**.
5. Unggah `kharisma-dealer.zip`, klik **Instal Sekarang**, lalu klik **Aktifkan**.
6. Buka **Pengaturan > Permalink**, pilih **Nama Tulisan** (`/%postname%/`), lalu klik **Simpan Perubahan**.

---

## 3. Konfigurasi Awal

1. Buka **Dealer Daihatsu > Pengaturan Dealer**.
2. Isi dan periksa data resmi berikut:
   - Nama resmi dealer & alamat lengkap showroom Passo, Ambon
   - Telepon kantor resmi
   - Nomor **WhatsApp Sales** (format angka diawali `628...`, contoh `6281234567890`)
   - Nomor **WhatsApp Bengkel / Servis** (opsional, otomatis memakai WA Sales jika kosong)
   - Jam operasional (Senin - Jumat, Sabtu, Minggu/Libur dalam WIT)
   - Tautan Google Maps & URL embed resmi (harus diawali `https://www.google.com/maps/embed`)
   - Status & pesan pembuka chatbot FAQ
3. Klik **Simpan Pengaturan Dealer**.
4. *(Opsional untuk instalasi baru saja)* Buka **Dealer Daihatsu > Setup Konten Awal**, lalu klik **Jalankan Setup Konten Awal** untuk membuat seluruh halaman standar, menu navigasi, 6 struktur unit Daihatsu, 3 slot contoh tim sales, 10 FAQ awal, dan 2 artikel panduan.
   - Tindakan ini bersifat **idempoten** (tidak menimpa data yang sudah ada).

---

## 4. Panduan Pengelolaan Konten (Untuk Admin Non-Teknis)

Seluruh konten dikelola dari menu native Dashboard WordPress:

- **Unit Mobil (`Unit Mobil`):**
  - Judul = nama model (contoh: `All New Xenia`).
  - **Foto Utama Unit** (kolom kanan) = foto kartu & foto utama halaman detail.
  - **Spesifikasi, Harga OTR & Galeri Unit** = isi harga OTR mulai, mesin, transmisi, bahan bakar, kapasitas, dimensi, daftar varian (klik `+ Tambah Varian`), dan galeri multi-foto (`Pilih Foto Galeri`).
  - Centang **Tampilkan di bagian Unit Unggulan halaman Beranda** agar tampil pada sorotan Beranda.
  - Pilih **Kategori Mobil** (`MPV`, `SUV`, `Hatchback`, `Niaga`) di kolom kanan.
- **Tim Sales (`Tim Sales`):**
  - Judul = nama lengkap konsultan sales.
  - **Foto Profil Sales** = unggah foto resmi (jika kosong, otomatis menampilkan inisial huruf).
  - Isi Jabatan, Area/Spesialisasi, Nomor WhatsApp (`628...`), dan Nomor Telepon tampil.
- **FAQ Chatbot (`FAQ Chatbot`):**
  - Judul = pertanyaan FAQ.
  - Editor utama = jawaban resmi yang tampil di widget chatbot.
  - **Kata Kunci Pencarian** = sinonim kata dipisahkan koma (contoh: `harga, otr, pricelist, promo`).
  - Centang **Tampilkan sebagai tombol pertanyaan populer** agar muncul saat chatbot dibuka.
- **Pesan & Booking (`Pesan & Booking`):**
  - Semua pengiriman formulir Hubungi Kami dan Booking Servis tersimpan otomatis di sini (status privat, tidak bisa dilihat publik). Tersedia tombol **Balas via WhatsApp** di dalam detail pesan.
- **Berita & Promo (`Pos`):**
  - Tambah/ubah artikel dan berita promo seperti biasa.
- **Konten Halaman (`Laman`):**
  - Edit teks pada **Tentang Kami**, **Servis & Bengkel**, **Lokasi Dealer**, **Tim Sales**, dan **Hubungi Kami**.

---

## 5. Keamanan Saat Ganti Tema / Nonaktifkan Plugin

- Jika Anda mengganti tema dari `kharisma-dealer` ke tema lain, seluruh data **Unit Mobil**, **Tim Sales**, **FAQ Chatbot**, **Pesan & Booking**, dan **Pengaturan Dealer** **tetap aman** di database karena disimpan oleh plugin `kharisma-core`.
- Menonaktifkan `kharisma-core` hanya menjalankan `flush_rewrite_rules()` dan **tidak menghapus** data apa pun. Tema `kharisma-dealer` juga memiliki fallback aman sehingga tidak menimbulkan *fatal error* saat plugin sementara nonaktif.

---

## 6. Panduan Migrasi ke Hosting Produksi

Karena kedua file ZIP tidak membawa database dan media upload, lakukan migrasi konten melalui salah satu cara berikut:

### Opsi A: Ekspor/Impor Bawaan WordPress (Gratis)
1. Di server lokal/staging: buka **Perkakas > Ekspor**, pilih **Semua konten**, lalu unduh file `.xml` (WXR).
2. Di server produksi: pasang dan aktifkan `kharisma-core.zip` dan `kharisma-dealer.zip` terlebih dahulu.
3. Buka **Perkakas > Impor > WordPress**, unggah file `.xml`, centang **Unduh dan impor lampiran berkas** (pastikan staging bisa diakses atau salin manual folder `wp-content/uploads/` via FTP/File Manager hosting).
4. Isi ulang **Dealer Daihatsu > Pengaturan Dealer** dan simpan Permalink (**Pengaturan > Permalink**).

### Opsi B: Migrasi Penuh Database + Media
Gunakan plugin migrasi gratis terpercaya (mis. UpdraftPlus / All-in-One WP Migration) atau ekspor database SQL + salin folder `wp-content/uploads/`, kemudian lakukan *search-and-replace* URL domain lama ke domain produksi dengan aman (menggunakan WP-CLI `wp search-replace` agar data ter-serialisasi tidak rusak).

---

## 7. Daftar Informasi yang Masih Memerlukan Konfirmasi Dealer

Sebelum website dinyatakan siap tayang (production-ready), pastikan pihak **PT Kharisma Sentosa Daihatsu Ambon** mengonfirmasi dan mengganti seluruh item berikut:

1. **Logo resmi dealer** (diunggah melalui **Tampilan > Sesuaikan > Identitas Situs**).
2. **Nomor jalan & alamat final showroom** (saat ini tercantum kawasan Jl. Laksdya Leo Wattimena, Passo, Baguala, Kota Ambon 97232).
3. **Nomor WhatsApp resmi Sales & WhatsApp Bengkel/Servis** (saat ini sengaja dikosongkan agar tidak memakai nomor palsu).
4. **URL embed Google Maps resmi** titik showroom & bengkel Passo.
5. **Harga OTR Ambon resmi terbaru** per model dan per varian (saat ini berlabel `[Perlu Konfirmasi Harga OTR Ambon]`).
6. **Foto resmi seluruh unit Daihatsu** (eksterior, interior, dan varian warna) dengan izin pakai resmi.
7. **Nama, jabatan, area, nomor WA, dan foto asli Tim Sales** (mengganti 3 item `[Data Contoh]`).
8. **Verifikasi akhir jam operasional bengkel & showroom** termasuk kebijakan hari Sabtu/Minggu/libur nasional.
9. **Konten artikel promo resmi & kebijakan privasi/garansi** jika diperlukan.
