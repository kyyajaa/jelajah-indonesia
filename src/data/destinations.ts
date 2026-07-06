export type Region =
  | 'Bali & Nusa Tenggara'
  | 'Jawa'
  | 'Sumatra'
  | 'Sulawesi'
  | 'Papua'

export interface Highlight {
  title: string
  desc: string
}

export interface Destination {
  id: string
  slug: string
  nama: string
  lokasi: string
  region: Region
  kategori: ('Pantai' | 'Gunung' | 'Budaya' | 'Bawah Laut' | 'Danau' | 'Alam')[]
  gambar: string
  galeri: string[]
  hargaMulai: number
  rating: number
  ulasan: number
  durasi: string
  ringkas: string
  deskripsi: string
  koordinat: string
  cuaca: string
  waktuTerbaik: string
  highlights: Highlight[]
  aktivitas: string[]
  populer?: boolean
}

const img = (name: string) => `/images/${name}.jpg`

export const destinations: Destination[] = [
  {
    id: 'raja-ampat',
    slug: 'raja-ampat',
    nama: 'Raja Ampat',
    lokasi: 'Papua Barat Daya',
    region: 'Papua',
    kategori: ['Bawah Laut', 'Pantai', 'Alam'],
    gambar: img('raja-ampat'),
    galeri: [img('raja-ampat'), img('coral'), img('diving'), img('padar')],
    hargaMulai: 8500000,
    rating: 4.9,
    ulasan: 1284,
    durasi: '5 Hari 4 Malam',
    populer: true,
    ringkas:
      'Surga tersembunyi dengan gugusan karst hijau dan biodiversitas laut terkaya di dunia.',
    deskripsi:
      'Raja Ampat adalah permata di ujung timur Indonesia — sebuah kepulauan yang menyimpan lebih dari 1.500 pulau kecil, laguna biru toska, serta terumbu karang paling beragam di planet ini. Berkano di antara tebing karst Piaynemo, menyelam bersama manta, atau sekadar menikmati sunrise di atas dermaga kayu; setiap momen di sini terasa seperti mimpi.',
    koordinat: '0.2346° S, 130.5250° E',
    cuaca: '27–31°C, tropis lembap',
    waktuTerbaik: 'Oktober – April',
    highlights: [
      { title: 'Piaynemo Viewpoint', desc: 'Panorama gugusan pulau karst ikonik dari puncak.' },
      { title: 'Manta Point', desc: 'Berenang bersama pari manta raksasa di Manta Sandy.' },
      { title: 'Desa Arborek', desc: 'Kehidupan bahari otentik masyarakat Papua.' },
    ],
    aktivitas: ['Diving', 'Snorkeling', 'Island Hopping', 'Birdwatching', 'Kayak'],
  },
  {
    id: 'bali-ubud',
    slug: 'bali-ubud',
    nama: 'Ubud, Bali',
    lokasi: 'Gianyar, Bali',
    region: 'Bali & Nusa Tenggara',
    kategori: ['Budaya', 'Alam'],
    gambar: img('bali'),
    galeri: [img('bali'), img('rice-wide'), img('kecak'), img('tanah-lot')],
    hargaMulai: 2750000,
    rating: 4.8,
    ulasan: 3021,
    durasi: '4 Hari 3 Malam',
    populer: true,
    ringkas:
      'Jantung seni & spiritual Bali dengan sawah terasering hijau dan budaya yang hidup.',
    deskripsi:
      'Ubud adalah pusat kebudayaan Bali — tempat di mana terasering sawah Tegallalang berpadu dengan galeri seni, pura kuno, dan yoga retreat. Nikmati pagi berkabut di antara pematang sawah, saksikan tarian Kecak di bawah langit senja, lalu manjakan diri dengan spa tradisional Bali.',
    koordinat: '8.5069° S, 115.2625° E',
    cuaca: '24–30°C, sejuk pegunungan',
    waktuTerbaik: 'April – Oktober',
    highlights: [
      { title: 'Terasering Tegallalang', desc: 'Sawah berundak hijau yang memukau.' },
      { title: 'Tari Kecak', desc: 'Pertunjukan api & suara yang magis di Uluwatu.' },
      { title: 'Sacred Monkey Forest', desc: 'Hutan lindung dengan pura kuno.' },
    ],
    aktivitas: ['Yoga', 'Rice Field Trekking', 'Art Tour', 'Spa', 'Cooking Class'],
  },
  {
    id: 'labuan-bajo',
    slug: 'labuan-bajo-komodo',
    nama: 'Labuan Bajo & Komodo',
    lokasi: 'Nusa Tenggara Timur',
    region: 'Bali & Nusa Tenggara',
    kategori: ['Pantai', 'Alam', 'Bawah Laut'],
    gambar: img('komodo'),
    galeri: [img('komodo'), img('padar'), img('padar-path'), img('komodo-alt')],
    hargaMulai: 6200000,
    rating: 4.9,
    ulasan: 1876,
    durasi: '4 Hari 3 Malam',
    populer: true,
    ringkas:
      'Rumah komodo, Pink Beach, dan panorama Pulau Padar yang legendaris.',
    deskripsi:
      'Gerbang menuju Taman Nasional Komodo, Labuan Bajo menawarkan petualangan tak terlupakan: berjumpa langsung dengan komodo, mendaki Pulau Padar untuk panorama tiga teluk, hingga bersantai di Pink Beach berpasir merah muda. Sempurna untuk pecinta laut dan fotografi.',
    koordinat: '8.4964° S, 119.8877° E',
    cuaca: '26–33°C, kering & cerah',
    waktuTerbaik: 'April – November',
    highlights: [
      { title: 'Pulau Padar', desc: 'Trekking ke viewpoint tiga teluk paling ikonik.' },
      { title: 'Pink Beach', desc: 'Pantai berpasir merah muda yang langka.' },
      { title: 'Pulau Komodo', desc: 'Bertemu naga purba di habitat aslinya.' },
    ],
    aktivitas: ['Live-on-boat', 'Snorkeling', 'Trekking', 'Wildlife', 'Sunset Cruise'],
  },
  {
    id: 'bromo',
    slug: 'gunung-bromo',
    nama: 'Gunung Bromo',
    lokasi: 'Jawa Timur',
    region: 'Jawa',
    kategori: ['Gunung', 'Alam'],
    gambar: img('bromo'),
    galeri: [img('bromo'), img('bromo-alt'), img('waterfall'), img('ijen')],
    hargaMulai: 1850000,
    rating: 4.8,
    ulasan: 2543,
    durasi: '3 Hari 2 Malam',
    populer: true,
    ringkas: 'Matahari terbit di atas lautan awan dan kaldera vulkanik yang dramatis.',
    deskripsi:
      'Menyaksikan matahari terbit dari Penanjakan, dengan siluet Gunung Bromo, Batok, dan Semeru menyembul di atas lautan awan, adalah pengalaman spiritual. Susuri lautan pasir berbisik dengan jip, daki tangga menuju kawah aktif, dan rasakan keajaiban alam Jawa Timur.',
    koordinat: '7.9425° S, 112.9530° E',
    cuaca: '5–18°C, dingin pagi hari',
    waktuTerbaik: 'Mei – September',
    highlights: [
      { title: 'Sunrise Penanjakan', desc: 'Panorama lautan awan legendaris.' },
      { title: 'Kawah Bromo', desc: 'Mendaki tepi kawah vulkanik aktif.' },
      { title: 'Bukit Teletubbies', desc: 'Padang savana hijau nan luas.' },
    ],
    aktivitas: ['Jeep Tour', 'Sunrise Hunting', 'Hiking', 'Fotografi', 'Camping'],
  },
  {
    id: 'nusa-penida',
    slug: 'nusa-penida',
    nama: 'Nusa Penida',
    lokasi: 'Klungkung, Bali',
    region: 'Bali & Nusa Tenggara',
    kategori: ['Pantai', 'Alam', 'Bawah Laut'],
    gambar: img('nusa-penida'),
    galeri: [img('nusa-penida'), img('gili'), img('diving'), img('tanah-lot')],
    hargaMulai: 1950000,
    rating: 4.7,
    ulasan: 2210,
    durasi: '2 Hari 1 Malam',
    ringkas: 'Tebing Kelingking yang ikonik dan air laut sebening kristal.',
    deskripsi:
      'Nusa Penida memikat dengan tebing dramatis dan pantai tersembunyi. Kelingking Beach dengan bentuk tebing menyerupai dinosaurus menjadi ikon Instagram dunia. Berenang bersama manta di Manta Bay, jelajahi Angel’s Billabong, dan saksikan Broken Beach yang memesona.',
    koordinat: '8.7274° S, 115.5444° E',
    cuaca: '26–31°C, tropis',
    waktuTerbaik: 'April – Oktober',
    highlights: [
      { title: 'Kelingking Beach', desc: 'Tebing ikonik berbentuk T-Rex.' },
      { title: 'Angel’s Billabong', desc: 'Kolam alami tepi tebing.' },
      { title: 'Manta Bay', desc: 'Snorkeling bersama pari manta.' },
    ],
    aktivitas: ['Island Tour', 'Snorkeling', 'Cliff View', 'Fotografi', 'Beach Hopping'],
  },
  {
    id: 'raja-borobudur',
    slug: 'borobudur',
    nama: 'Candi Borobudur',
    lokasi: 'Magelang, Jawa Tengah',
    region: 'Jawa',
    kategori: ['Budaya', 'Alam'],
    gambar: img('borobudur'),
    galeri: [img('borobudur'), img('prambanan'), img('kecak'), img('bromo')],
    hargaMulai: 1450000,
    rating: 4.9,
    ulasan: 4102,
    durasi: '3 Hari 2 Malam',
    populer: true,
    ringkas: 'Candi Buddha terbesar di dunia, warisan dunia UNESCO yang megah.',
    deskripsi:
      'Dibangun pada abad ke-9, Borobudur adalah monumen Buddha terbesar di dunia — mahakarya arsitektur dengan 2.672 panel relief dan 504 arca Buddha. Saksikan sunrise keemasan dari puncak stupa, lalu lanjutkan ke Candi Prambanan yang tak kalah memukau.',
    koordinat: '7.6079° S, 110.2038° E',
    cuaca: '22–32°C, tropis',
    waktuTerbaik: 'Mei – September',
    highlights: [
      { title: 'Sunrise Borobudur', desc: 'Cahaya keemasan menyapa stupa kuno.' },
      { title: 'Relief Karmawibhangga', desc: 'Ribuan panel relief bersejarah.' },
      { title: 'Candi Prambanan', desc: 'Kompleks candi Hindu megah.' },
    ],
    aktivitas: ['Heritage Tour', 'Sunrise', 'Cycling', 'Fotografi', 'Kuliner Jawa'],
  },
  {
    id: 'danau-toba',
    slug: 'danau-toba',
    nama: 'Danau Toba',
    lokasi: 'Sumatra Utara',
    region: 'Sumatra',
    kategori: ['Danau', 'Budaya', 'Alam'],
    gambar: img('toba'),
    galeri: [img('toba'), img('toba-aerial'), img('waterfall'), img('rice-wide')],
    hargaMulai: 2400000,
    rating: 4.7,
    ulasan: 987,
    durasi: '4 Hari 3 Malam',
    ringkas: 'Danau vulkanik terbesar di dunia dengan budaya Batak yang kaya.',
    deskripsi:
      'Danau Toba adalah kaldera raksasa hasil letusan supervolcano — danau vulkanik terbesar di dunia dengan Pulau Samosir di tengahnya. Rasakan kehangatan budaya Batak, kunjungi desa adat, nikmati udara sejuk pegunungan, dan berenang di air danau yang jernih.',
    koordinat: '2.6845° N, 98.8756° E',
    cuaca: '17–28°C, sejuk',
    waktuTerbaik: 'Sepanjang tahun',
    highlights: [
      { title: 'Pulau Samosir', desc: 'Pulau di tengah danau dengan budaya Batak.' },
      { title: 'Desa Adat Tomok', desc: 'Rumah bolon & makam raja Batak.' },
      { title: 'Bukit Holbung', desc: 'Panorama danau dari perbukitan hijau.' },
    ],
    aktivitas: ['Cultural Tour', 'Berenang', 'Cycling', 'Kuliner Batak', 'Fotografi'],
  },
  {
    id: 'kawah-ijen',
    slug: 'kawah-ijen',
    nama: 'Kawah Ijen',
    lokasi: 'Banyuwangi, Jawa Timur',
    region: 'Jawa',
    kategori: ['Gunung', 'Alam'],
    gambar: img('ijen'),
    galeri: [img('ijen'), img('bromo'), img('bromo-alt'), img('waterfall')],
    hargaMulai: 1650000,
    rating: 4.8,
    ulasan: 1345,
    durasi: '2 Hari 1 Malam',
    ringkas: 'Fenomena blue fire langka dan danau kawah biru toska.',
    deskripsi:
      'Kawah Ijen menyimpan salah satu keajaiban alam paling langka di dunia — blue fire, api biru yang hanya muncul di dua tempat di bumi. Daki di tengah malam, saksikan nyala api belerang biru, lalu lihat matahari terbit menyinari danau kawah asam berwarna toska yang memukau.',
    koordinat: '8.0583° S, 114.2417° E',
    cuaca: '10–20°C, dingin',
    waktuTerbaik: 'Juli – September',
    highlights: [
      { title: 'Blue Fire', desc: 'Api biru langka di tengah malam.' },
      { title: 'Danau Kawah', desc: 'Danau asam toska terbesar di dunia.' },
      { title: 'Penambang Belerang', desc: 'Menyaksikan kehidupan penambang tradisional.' },
    ],
    aktivitas: ['Night Hiking', 'Blue Fire Tour', 'Sunrise', 'Fotografi', 'Trekking'],
  },
]

export const getDestinationBySlug = (slug: string) =>
  destinations.find((d) => d.slug === slug)

export const allKategori = [
  'Semua',
  'Pantai',
  'Gunung',
  'Budaya',
  'Bawah Laut',
  'Danau',
  'Alam',
] as const

export const allRegion: (Region | 'Semua')[] = [
  'Semua',
  'Bali & Nusa Tenggara',
  'Jawa',
  'Sumatra',
  'Sulawesi',
  'Papua',
]
