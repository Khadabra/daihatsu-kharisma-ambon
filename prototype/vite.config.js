import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        katalog: resolve(__dirname, 'katalog.html'),
        detailMobil: resolve(__dirname, 'detail-mobil.html'),
        simulasi: resolve(__dirname, 'simulasi.html'),
        servis: resolve(__dirname, 'servis.html'),
        timSales: resolve(__dirname, 'tim-sales.html'),
        galleryDelivery: resolve(__dirname, 'gallery-delivery.html'),
        lokasi: resolve(__dirname, 'lokasi.html'),
        berita: resolve(__dirname, 'berita.html'),
        artikel: resolve(__dirname, 'artikel.html'),
        tentang: resolve(__dirname, 'tentang.html'),
        kontak: resolve(__dirname, 'kontak.html')
      }
    }
  }
});
