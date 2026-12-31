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
  hoursSundayEn: 'Closed (Sundays & Public Holidays)',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=PT+Kharisma+Sentosa+Daihatsu+Passo+Ambon',
  mapsEmbedUrl: 'https://maps.google.com/maps?q=PT+Kharisma+Sentosa+Daihatsu+Passo+Ambon&t=&z=15&ie=UTF8&iwloc=&output=embed'
};

export const formatRupiah = (n) => 'Rp ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export function getColorsForVehicle(vehicle) {
  if (Array.isArray(vehicle?.colors) && vehicle.colors.length) {
    return vehicle.colors.map((c) => ({
      ...c,
      image: c.image || `/assets/cars/colors/${vehicle.id}/${c.slug}.png`
    }));
  }
  return [];
}

export const DELIVERY_GALLERY = [
  {
    id: 'deliv-1',
    category: 'SUV',
    categoryLabel: 'SUV & Hybrid',
    categoryLabelEn: 'SUV & Hybrid',
    model: 'Rocky e-Smart Hybrid',
    title: 'Serah Terima Unit Keluarga di Showroom Passo',
    titleEn: 'Family Handover at Passo Showroom',
    caption: 'Unit Laser Blue Crystal Shine · Transaksi Kredit',
    captionEn: 'Laser Blue Crystal Shine · Credit Financing',
    salesName: 'Ary',
    image: '/assets/delivery/delivery-01.jpg'
  },
  {
    id: 'deliv-2',
    category: 'MPV',
    categoryLabel: 'MPV & City Car',
    categoryLabelEn: 'MPV & City Car',
    model: 'All New Xenia',
    title: 'Pengantaran Unit Keluarga Area Kota Ambon',
    titleEn: 'Home Delivery Across Ambon City',
    caption: 'Unit Classic Silver Metallic · Transaksi Tunai',
    captionEn: 'Classic Silver Metallic · Cash Purchase',
    salesName: 'Allen',
    image: '/assets/delivery/delivery-02.jpg'
  },
  {
    id: 'deliv-3',
    category: 'SUV',
    categoryLabel: 'SUV & Hybrid',
    categoryLabelEn: 'SUV & Hybrid',
    model: 'New Rocky 1.2 X',
    title: 'Unit Siap Jalan Rute Pesisir Maluku',
    titleEn: 'Ready for Maluku Coastal Routes',
    caption: 'Unit Icy White · Pembelian Ritel Passo',
    captionEn: 'Icy White · Passo Retail Purchase',
    salesName: 'Onda',
    image: '/assets/delivery/delivery-03.jpg'
  },
  {
    id: 'deliv-4',
    category: 'Niaga',
    categoryLabel: 'Armada Niaga',
    categoryLabelEn: 'Commercial Fleet',
    model: 'Gran Max Pick Up 1.5',
    title: 'Penyerahan Armada Logistik & Usaha Lokal',
    titleEn: 'Local Logistics Fleet Handover',
    caption: 'Unit Ice White · Pengadaan Usaha Ambon',
    captionEn: 'Ice White · Business Fleet Order',
    salesName: 'Ryons',
    image: '/assets/delivery/delivery-04.jpg'
  },
  {
    id: 'deliv-5',
    category: 'SUV',
    categoryLabel: 'SUV & Hybrid',
    categoryLabelEn: 'SUV & Hybrid',
    model: 'Lineup Showroom Passo',
    title: 'Persiapan Serah Terima Unit Akhir Bulan',
    titleEn: 'End-of-Month Handover Lineup at Passo',
    caption: 'Showroom Resmi Passo · Pemeriksaan Pra-Kirim',
    captionEn: 'Official Passo Showroom · Pre-Delivery Check',
    salesName: 'Ayu',
    image: '/assets/delivery/delivery-05.jpg'
  },
  {
    id: 'deliv-6',
    category: 'MPV',
    categoryLabel: 'MPV & City Car',
    categoryLabelEn: 'MPV & City Car',
    model: 'New Sirion R CVT',
    title: 'Penyerahan Hatchback Harian Kota Ambon',
    titleEn: 'Daily Urban Hatchback Handover in Ambon',
    caption: 'Unit Lava Red · Transaksi Kredit',
    captionEn: 'Lava Red · Credit Financing',
    salesName: 'Thia',
    image: '/assets/delivery/delivery-06.jpg'
  }
];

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
    "id": "rocky-hybrid",
    "name": "Rocky e-Smart Hybrid",
    "category": "SUV",
    "categoryEn": "SUV",
    "priceRef": 299850000,
    "priceLabel": "Rp 299.850.000",
    "image": "/assets/cars/rocky-hybrid.png",
    "stageImage": "/assets/cars/rocky-hybrid-stage.png",
    "stageBackdrop": "/assets/stages/stage-coastal.jpg",
    "seats": "5 Penumpang",
    "seatsEn": "5 Passengers",
    "seatsShort": "5",
    "seatsNum": 5,
    "transmission": "Otomatis (e-Smart)",
    "transmissionEn": "Automatic (e-Smart)",
    "transShort": "e-Smart",
    "transShortEn": "e-Smart",
    "engine": "1.2L Hybrid Series",
    "engineEn": "1.2L Series Hybrid",
    "engineShort": "1.2L Hybrid",
    "fuel": "Bensin + Motor Listrik",
    "fuelEn": "Petrol + Electric Motor",
    "dimensions": "4.030 x 1.710 x 1.635 mm",
    "lengthMm": 4030,
    "widthMm": 1710,
    "heightMm": 1635,
    "tagline": "SUV hybrid kompak dengan tarikan motor listrik responsif dan konsumsi BBM hemat untuk aktivitas harian serta tanjakan Ambon.",
    "taglineEn": "Compact series-hybrid SUV delivering instant electric motor torque and strong fuel efficiency for daily commutes and steep Ambon hills.",
    "variants": [
      {
        "name": "1.2 e-Smart Hybrid",
        "trans": "Otomatis",
        "transEn": "Automatic",
        "price": "Rp 299.850.000*",
        "priceEn": "Rp 299.850.000*"
      }
    ],
    "defaultColor": "Laser Blue Crystal Shine",
    "colors": [
      {
        "name": "Laser Blue Crystal Shine",
        "slug": "laser-blue-crystal-shine",
        "hex": "#536782",
        "border": "#536782",
        "image": "/assets/cars/colors/rocky-hybrid/laser-blue-crystal-shine.png"
      },
      {
        "name": "Black Mica Metallic",
        "slug": "black-mica-metallic",
        "hex": "#0D0D0D",
        "border": "#0D0D0D",
        "image": "/assets/cars/colors/rocky-hybrid/black-mica-metallic.png"
      },
      {
        "name": "Shining Pearl White",
        "slug": "shining-pearl-white",
        "hex": "#FFFFFF",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/rocky-hybrid/shining-pearl-white.png"
      }
    ],
    "details": {
      "ext": {
        "image": "/assets/cars/details/rocky-hybrid/exterior-detail.jpg",
        "titleId": "Sporty Honeycomb Grille",
        "titleEn": "Honeycomb Front Grille"
      },
      "int": {
        "image": "/assets/cars/details/rocky-hybrid/interior-cockpit.jpg",
        "titleId": "Kokpit Rocky e-Smart Hybrid",
        "titleEn": "Rocky e-Smart Hybrid Cockpit"
      },
      "cab": {
        "image": "/assets/cars/details/rocky-hybrid/cabin-space.jpg",
        "titleId": "Head Unit 10\" Android Auto & CarPlay",
        "titleEn": "10\" Touchscreen Apple CarPlay & Android Auto"
      }
    }
  },
  {
    "id": "new-terios",
    "name": "New Terios",
    "category": "SUV",
    "categoryEn": "SUV",
    "priceRef": 249450000,
    "priceLabel": "Rp 249.450.000",
    "image": "/assets/cars/new-terios.png",
    "stageImage": "/assets/cars/new-terios-stage.png",
    "stageBackdrop": "/assets/stages/stage-coastal.jpg",
    "seats": "7 Penumpang",
    "seatsEn": "7 Passengers",
    "seatsShort": "7",
    "seatsNum": 7,
    "transmission": "Manual / Otomatis",
    "transmissionEn": "Manual / Automatic",
    "transShort": "MT / AT",
    "transShortEn": "MT / AT",
    "engine": "1.5L 2NR-VE Dual VVT-i",
    "engineEn": "1.5L 2NR-VE Dual VVT-i",
    "engineShort": "1.5L",
    "fuel": "Bensin",
    "fuelEn": "Petrol",
    "dimensions": "4.455 x 1.695 x 1.705 mm",
    "lengthMm": 4455,
    "widthMm": 1695,
    "heightMm": 1705,
    "tagline": "SUV 7 penumpang berpostur tinggi dan tangguh untuk perjalanan keluarga di jalanan kota maupun jalur pesisir Maluku.",
    "taglineEn": "High ground-clearance 7-seater SUV engineered for both city commutes and coastal Maluku road trips.",
    "variants": [
      {
        "name": "X MT",
        "trans": "Manual",
        "transEn": "Manual",
        "price": "Rp 249.450.000*",
        "priceEn": "Rp 249.450.000*"
      },
      {
        "name": "R MT",
        "trans": "Manual",
        "transEn": "Manual",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      },
      {
        "name": "R Custom AT",
        "trans": "Otomatis",
        "transEn": "Automatic",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      }
    ],
    "defaultColor": "Glittering Silver",
    "colors": [
      {
        "name": "Glittering Silver",
        "slug": "glittering-silver",
        "hex": "#D1D2D4",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/new-terios/glittering-silver.png"
      },
      {
        "name": "Scarlet Red Metallic",
        "slug": "scarlet-red-metallic",
        "hex": "#9F1C26",
        "border": "#9F1C26",
        "image": "/assets/cars/colors/new-terios/scarlet-red-metallic.png"
      },
      {
        "name": "Greenish Gun Metallic",
        "slug": "greenish-gun-metallic",
        "hex": "#516046",
        "border": "#516046",
        "image": "/assets/cars/colors/new-terios/greenish-gun-metallic.png"
      },
      {
        "name": "Black Metallic",
        "slug": "black-metallic",
        "hex": "#333333",
        "border": "#333333",
        "image": "/assets/cars/colors/new-terios/black-metallic.png"
      },
      {
        "name": "Icy White",
        "slug": "icy-white",
        "hex": "#FDFDFD",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/new-terios/icy-white.png"
      },
      {
        "name": "Bronze Metallic",
        "slug": "bronze-metallic",
        "hex": "#8A5D3B",
        "border": "#8A5D3B",
        "image": "/assets/cars/colors/new-terios/bronze-metallic.png"
      }
    ],
    "details": {
      "ext": {
        "image": "/assets/cars/details/new-terios/exterior-detail.jpg",
        "titleId": "New Smoke LED Headlamp",
        "titleEn": "Smoked LED Headlamp"
      },
      "int": {
        "image": "/assets/cars/details/new-terios/interior-cockpit.jpg",
        "titleId": "Dashboard & Kokpit New Terios",
        "titleEn": "New Terios Dashboard & Cockpit"
      },
      "cab": {
        "image": "/assets/cars/details/new-terios/cabin-space.jpg",
        "titleId": "Kabin Luas 7 Penumpang & Bagasi",
        "titleEn": "Spacious 7-Seater Cabin & Luggage"
      }
    }
  },
  {
    "id": "all-new-xenia",
    "name": "All New Xenia",
    "category": "MPV",
    "categoryEn": "MPV",
    "priceRef": 229650000,
    "priceLabel": "Rp 229.650.000",
    "image": "/assets/cars/all-new-xenia.png",
    "stageImage": "/assets/cars/all-new-xenia-stage.png",
    "stageBackdrop": "/assets/stages/stage-studio.jpg",
    "seats": "7 Penumpang",
    "seatsEn": "7 Passengers",
    "seatsShort": "7",
    "seatsNum": 7,
    "transmission": "Manual / CVT",
    "transmissionEn": "Manual / CVT",
    "transShort": "MT / CVT",
    "transShortEn": "MT / CVT",
    "engine": "1.3L / 1.5L Dual VVT-i",
    "engineEn": "1.3L / 1.5L Dual VVT-i",
    "engineShort": "1.3L / 1.5L",
    "fuel": "Bensin",
    "fuelEn": "Petrol",
    "dimensions": "4.395 x 1.730 x 1.700 mm",
    "lengthMm": 4395,
    "widthMm": 1730,
    "heightMm": 1700,
    "tagline": "MPV keluarga 7 penumpang dengan kabin lega, suspensi nyaman, serta pilihan mesin 1.3L atau 1.5L (Manual / CVT).",
    "taglineEn": "Spacious 7-seater family MPV offering comfortable suspension and 1.3L or 1.5L Dual VVT-i engines (Manual / CVT).",
    "variants": [
      {
        "name": "1.3 M MT",
        "trans": "Manual",
        "transEn": "Manual",
        "price": "Rp 229.650.000*",
        "priceEn": "Rp 229.650.000*"
      },
      {
        "name": "1.3 X CVT",
        "trans": "CVT",
        "transEn": "CVT",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      },
      {
        "name": "1.5 R CVT",
        "trans": "CVT",
        "transEn": "CVT",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      }
    ],
    "defaultColor": "Silver Metallic",
    "colors": [
      {
        "name": "Silver Metallic",
        "slug": "silver-metallic",
        "hex": "#d2d0d4",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/all-new-xenia/silver-metallic.png"
      },
      {
        "name": "Greenish Gun Metal",
        "slug": "greenish-gun-metal",
        "hex": "#53584a",
        "border": "#53584a",
        "image": "/assets/cars/colors/all-new-xenia/greenish-gun-metal.png"
      },
      {
        "name": "Purplish Silver",
        "slug": "purplish-silver",
        "hex": "#b5acb8",
        "border": "#b5acb8",
        "image": "/assets/cars/colors/all-new-xenia/purplish-silver.png"
      },
      {
        "name": "Dark Grey Metallic",
        "slug": "dark-grey-metallic",
        "hex": "#5f5f5f",
        "border": "#5f5f5f",
        "image": "/assets/cars/colors/all-new-xenia/dark-grey-metallic.png"
      },
      {
        "name": "White Solid",
        "slug": "white-solid",
        "hex": "#ffffff",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/all-new-xenia/white-solid.png"
      },
      {
        "name": "Black Metallic",
        "slug": "black-metallic",
        "hex": "#000000",
        "border": "#000000",
        "image": "/assets/cars/colors/all-new-xenia/black-metallic.png"
      }
    ],
    "details": {
      "ext": {
        "image": "/assets/cars/details/all-new-xenia/exterior-detail.jpg",
        "titleId": "LED Headlamp & Aksen Merah",
        "titleEn": "Sporty LED Headlamp"
      },
      "int": {
        "image": "/assets/cars/details/all-new-xenia/interior-cockpit.jpg",
        "titleId": "Kokpit Two-Tone All New Xenia",
        "titleEn": "All New Xenia Cockpit"
      },
      "cab": {
        "image": "/assets/cars/details/all-new-xenia/cabin-space.jpg",
        "titleId": "9\" Touchscreen Audio & Apple CarPlay",
        "titleEn": "9\" Touchscreen & Smartphone Connectivity"
      }
    }
  },
  {
    "id": "new-sigra",
    "name": "New Sigra",
    "category": "MPV",
    "categoryEn": "MPV",
    "priceRef": 144200000,
    "priceLabel": "Rp 144.200.000",
    "image": "/assets/cars/new-sigra.png",
    "stageImage": "/assets/cars/new-sigra-stage.png",
    "stageBackdrop": "/assets/stages/stage-studio.jpg",
    "seats": "7 Penumpang",
    "seatsEn": "7 Passengers",
    "seatsShort": "7",
    "seatsNum": 7,
    "transmission": "Manual / Otomatis",
    "transmissionEn": "Manual / Automatic",
    "transShort": "MT / AT",
    "transShortEn": "MT / AT",
    "engine": "1.0L / 1.2L VVT-i",
    "engineEn": "1.0L / 1.2L VVT-i",
    "engineShort": "1.0L / 1.2L",
    "fuel": "Bensin",
    "fuelEn": "Petrol",
    "dimensions": "4.110 x 1.655 x 1.600 mm",
    "lengthMm": 4110,
    "widthMm": 1655,
    "heightMm": 1600,
    "tagline": "MPV kompak 7 penumpang yang hemat bahan bakar dan ramah biaya perawatan untuk mobilitas keluarga sehari-hari.",
    "taglineEn": "Fuel-efficient compact 7-seater MPV with low maintenance costs tailored for everyday family mobility.",
    "variants": [
      {
        "name": "1.0 D MT",
        "trans": "Manual",
        "transEn": "Manual",
        "price": "Rp 144.200.000*",
        "priceEn": "Rp 144.200.000*"
      },
      {
        "name": "1.2 X AT",
        "trans": "Otomatis",
        "transEn": "Automatic",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      },
      {
        "name": "1.2 R Deluxe AT",
        "trans": "Otomatis",
        "transEn": "Automatic",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      }
    ],
    "defaultColor": "Glittering Silver",
    "colors": [
      {
        "name": "Glittering Silver",
        "slug": "glittering-silver",
        "hex": "#c0c0c0",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/new-sigra/glittering-silver.png"
      },
      {
        "name": "Orange Metallic",
        "slug": "orange-metallic",
        "hex": "#ff8000",
        "border": "#ff8000",
        "image": "/assets/cars/colors/new-sigra/orange-metallic.png"
      },
      {
        "name": "Scarlet Red Metallic",
        "slug": "scarlet-red-metallic",
        "hex": "#800000",
        "border": "#800000",
        "image": "/assets/cars/colors/new-sigra/scarlet-red-metallic.png"
      },
      {
        "name": "Bronze",
        "slug": "bronze",
        "hex": "#5c524d",
        "border": "#5c524d",
        "image": "/assets/cars/colors/new-sigra/bronze.png"
      },
      {
        "name": "Ultra Black Solid",
        "slug": "ultra-black-solid",
        "hex": "#000000",
        "border": "#000000",
        "image": "/assets/cars/colors/new-sigra/ultra-black-solid.png"
      },
      {
        "name": "Icy White",
        "slug": "icy-white",
        "hex": "#ffffff",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/new-sigra/icy-white.png"
      },
      {
        "name": "Rock Grey Metallic",
        "slug": "rock-grey-metallic",
        "hex": "#808080",
        "border": "#808080",
        "image": "/assets/cars/colors/new-sigra/rock-grey-metallic.png"
      }
    ],
    "details": {
      "ext": {
        "image": "/assets/cars/details/new-sigra/exterior-detail.jpg",
        "titleId": "Smoked LED Headlamp New Sigra",
        "titleEn": "Smoked LED Headlamp"
      },
      "int": {
        "image": "/assets/cars/details/new-sigra/interior-cockpit.jpg",
        "titleId": "Dashboard Sporty Nuansa Gelap",
        "titleEn": "Dark Sporty Interior Cockpit"
      },
      "cab": {
        "image": "/assets/cars/details/new-sigra/cabin-space.jpg",
        "titleId": "Rear Air Circulator hingga Baris 3",
        "titleEn": "3rd-Row Rear Air Circulator"
      }
    }
  },
  {
    "id": "new-rocky",
    "name": "New Rocky",
    "category": "SUV",
    "categoryEn": "SUV",
    "priceRef": 215800000,
    "priceLabel": "Rp 215.800.000",
    "image": "/assets/cars/new-rocky.png",
    "stageImage": "/assets/cars/new-rocky-stage.png",
    "stageBackdrop": "/assets/stages/stage-coastal.jpg",
    "seats": "5 Penumpang",
    "seatsEn": "5 Passengers",
    "seatsShort": "5",
    "seatsNum": 5,
    "transmission": "Manual / CVT",
    "transmissionEn": "Manual / CVT",
    "transShort": "MT / CVT",
    "transShortEn": "MT / CVT",
    "engine": "1.2L WA-VE / 1.0L Turbo",
    "engineEn": "1.2L WA-VE / 1.0L Turbo",
    "engineShort": "1.2L / 1.0T",
    "fuel": "Bensin",
    "fuelEn": "Petrol",
    "dimensions": "4.030 x 1.710 x 1.635 mm",
    "lengthMm": 4030,
    "widthMm": 1710,
    "heightMm": 1635,
    "tagline": "SUV 5 penumpang bergaya modern dengan opsi mesin 1.2L hemat BBM atau 1.0L Turbo CVT untuk tanjakan bertenaga.",
    "taglineEn": "Modern 5-seater compact SUV available in an economical 1.2L or punchy 1.0L Turbo CVT for hilly terrain.",
    "variants": [
      {
        "name": "1.2 M MT",
        "trans": "Manual",
        "transEn": "Manual",
        "price": "Rp 215.800.000*",
        "priceEn": "Rp 215.800.000*"
      },
      {
        "name": "1.2 X CVT",
        "trans": "CVT",
        "transEn": "CVT",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      },
      {
        "name": "1.0 R TC CVT",
        "trans": "CVT",
        "transEn": "CVT",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      }
    ],
    "defaultColor": "Shining Pearl White",
    "colors": [
      {
        "name": "Shining Pearl White",
        "slug": "shining-pearl-white",
        "hex": "#f5f5f4",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/new-rocky/shining-pearl-white.png"
      },
      {
        "name": "Icy White",
        "slug": "icy-white",
        "hex": "#ffffff",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/new-rocky/icy-white.png"
      },
      {
        "name": "Classic Silver Metallic",
        "slug": "classic-silver-metallic",
        "hex": "#c2c6cc",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/new-rocky/classic-silver-metallic.png"
      },
      {
        "name": "Dark Gray Metallic",
        "slug": "dark-gray-metallic",
        "hex": "#3a3a3a",
        "border": "#3a3a3a",
        "image": "/assets/cars/colors/new-rocky/dark-gray-metallic.png"
      },
      {
        "name": "Ultra Black Solid",
        "slug": "ultra-black-solid",
        "hex": "#3a3a3a",
        "border": "#3a3a3a",
        "image": "/assets/cars/colors/new-rocky/ultra-black-solid.png"
      },
      {
        "name": "Yellow Metallic",
        "slug": "yellow-metallic",
        "hex": "#fee502",
        "border": "#fee502",
        "image": "/assets/cars/colors/new-rocky/yellow-metallic.png"
      },
      {
        "name": "Compagno Red",
        "slug": "compagno-red",
        "hex": "#b9010a",
        "border": "#b9010a",
        "image": "/assets/cars/colors/new-rocky/compagno-red.png"
      }
    ],
    "details": {
      "ext": {
        "image": "/assets/cars/details/new-rocky/exterior-detail.jpg",
        "titleId": "Front Bumper & LED Daytime Running Light",
        "titleEn": "Front Bumper with LED DRL"
      },
      "int": {
        "image": "/assets/cars/details/new-rocky/interior-cockpit.jpg",
        "titleId": "Kokpit Driver-Oriented New Rocky",
        "titleEn": "Driver-Oriented Cockpit"
      },
      "cab": {
        "image": "/assets/cars/details/new-rocky/cabin-space.jpg",
        "titleId": "Touchscreen Audio Android Auto & CarPlay",
        "titleEn": "Touchscreen Infotainment System"
      }
    }
  },
  {
    "id": "new-sirion",
    "name": "New Sirion",
    "category": "Hatchback",
    "categoryEn": "Hatchback",
    "priceRef": 236350000,
    "priceLabel": "Rp 236.350.000",
    "image": "/assets/cars/new-sirion.png",
    "stageImage": "/assets/cars/new-sirion-stage.png",
    "stageBackdrop": "/assets/stages/stage-urban.jpg",
    "seats": "5 Penumpang",
    "seatsEn": "5 Passengers",
    "seatsShort": "5",
    "seatsNum": 5,
    "transmission": "CVT",
    "transmissionEn": "CVT",
    "transShort": "CVT",
    "transShortEn": "CVT",
    "engine": "1.3L 1NR-VE Dual VVT-i",
    "engineEn": "1.3L 1NR-VE Dual VVT-i",
    "engineShort": "1.3L",
    "fuel": "Bensin",
    "fuelEn": "Petrol",
    "dimensions": "3.895 x 1.735 x 1.525 mm",
    "lengthMm": 3895,
    "widthMm": 1735,
    "heightMm": 1525,
    "tagline": "Hatchback 5 penumpang bertransmisi CVT halus dengan desain sporty dan kelengkapan keselamatan berkendara harian.",
    "taglineEn": "Smooth CVT 5-seater urban hatchback featuring sporty styling and comprehensive everyday safety features.",
    "variants": [
      {
        "name": "1.3 X CVT",
        "trans": "CVT",
        "transEn": "CVT",
        "price": "Rp 236.350.000*",
        "priceEn": "Rp 236.350.000*"
      },
      {
        "name": "1.3 R CVT",
        "trans": "CVT",
        "transEn": "CVT",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      }
    ],
    "defaultColor": "Mica Red",
    "colors": [
      {
        "name": "Mica Red",
        "slug": "mica-red",
        "hex": "#ff0000",
        "border": "#ff0000",
        "image": "/assets/cars/colors/new-sirion/mica-red.png"
      },
      {
        "name": "Granite Gray",
        "slug": "granite-gray",
        "hex": "#525760",
        "border": "#525760",
        "image": "/assets/cars/colors/new-sirion/granite-gray.png"
      },
      {
        "name": "Icy White",
        "slug": "icy-white",
        "hex": "#ffffff",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/new-sirion/icy-white.png"
      },
      {
        "name": "Glittering Silver",
        "slug": "glittering-silver",
        "hex": "#c0c0c0",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/new-sirion/glittering-silver.png"
      },
      {
        "name": "Electric Blue",
        "slug": "electric-blue",
        "hex": "#0000FF",
        "border": "#0000FF",
        "image": "/assets/cars/colors/new-sirion/electric-blue.png"
      }
    ],
    "details": {
      "ext": {
        "image": "/assets/cars/details/new-sirion/exterior-detail.jpg",
        "titleId": "New LED Headlamp Sirion",
        "titleEn": "New LED Headlamp"
      },
      "int": {
        "image": "/assets/cars/details/new-sirion/interior-cockpit.jpg",
        "titleId": "Kokpit & Meter Cluster TFT New Sirion",
        "titleEn": "New Sirion Cockpit & TFT Cluster"
      },
      "cab": {
        "image": "/assets/cars/details/new-sirion/cabin-space.jpg",
        "titleId": "Kabin Lapang 5 Penumpang",
        "titleEn": "Spacious 5-Seater Cabin"
      }
    }
  },
  {
    "id": "all-new-ayla",
    "name": "All New Ayla",
    "category": "Hatchback",
    "categoryEn": "Hatchback",
    "priceRef": 141200000,
    "priceLabel": "Rp 141.200.000",
    "image": "/assets/cars/all-new-ayla.png",
    "stageImage": "/assets/cars/all-new-ayla-stage.png",
    "stageBackdrop": "/assets/stages/stage-urban.jpg",
    "seats": "5 Penumpang",
    "seatsEn": "5 Passengers",
    "seatsShort": "5",
    "seatsNum": 5,
    "transmission": "Manual / CVT",
    "transmissionEn": "Manual / CVT",
    "transShort": "MT / CVT",
    "transShortEn": "MT / CVT",
    "engine": "1.0L / 1.2L WA-VE",
    "engineEn": "1.0L / 1.2L WA-VE",
    "engineShort": "1.0L / 1.2L",
    "fuel": "Bensin",
    "fuelEn": "Petrol",
    "dimensions": "3.760 x 1.665 x 1.515 mm",
    "lengthMm": 3760,
    "widthMm": 1665,
    "heightMm": 1515,
    "tagline": "City car kompak yang lincah, mudah bermanuver di jalan padat maupun area parkir sempit, dan irit biaya operasional.",
    "taglineEn": "Agile compact city car built for tight parking, busy streets, and low running costs.",
    "variants": [
      {
        "name": "1.0 M MT",
        "trans": "Manual",
        "transEn": "Manual",
        "price": "Rp 141.200.000*",
        "priceEn": "Rp 141.200.000*"
      },
      {
        "name": "1.2 R CVT",
        "trans": "CVT",
        "transEn": "CVT",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      }
    ],
    "defaultColor": "Ruby Red Metallic",
    "colors": [
      {
        "name": "Ruby Red Metallic",
        "slug": "ruby-red-metallic",
        "hex": "#941215",
        "border": "#941215",
        "image": "/assets/cars/colors/all-new-ayla/ruby-red-metallic.png"
      },
      {
        "name": "Ultra Black Solid",
        "slug": "ultra-black-solid",
        "hex": "#000000",
        "border": "#000000",
        "image": "/assets/cars/colors/all-new-ayla/ultra-black-solid.png"
      },
      {
        "name": "Rock Grey Metallic",
        "slug": "rock-grey-metallic",
        "hex": "#4E4E4E",
        "border": "#4E4E4E",
        "image": "/assets/cars/colors/all-new-ayla/rock-grey-metallic.png"
      },
      {
        "name": "Metallic Orange",
        "slug": "metallic-orange",
        "hex": "#ff9b00",
        "border": "#ff9b00",
        "image": "/assets/cars/colors/all-new-ayla/metallic-orange.png"
      },
      {
        "name": "Icy White",
        "slug": "icy-white",
        "hex": "#fffefe",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/all-new-ayla/icy-white.png"
      },
      {
        "name": "Glittering Silver",
        "slug": "glittering-silver",
        "hex": "#c0c0c0",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/all-new-ayla/glittering-silver.png"
      },
      {
        "name": "Yellow Metallic",
        "slug": "yellow-metallic",
        "hex": "#f6ec00",
        "border": "#f6ec00",
        "image": "/assets/cars/colors/all-new-ayla/yellow-metallic.png"
      },
      {
        "name": "Compagno Red",
        "slug": "compagno-red",
        "hex": "#E14040",
        "border": "#E14040",
        "image": "/assets/cars/colors/all-new-ayla/compagno-red.png"
      }
    ],
    "details": {
      "ext": {
        "image": "/assets/cars/details/all-new-ayla/exterior-detail.jpg",
        "titleId": "LED Headlamp All New Ayla",
        "titleEn": "Sporty LED Headlamp"
      },
      "int": {
        "image": "/assets/cars/details/all-new-ayla/interior-cockpit.jpg",
        "titleId": "Kokpit Driver-Oriented All New Ayla",
        "titleEn": "All New Ayla Cockpit"
      },
      "cab": {
        "image": "/assets/cars/details/all-new-ayla/cabin-space.jpg",
        "titleId": "Bagasi Belakang Fungsional",
        "titleEn": "Spacious Luggage Space"
      }
    }
  },
  {
    "id": "luxio",
    "name": "Luxio",
    "category": "MPV",
    "categoryEn": "MPV",
    "priceRef": 245250000,
    "priceLabel": "Rp 245.250.000",
    "image": "/assets/cars/luxio.png",
    "stageImage": "/assets/cars/luxio-stage.png",
    "stageBackdrop": "/assets/stages/stage-studio.jpg",
    "seats": "8 Penumpang",
    "seatsEn": "8 Passengers",
    "seatsShort": "8",
    "seatsNum": 8,
    "transmission": "Manual / Otomatis",
    "transmissionEn": "Manual / Automatic",
    "transShort": "MT / AT",
    "transShortEn": "MT / AT",
    "engine": "1.5L 3SZ-VE DOHC VVT-i",
    "engineEn": "1.5L 3SZ-VE DOHC VVT-i",
    "engineShort": "1.5L",
    "fuel": "Bensin",
    "fuelEn": "Petrol",
    "dimensions": "4.215 x 1.665 x 1.915 mm",
    "lengthMm": 4215,
    "widthMm": 1665,
    "heightMm": 1915,
    "tagline": "MPV berpintu geser dengan atap tinggi dan kabin ekstra lapang untuk kenyamanan perjalanan keluarga maupun armada eksekutif.",
    "taglineEn": "High-roof sliding-door MPV with generous headroom and cabin space for extended families or shuttle fleets.",
    "variants": [
      {
        "name": "1.5 D MT",
        "trans": "Manual",
        "transEn": "Manual",
        "price": "Rp 245.250.000*",
        "priceEn": "Rp 245.250.000*"
      },
      {
        "name": "1.5 X AT",
        "trans": "Otomatis",
        "transEn": "Automatic",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      }
    ],
    "defaultColor": "Rock Grey Metallic",
    "colors": [
      {
        "name": "Rock Grey Metallic",
        "slug": "rock-grey-metallic",
        "hex": "#525760",
        "border": "#525760",
        "image": "/assets/cars/colors/luxio/rock-grey-metallic.png"
      },
      {
        "name": "Icy White",
        "slug": "icy-white",
        "hex": "#ffffff",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/luxio/icy-white.png"
      },
      {
        "name": "Black Metallic",
        "slug": "black-metallic",
        "hex": "#000000",
        "border": "#000000",
        "image": "/assets/cars/colors/luxio/black-metallic.png"
      },
      {
        "name": "Classic Silver",
        "slug": "classic-silver",
        "hex": "#c0c0c0",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/luxio/classic-silver.png"
      }
    ],
    "details": {
      "ext": {
        "image": "/assets/cars/details/luxio/exterior-detail.jpg",
        "titleId": "Chrome Front Grille Elegan",
        "titleEn": "Chrome Front Grille"
      },
      "int": {
        "image": "/assets/cars/details/luxio/interior-cockpit.jpg",
        "titleId": "Dashboard In-Dash & Black Piano Cluster",
        "titleEn": "In-Dash Shift & Black Piano Cockpit"
      },
      "cab": {
        "image": "/assets/cars/details/luxio/cabin-space.jpg",
        "titleId": "Kabin Luas dengan 1-Touch Tumble Seat",
        "titleEn": "Wide Cabin with 1-Touch Tumble Seat"
      }
    }
  },
  {
    "id": "gran-max-minibus",
    "name": "Gran Max Minibus",
    "category": "Niaga",
    "categoryEn": "Commercial",
    "priceRef": 0,
    "priceLabel": "Konfirmasi OTR Ambon",
    "priceLabelEn": "Confirm Ambon OTR",
    "image": "/assets/cars/gran-max-minibus.png",
    "stageImage": "/assets/cars/gran-max-minibus-stage.png",
    "stageBackdrop": "/assets/stages/stage-industrial.jpg",
    "seats": "9 - 11 Penumpang",
    "seatsEn": "9 - 11 Passengers",
    "seatsShort": "9-11",
    "seatsNum": 11,
    "transmission": "Manual",
    "transmissionEn": "Manual",
    "transShort": "Manual",
    "transShortEn": "Manual",
    "engine": "1.3L / 1.5L",
    "engineEn": "1.3L / 1.5L",
    "engineShort": "1.3L / 1.5L",
    "fuel": "Bensin",
    "fuelEn": "Petrol",
    "dimensions": "4.045 x 1.665 x 1.900 mm",
    "lengthMm": 4045,
    "widthMm": 1665,
    "heightMm": 1900,
    "tagline": "Kendaraan angkut penumpang 9 hingga 11 kursi yang tangguh, irit perawatan, dan siap diandalkan untuk usaha antar-jemput maupun instansi.",
    "taglineEn": "Durable 9-to-11 seat passenger carrier engineered for shuttle operations, institutions, and fleet reliability.",
    "variants": [
      {
        "name": "1.3 D FF",
        "trans": "Manual",
        "transEn": "Manual",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      },
      {
        "name": "1.5 D PS",
        "trans": "Manual",
        "transEn": "Manual",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      }
    ],
    "defaultColor": "Icy White",
    "colors": [
      {
        "name": "Icy White",
        "slug": "icy-white",
        "hex": "#fefefe",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/gran-max-minibus/icy-white.png"
      },
      {
        "name": "Ultra Black",
        "slug": "ultra-black",
        "hex": "#000000",
        "border": "#000000",
        "image": "/assets/cars/colors/gran-max-minibus/ultra-black.png"
      },
      {
        "name": "Rock Grey Metallic",
        "slug": "rock-grey-metallic",
        "hex": "#525252",
        "border": "#525252",
        "image": "/assets/cars/colors/gran-max-minibus/rock-grey-metallic.png"
      },
      {
        "name": "Classic Silver",
        "slug": "classic-silver",
        "hex": "#c0c0c0",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/gran-max-minibus/classic-silver.png"
      }
    ],
    "details": {
      "ext": {
        "image": "/assets/cars/details/gran-max-minibus/exterior-detail.jpg",
        "titleId": "Pintu Geser Akses Penumpang & Barang",
        "titleEn": "Wide Sliding Door Access"
      },
      "int": {
        "image": "/assets/cars/details/gran-max-minibus/interior-cockpit.jpg",
        "titleId": "Kokpit Fungsional Gran Max Minibus",
        "titleEn": "Gran Max Minibus Cockpit"
      },
      "cab": {
        "image": "/assets/cars/details/gran-max-minibus/cabin-space.jpg",
        "titleId": "Konfigurasi Kursi Hadap Depan",
        "titleEn": "Front-Facing Multi-Passenger Cabin"
      }
    }
  },
  {
    "id": "gran-max-pickup",
    "name": "Gran Max Pick Up",
    "category": "Niaga",
    "categoryEn": "Commercial",
    "priceRef": 0,
    "priceLabel": "Konfirmasi OTR Ambon",
    "priceLabelEn": "Confirm Ambon OTR",
    "image": "/assets/cars/gran-max-pickup.png",
    "stageImage": "/assets/cars/gran-max-pickup-stage.png",
    "stageBackdrop": "/assets/stages/stage-industrial.jpg",
    "seats": "3 Penumpang",
    "seatsEn": "3 Passengers",
    "seatsShort": "3",
    "seatsNum": 3,
    "transmission": "Manual",
    "transmissionEn": "Manual",
    "transShort": "Manual",
    "transShortEn": "Manual",
    "engine": "1.3L K3-DE / 1.5L 2NR-VE",
    "engineEn": "1.3L K3-DE / 1.5L 2NR-VE",
    "engineShort": "1.3L / 1.5L",
    "fuel": "Bensin",
    "fuelEn": "Petrol",
    "dimensions": "4.195 x 1.665 x 1.850 mm",
    "lengthMm": 4195,
    "widthMm": 1665,
    "heightMm": 1850,
    "tagline": "Pikap bak terbuka berkapasitas besar dan rangka kuat untuk menunjang angkutan toko, proyek, hingga distribusi hasil bumi Maluku.",
    "taglineEn": "Heavy-duty flat-deck pickup built to haul retail cargo, project materials, and agricultural distribution across Maluku.",
    "variants": [
      {
        "name": "1.3 STD GL",
        "trans": "Manual",
        "transEn": "Manual",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      },
      {
        "name": "1.5 STD AC PS",
        "trans": "Manual",
        "transEn": "Manual",
        "price": "Konfirmasi OTR Ambon",
        "priceEn": "Confirm Ambon OTR"
      }
    ],
    "defaultColor": "Icy White",
    "colors": [
      {
        "name": "Icy White",
        "slug": "icy-white",
        "hex": "#ffffff",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/gran-max-pickup/icy-white.png"
      },
      {
        "name": "Classic Silver",
        "slug": "classic-silver",
        "hex": "#c0c0c0",
        "border": "#cfcfcb",
        "image": "/assets/cars/colors/gran-max-pickup/classic-silver.png"
      },
      {
        "name": "Ultra Black",
        "slug": "ultra-black",
        "hex": "#000000",
        "border": "#000000",
        "image": "/assets/cars/colors/gran-max-pickup/ultra-black.png"
      },
      {
        "name": "Rock Grey Metallic",
        "slug": "rock-grey-metallic",
        "hex": "#525252",
        "border": "#525252",
        "image": "/assets/cars/colors/gran-max-pickup/rock-grey-metallic.png"
      }
    ],
    "details": {
      "ext": {
        "image": "/assets/cars/details/gran-max-pickup/exterior-detail.jpg",
        "titleId": "Front Skid Plate & Side Guard Cover",
        "titleEn": "Front Skid Plate & Side Guard"
      },
      "int": {
        "image": "/assets/cars/details/gran-max-pickup/interior-cockpit.jpg",
        "titleId": "Kabin 3 Penumpang & Electric Power Steering",
        "titleEn": "3-Seater Functional Cabin"
      },
      "cab": {
        "image": "/assets/cars/details/gran-max-pickup/cabin-space.jpg",
        "titleId": "Bak Muatan Luas & Sasis Kuat",
        "titleEn": "Wide Reinforced Cargo Bed"
      }
    }
  }
];

export const SALES_TEAM = [
  {
    "id": "sales-1",
    "index": "01",
    "name": "Allen",
    "role": "Sales Konsultan",
    "roleEn": "Sales Consultant",
    "showroom": "Showroom Passo, Ambon",
    "showroomEn": "Passo Showroom, Ambon",
    "coverage": "Kota Ambon, Passo & Maluku",
    "coverageEn": "Ambon City, Passo & Maluku",
    "languages": "Indonesia, Melayu Ambon",
    "languagesEn": "Indonesian, Ambonese Malay",
    "responseNote": "Senin - Sabtu (Jam WIT)",
    "responseNoteEn": "Monday - Saturday (WIT Hours)",
    "image": "/assets/sales/sales-allen.jpg",
    "phone": "[Isi Nomor Asli]"
  },
  {
    "id": "sales-2",
    "index": "02",
    "name": "Ary",
    "role": "Sales Konsultan",
    "roleEn": "Sales Consultant",
    "showroom": "Showroom Passo, Ambon",
    "showroomEn": "Passo Showroom, Ambon",
    "coverage": "Kota Ambon, Passo & Maluku",
    "coverageEn": "Ambon City, Passo & Maluku",
    "languages": "Indonesia, Melayu Ambon",
    "languagesEn": "Indonesian, Ambonese Malay",
    "responseNote": "Senin - Sabtu (Jam WIT)",
    "responseNoteEn": "Monday - Saturday (WIT Hours)",
    "image": "/assets/sales/sales-ary.jpg",
    "phone": "[Isi Nomor Asli]"
  },
  {
    "id": "sales-3",
    "index": "03",
    "name": "Ayu",
    "role": "Sales Konsultan",
    "roleEn": "Sales Consultant",
    "showroom": "Showroom Passo, Ambon",
    "showroomEn": "Passo Showroom, Ambon",
    "coverage": "Kota Ambon, Passo & Maluku",
    "coverageEn": "Ambon City, Passo & Maluku",
    "languages": "Indonesia, Melayu Ambon",
    "languagesEn": "Indonesian, Ambonese Malay",
    "responseNote": "Senin - Sabtu (Jam WIT)",
    "responseNoteEn": "Monday - Saturday (WIT Hours)",
    "image": "/assets/sales/sales-ayu.jpg",
    "phone": "[Isi Nomor Asli]"
  },
  {
    "id": "sales-4",
    "index": "04",
    "name": "Malik",
    "role": "Sales Konsultan",
    "roleEn": "Sales Consultant",
    "showroom": "Showroom Passo, Ambon",
    "showroomEn": "Passo Showroom, Ambon",
    "coverage": "Kota Ambon, Passo & Maluku",
    "coverageEn": "Ambon City, Passo & Maluku",
    "languages": "Indonesia, Melayu Ambon",
    "languagesEn": "Indonesian, Ambonese Malay",
    "responseNote": "Senin - Sabtu (Jam WIT)",
    "responseNoteEn": "Monday - Saturday (WIT Hours)",
    "image": "/assets/sales/sales-malik.jpg",
    "phone": "[Isi Nomor Asli]"
  },
  {
    "id": "sales-5",
    "index": "05",
    "name": "Marcel",
    "role": "Sales Konsultan",
    "roleEn": "Sales Consultant",
    "showroom": "Showroom Passo, Ambon",
    "showroomEn": "Passo Showroom, Ambon",
    "coverage": "Kota Ambon, Passo & Maluku",
    "coverageEn": "Ambon City, Passo & Maluku",
    "languages": "Indonesia, Melayu Ambon",
    "languagesEn": "Indonesian, Ambonese Malay",
    "responseNote": "Senin - Sabtu (Jam WIT)",
    "responseNoteEn": "Monday - Saturday (WIT Hours)",
    "image": "/assets/sales/sales-marcel.jpg",
    "phone": "[Isi Nomor Asli]"
  },
  {
    "id": "sales-6",
    "index": "06",
    "name": "Onda",
    "role": "Sales Konsultan",
    "roleEn": "Sales Consultant",
    "showroom": "Showroom Passo, Ambon",
    "showroomEn": "Passo Showroom, Ambon",
    "coverage": "Kota Ambon, Passo & Maluku",
    "coverageEn": "Ambon City, Passo & Maluku",
    "languages": "Indonesia, Melayu Ambon",
    "languagesEn": "Indonesian, Ambonese Malay",
    "responseNote": "Senin - Sabtu (Jam WIT)",
    "responseNoteEn": "Monday - Saturday (WIT Hours)",
    "image": "/assets/sales/sales-onda.jpg",
    "phone": "[Isi Nomor Asli]"
  },
  {
    "id": "sales-7",
    "index": "07",
    "name": "Ryons",
    "role": "Sales Konsultan",
    "roleEn": "Sales Consultant",
    "showroom": "Showroom Passo, Ambon",
    "showroomEn": "Passo Showroom, Ambon",
    "coverage": "Kota Ambon, Passo & Maluku",
    "coverageEn": "Ambon City, Passo & Maluku",
    "languages": "Indonesia, Melayu Ambon",
    "languagesEn": "Indonesian, Ambonese Malay",
    "responseNote": "Senin - Sabtu (Jam WIT)",
    "responseNoteEn": "Monday - Saturday (WIT Hours)",
    "image": "/assets/sales/sales-ryons.jpg",
    "phone": "[Isi Nomor Asli]"
  },
  {
    "id": "sales-8",
    "index": "08",
    "name": "Thia",
    "role": "Sales Konsultan",
    "roleEn": "Sales Consultant",
    "showroom": "Showroom Passo, Ambon",
    "showroomEn": "Passo Showroom, Ambon",
    "coverage": "Kota Ambon, Passo & Maluku",
    "coverageEn": "Ambon City, Passo & Maluku",
    "languages": "Indonesia, Melayu Ambon",
    "languagesEn": "Indonesian, Ambonese Malay",
    "responseNote": "Senin - Sabtu (Jam WIT)",
    "responseNoteEn": "Monday - Saturday (WIT Hours)",
    "image": "/assets/sales/sales-thia.jpg",
    "phone": "[Isi Nomor Asli]"
  }
];

export const ARTICLES = [
  {
    slug: 'persiapan-servis-berkala-bengkel-resmi',
    date: '27 Desember 2026',
    dateEn: 'December 27, 2026',
    category: 'Panduan Servis',
    categoryEn: 'Service Guide',
    image: '/assets/sections/parts-workshop-macro.jpg',
    title: 'Tips Agar Servis Berkala Daihatsu di Passo Berjalan Lebih Cepat dan Tepat',
    titleEn: 'How to Prepare Your Daihatsu for Faster, Accurate Periodic Service at Passo',
    excerpt: 'Checklist sederhana sebelum membawa kendaraan Anda ke bengkel resmi Daihatsu Ambon supaya teknisi langsung menangani titik yang dibutuhkan.',
    excerptEn: 'A quick checklist before visiting the official Daihatsu Passo workshop so our technicians can inspect the exact points your car needs.',
    body: `
      <p>Merawat mobil sesuai interval kilometer membantu menjaga performa mesin, efisiensi bahan bakar, dan nilai jual kembali kendaraan Anda. Sebelum berkunjung ke bengkel resmi PT Kharisma Sentosa Daihatsu di kawasan Passo, Ambon, siapkan tiga hal berikut:</p>
      <ol>
        <li><strong>Catat gejala berkendara sejak awal.</strong> Perhatikan jika ada bunyi di bagian kaki-kaki saat melewati jalan berlubang, hembusan AC yang mulai berkurang, atau getaran halus ketika mengerem. Catatan singkat ini memudahkan kepala mekanik melakukan diagnosa tanpa menebak-nebak.</li>
        <li><strong>Sertakan buku servis dan riwayat penggantian komponen.</strong> Dengan riwayat yang jelas, tim servis bisa segera memetakan komponen fast-moving seperti oli mesin, filter oli, filter udara, dan kampas rem mana yang memang perlu diganti.</li>
        <li><strong>Ambil jadwal kedatangan lebih dulu.</strong> Anda dapat memesan slot kedatangan Senin sampai Sabtu (waktu WIT) melalui halaman <a href="/servis.html" style="color:var(--accent); font-weight:700;">Booking Servis Bengkel</a> atau menghubungi kantor kami di (0911) 3682299 untuk menghindari antrean panjang.</li>
      </ol>
      <p><em>Catatan: Seluruh artikel panduan dapat disesuaikan dan ditambah secara berkala melalui Dashboard WordPress dealer.</em></p>
    `,
    bodyEn: `
      <p>Maintaining your Daihatsu on schedule preserves engine responsiveness, fuel economy, and resale value. Before visiting the official PT Kharisma Sentosa workshop in Passo, Ambon, prepare these three items:</p>
      <ol>
        <li><strong>Note any driving symptoms early.</strong> Take note of suspension noises over uneven roads, weaker cabin cooling, or subtle brake pedal vibration so our lead mechanic can pinpoint the cause immediately.</li>
        <li><strong>Bring your service booklet and parts replacement history.</strong> Clear records help technicians verify when fast-moving items such as engine oil, filters, and brake pads are genuinely due.</li>
        <li><strong>Reserve your arrival slot in advance.</strong> Book a Monday to Saturday (WIT) workshop slot on our <a href="/servis.html" style="color:var(--accent); font-weight:700;">Service Booking</a> page or call (0911) 3682299 to minimize waiting time.</li>
      </ol>
      <p><em>Note: Guide articles are managed and updated regularly via the dealer WordPress Dashboard.</em></p>
    `
  },
  {
    slug: 'pertimbangan-memilih-mobil-keluarga-ambon',
    date: '20 Desember 2026',
    dateEn: 'December 20, 2026',
    category: 'Tips Pembelian',
    categoryEn: 'Buying Tips',
    image: '/assets/sections/promo-finance-brochure.jpg',
    title: 'Memilih Sigra, All New Xenia, atau Terios untuk Jalanan Ambon & Maluku',
    titleEn: 'Choosing Sigra, All New Xenia, or Terios for Ambon & Maluku Roads',
    excerpt: 'Membandingkan kapasitas kabin, ground clearance, dan karakter mesin tiga mobil keluarga favorit Daihatsu agar sesuai rute harian Anda.',
    excerptEn: 'Compare cabin space, ground clearance, and engine character across three popular Daihatsu 7-seaters for your daily route.',
    body: `
      <p>Setiap keluarga di Ambon memiliki kebutuhan rute dan kapasitas yang berbeda. Agar tidak salah pilih sebelum menentukan uang muka atau memesan test drive, bandingkan karakter ketiganya:</p>
      <ul>
        <li><strong>New Sigra (7 Penumpang):</strong> Cocok untuk keluarga muda dan penggunaan dalam kota. Dimensinya ringkas dengan pilihan mesin 1.0L maupun 1.2L yang ekonomis untuk antar-jemput sekolah dan kantor.</li>
        <li><strong>All New Xenia (7 Penumpang):</strong> Menawarkan ruang kaki dan bagasi yang lebih luas untuk perjalanan akhir pekan sekeluarga, lengkap dengan opsi mesin 1.3L dan 1.5L serta transmisi CVT yang halus.</li>
        <li><strong>New Terios (7 Penumpang):</strong> Memadukan daya angkut 7 penumpang dengan postur SUV tinggi, ideal bagi Anda yang sering melewati jalanan pesisir, genangan hujan, atau kontur menanjak di luar pusat kota.</li>
      </ul>
      <p>Masih ragu di antara dua model? Coba fitur <a href="/katalog.html#bandingkan" style="color:var(--accent); font-weight:700;">Bandingkan 2 Unit</a> di Katalog Mobil atau jadwalkan konsultasi langsung di halaman <a href="/tim-sales.html" style="color:var(--accent); font-weight:700;">Tim Sales Ambon</a>.</p>
    `,
    bodyEn: `
      <p>Every family in Ambon drives different terrain and carries different passenger loads. Before finalizing your down payment or booking a test drive, compare these three 7-seaters:</p>
      <ul>
        <li><strong>New Sigra (7 Passengers):</strong> Ideal for young families and urban errands, featuring compact dimensions and fuel-sipping 1.0L or 1.2L engines.</li>
        <li><strong>All New Xenia (7 Passengers):</strong> Delivers generous rear legroom and cargo versatility for weekend family trips, paired with 1.3L or 1.5L engines and smooth CVT.</li>
        <li><strong>New Terios (7 Passengers):</strong> Combines 7-seat capacity with a high-clearance SUV stance built for coastal routes, heavy rain, and hilly Maluku grades.</li>
      </ul>
      <p>Still undecided between two models? Try our <a href="/katalog.html#bandingkan" style="color:var(--accent); font-weight:700;">Compare 2 Units</a> tool or reach out on the <a href="/tim-sales.html" style="color:var(--accent); font-weight:700;">Ambon Sales Team</a> page.</p>
    `
  },
  {
    slug: 'mengenal-layanan-3s-daihatsu-passo',
    date: '14 Desember 2026',
    dateEn: 'December 14, 2026',
    category: 'Info Dealer',
    categoryEn: 'Dealer Info',
    image: '/assets/sections/fleet-niaga-logistics.jpg',
    title: 'Layanan 3S & Armada Niaga Gran Max di PT Kharisma Sentosa Ambon',
    titleEn: '3S Facilities & Gran Max Commercial Fleet at PT Kharisma Sentosa Ambon',
    excerpt: 'Mengurus pembelian unit pribadi maupun armada usaha, perawatan berkala, hingga suku cadang asli Daihatsu dalam satu lokasi di Passo.',
    excerptEn: 'Handle personal vehicle purchases, commercial fleet orders, periodic servicing, and genuine parts under one roof in Passo.',
    body: `
      <p>Kehadiran fasilitas terpadu <strong>3S (Sales, Service, Spare Parts)</strong> di Jl. Laksdya Leo Wattimena, Passo, Kecamatan Baguala memudahkan pemilik mobil pribadi maupun pelaku usaha di Ambon untuk mengurus seluruh kebutuhan kendaraan dalam satu alamat:</p>
      <ul>
        <li><strong>Sales (Penjualan Ritel &amp; Niaga):</strong> Melayani konsultasi pembelian tunai, pembiayaan kredit, tukar tambah unit lama, hingga pengadaan armada niaga seperti Gran Max Pick Up, Minibus, dan Luxio bagi bisnis distribusi maupun instansi.</li>
        <li><strong>Service (Bengkel Resmi):</strong> Penanganan servis berkala, perawatan AC, sistem rem, hingga diagnosa kelistrikan dan mesin oleh teknisi terlatih sesuai standar Daihatsu.</li>
        <li><strong>Spare Parts (Suku Cadang Asli):</strong> Pemesanan komponen asli yang presisi sesuai model dan tahun produksi kendaraan Anda.</li>
      </ul>
      <p>Cek jam operasional WIT dan peta rute menuju showroom kami di halaman <a href="/lokasi.html" style="color:var(--accent); font-weight:700;">Lokasi Showroom Passo</a>.</p>
    `,
    bodyEn: `
      <p>Our integrated <strong>3S (Sales, Service, Spare Parts)</strong> center on Jl. Laksdya Leo Wattimena in Passo, Baguala allows both private owners and business operators to cover every vehicle need in one stop:</p>
      <ul>
        <li><strong>Sales (Retail &amp; Commercial):</strong> Consultation for cash purchases, credit financing, trade-ins, and Gran Max Pick Up, Minibus, and Luxio commercial fleet procurement.</li>
        <li><strong>Service (Official Workshop):</strong> Periodic maintenance, A/C care, brake servicing, and electrical or engine diagnostics by Daihatsu-certified technicians.</li>
        <li><strong>Spare Parts (Genuine Parts):</strong> Precision OEM parts ordering matched to your exact Daihatsu model and production year.</li>
      </ul>
      <p>Check WIT operating hours and directions on our <a href="/lokasi.html" style="color:var(--accent); font-weight:700;">Passo Showroom Location</a> page.</p>
    `
  },
  {
    slug: 'checklist-dokumen-kredit-mobil-daihatsu-ambon',
    date: '08 Desember 2026',
    dateEn: 'December 8, 2026',
    category: 'Panduan Kredit',
    categoryEn: 'Credit Guide',
    image: '/assets/sections/leasing-desk-brochure.jpg',
    title: 'Syarat Dokumen Pengajuan Kredit Mobil Daihatsu di Ambon agar Cepat Disetujui',
    titleEn: 'Required Documents for Faster Daihatsu Car Credit Approval in Ambon',
    excerpt: 'Daftar kelengkapan berkas untuk pemohon perorangan maupun pelaku usaha sebelum mengajukan simulasi DP dan cicilan melalui leasing.',
    excerptEn: 'Essential document checklist for individual buyers and business owners before submitting a financing simulation.',
    body: `
      <p>Proses pengajuan kredit mobil baru umumnya berlangsung jauh lebih cepat apabila berkas dasar sudah lengkap sebelum tim survei leasing melakukan verifikasi. Berikut daftar dokumen yang perlu disiapkan:</p>
      <ul>
        <li><strong>Pemohon Perorangan / Karyawan:</strong> KTP pemohon (serta KTP pasangan bila sudah menikah), Kartu Keluarga, NPWP, bukti domisili atau rekening listrik/PBB, serta slip gaji 3 bulan terakhir atau surat keterangan penghasilan.</li>
        <li><strong>Pemohon Wiraswasta / Pemilik Usaha:</strong> KTP pemohon &amp; pasangan, Kartu Keluarga, NPWP, mutasi rekening koran 3 bulan terakhir, serta dokumen legalitas usaha (NIB / SKU / SIUP) sesuai ketentuan lembaga pembiayaan.</li>
        <li><strong>Menentukan Gambaran Unit &amp; Penawaran Resmi:</strong> Konfirmasikan tipe kendaraan serta harga OTR Ambon final langsung bersama <a href="/tim-sales.html" style="color:var(--accent); font-weight:700;">konsultan sales kami</a> atau melalui halaman <a href="/kontak.html" style="color:var(--accent); font-weight:700;">Hubungi Kami</a>.</li>
      </ul>
      <p><em>Catatan: Ketentuan uang muka, suku bunga, dan persyaratan dokumen mengikuti verifikasi resmi lembaga pembiayaan rekanan dealer di Ambon.</em></p>
    `,
    bodyEn: `
      <p>New-car financing approval moves noticeably faster when core documents are ready prior to leasing verification. Prepare the following files:</p>
      <ul>
        <li><strong>Individual / Salaried Applicants:</strong> Applicant ID (KTP) and spouse ID if married, Family Card (KK), Tax ID (NPWP), proof of residence, and last 3 months of pay slips or income statements.</li>
        <li><strong>Business Owners / Self-Employed:</strong> Applicant &amp; spouse ID, Family Card (KK), NPWP, 3-month bank statements, and business registration documents (NIB / SKU / SIUP).</li>
        <li><strong>Confirming Final Ambon OTR &amp; Terms:</strong> Verify unit availability and official leasing figures directly with our <a href="/tim-sales.html" style="color:var(--accent); font-weight:700;">sales consultants</a> or via our <a href="/kontak.html" style="color:var(--accent); font-weight:700;">Contact Us</a> page.</li>
      </ul>
      <p><em>Note: Minimum down payment ratios, interest rates, and eligibility remain subject to verification by partner leasing institutions.</em></p>
    `
  }
];

export const FAQS = [
  {
    id: 1,
    question: 'Di mana alamat showroom & bengkel Daihatsu Kharisma Sentosa Ambon?',
    questionEn: 'Where is Daihatsu Kharisma Sentosa Ambon showroom & workshop located?',
    answer: 'Berlokasi di Jl. Laksdya Leo Wattimena, Kelurahan Passo, Kecamatan Baguala, Kota Ambon, Maluku 97232 (satu lokasi terpadu untuk penjualan, bengkel, dan suku cadang).',
    answerEn: 'Located at Jl. Laksdya Leo Wattimena, Passo, Baguala, Ambon City, Maluku 97232 (one integrated 3S location for Sales, Service, and Genuine Spare Parts).',
    keywords: ['alamat', 'lokasi', 'showroom', 'passo', 'baguala', 'maps', 'dimana', 'address', 'location', 'where'],
    suggested: true
  },
  {
    id: 2,
    question: 'Kapan jam buka showroom dan bengkel resmi Ambon?',
    questionEn: 'What are the showroom & workshop operating hours in Ambon?',
    answer: 'Buka Senin sampai Jumat pukul 08.00 - 16.30 WIT, dan Sabtu pukul 08.00 - 12.00 WIT. Tutup pada hari Minggu dan libur nasional.',
    answerEn: 'Open Monday to Friday 08:00 - 16:30 WIT, and Saturday 08:00 - 12:00 WIT. Closed on Sundays and national holidays.',
    keywords: ['jam buka', 'operasional', 'tutup', 'sabtu', 'minggu', 'wit', 'jadwal', 'hours', 'open', 'close', 'schedule'],
    suggested: true
  },
  {
    id: 3,
    question: 'Bagaimana cara cek harga OTR Ambon dan promo terbaru?',
    questionEn: 'How can I check Ambon OTR prices and current promotions?',
    answer: 'Harga di katalog merupakan estimasi awal. Pilih model yang Anda minati di Katalog Mobil, lalu hubungi tim sales kami atau kantor (0911) 3682299 untuk rincian OTR Ambon, diskon, dan ketersediaan warna.',
    answerEn: 'Prices shown in the catalog are starting references. Select a model in our Vehicle Catalog, then reach out to our sales team or call (0911) 3682299 for final Ambon OTR pricing, active discounts, and color stock.',
    keywords: ['harga', 'otr', 'pricelist', 'biaya', 'promo', 'diskon', 'price', 'cost', 'discount', 'promotion'],
    suggested: true
  },
  {
    id: 4,
    question: 'Bagaimana rincian pembelian dan syarat dokumen kredit di Ambon?',
    questionEn: 'What documents are required for purchasing a new Daihatsu in Ambon?',
    answer: 'Syarat umum meliputi KTP pemohon/pasangan, KK, NPWP, bukti tempat tinggal, serta bukti penghasilan atau rekening koran usaha. Hubungi tim sales Passo untuk rincian harga OTR Ambon dan opsi pembiayaan resmi terbaru.',
    answerEn: 'Standard documents include applicant/spouse ID (KTP), Family Card (KK), NPWP, proof of address, and income or bank statements. Contact our Passo sales team for current Ambon OTR pricing and official financing details.',
    keywords: ['kredit', 'cicilan', 'dp', 'uang muka', 'tenor', 'syarat kredit', 'credit', 'financing', 'installment', 'down payment', 'dokumen'],
    suggested: true
  },
  {
    id: 5,
    question: 'Bagaimana cara booking jadwal servis atau cek suku cadang?',
    questionEn: 'How do I book a workshop service slot or check genuine spare parts?',
    answer: 'Gunakan formulir online di halaman Servis & Bengkel pada menu Layanan untuk memilih tanggal dan jam kedatangan (WIT), atau telepon langsung ke (0911) 3682299.',
    answerEn: 'Use our online booking form on the Service & Workshop page under Services to pick a date and WIT arrival slot, or call (0911) 3682299 directly.',
    keywords: ['servis', 'service', 'bengkel', 'booking', 'oli', 'perawatan', 'sparepart', 'suku cadang', 'workshop', 'maintenance', 'parts'],
    suggested: true
  },
  {
    id: 6,
    question: 'Bagaimana cara jadwalkan test drive di showroom Passo?',
    questionEn: 'How do I schedule a test drive at the Passo showroom?',
    answer: 'Anda dapat menjadwalkan test drive langsung di showroom Passo (Senin - Sabtu WIT) melalui halaman Hubungi Kami atau dengan memilih konsultan di Tim Sales.',
    answerEn: 'You can schedule a test drive at our Passo showroom (Monday - Saturday WIT) through the Contact Us form or by selecting a consultant on our Sales Team page.',
    keywords: ['test drive', 'uji coba', 'coba mobil'],
    suggested: false
  },
  {
    id: 7,
    question: 'Apakah melayani pembelian untuk wilayah Seram & luar Pulau Ambon?',
    questionEn: 'Do you serve buyers from Seram Island & outside Ambon Island?',
    answer: 'Tim kami melayani koordinasi pembelian, dokumen STNK/BPKB, dan pengiriman untuk wilayah Kota Ambon, Pulau Seram, serta area Maluku. Hubungi tim sales untuk cek alur wilayah Anda.',
    answerEn: 'Yes, our team coordinates purchases, vehicle registration (STNK/BPKB), and delivery logistics across Ambon City, Seram Island, and wider Maluku.',
    keywords: ['seram', 'masohi', 'luar pulau', 'luar kota', 'maluku', 'pengiriman', 'kirim', 'stnk', 'bpkb', 'cabang', 'delivery', 'shipping'],
    suggested: false
  },
  {
    id: 8,
    question: 'Apakah tersedia pengadaan armada usaha Gran Max & Luxio?',
    questionEn: 'Are Gran Max & Luxio commercial fleet orders available?',
    answer: 'Ya, PT Kharisma Sentosa melayani pengadaan armada niaga Gran Max Pick Up, Minibus, dan Luxio untuk usaha maupun instansi. Konsultasi unit usaha dapat dipilih melalui menu Tim Sales.',
    answerEn: 'Yes, PT Kharisma Sentosa handles Gran Max Pick Up, Minibus, and Luxio fleet orders for businesses and institutions. Discuss fleet options via our Sales Team page.',
    keywords: ['armada', 'fleet', 'niaga', 'perusahaan', 'instansi', 'koperasi', 'usaha', 'karoseri', 'box', 'commercial', 'business'],
    suggested: false
  }
];
