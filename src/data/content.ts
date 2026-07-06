export interface Paket {
  id: string
  nama: string
  destinasi: string
  gambar: string
  durasi: string
  harga: number
  hargaCoret?: number
  rating: number
  ulasan: number
  kategori: 'Petualangan' | 'Keluarga' | 'Honeymoon' | 'Budaya' | 'Mewah'
  termasuk: string[]
  itinerary: { hari: string; judul: string; detail: string }[]
  populer?: boolean
}

const img = (name: string) => `/images/${name}.jpg`

export const pakets: Paket[] = [
  {
    id: 'pkt-raja-ampat',
    nama: 'Raja Ampat Explorer',
    destinasi: 'Raja Ampat, Papua Barat Daya',
    gambar: img('raja-ampat'),
    durasi: '5 Hari 4 Malam',
    harga: 8500000,
    hargaCoret: 10200000,
    rating: 4.9,
    ulasan: 342,
    kategori: 'Petualangan',
    populer: true,
    termasuk: ['Tiket pesawat PP', 'Hotel bintang 4', 'Live-on-boat 2 malam', 'Peralatan diving', 'Guide profesional', 'Makan 3x sehari'],
    itinerary: [
      { hari: 'Hari 1', judul: 'Kedatangan di Sorong', detail: 'Penjemputan bandara, transfer ke pelabuhan dan speedboat menuju Waisai.' },
      { hari: 'Hari 2', judul: 'Piaynemo & Star Lagoon', detail: 'Trekking ke viewpoint Piaynemo, snorkeling di laguna bintang.' },
      { hari: 'Hari 3', judul: 'Manta Point & Arborek', detail: 'Diving bersama manta, kunjungan desa wisata Arborek.' },
      { hari: 'Hari 4', judul: 'Wayag Island Hopping', detail: 'Menjelajahi gugusan karst ikonik Wayag.' },
      { hari: 'Hari 5', judul: 'Kepulangan', detail: 'Sarapan, transfer ke Sorong, penerbangan pulang.' },
    ],
  },
  {
    id: 'pkt-bali',
    nama: 'Bali Cultural Escape',
    destinasi: 'Ubud & Bali Selatan',
    gambar: img('bali'),
    durasi: '4 Hari 3 Malam',
    harga: 2750000,
    hargaCoret: 3400000,
    rating: 4.8,
    ulasan: 891,
    kategori: 'Budaya',
    populer: true,
    termasuk: ['Hotel butik Ubud', 'Sarapan setiap hari', 'Tari Kecak Uluwatu', 'Cooking class', 'Transportasi AC', 'Guide lokal'],
    itinerary: [
      { hari: 'Hari 1', judul: 'Tiba di Bali', detail: 'Transfer ke Ubud, welcome dinner tradisional.' },
      { hari: 'Hari 2', judul: 'Ubud Cultural Tour', detail: 'Tegallalang, Monkey Forest, pasar seni & cooking class.' },
      { hari: 'Hari 3', judul: 'Uluwatu & Kecak', detail: 'Pura Uluwatu, sunset & pertunjukan tari Kecak.' },
      { hari: 'Hari 4', judul: 'Kepulangan', detail: 'Belanja oleh-oleh, transfer ke bandara.' },
    ],
  },
  {
    id: 'pkt-komodo',
    nama: 'Komodo Sailing Adventure',
    destinasi: 'Labuan Bajo, NTT',
    gambar: img('komodo'),
    durasi: '4 Hari 3 Malam',
    harga: 6200000,
    rating: 4.9,
    ulasan: 456,
    kategori: 'Petualangan',
    populer: true,
    termasuk: ['Phinisi boat', 'Full board', 'Ranger Komodo', 'Snorkeling gear', 'Dokumentasi drone', 'Transfer bandara'],
    itinerary: [
      { hari: 'Hari 1', judul: 'Labuan Bajo', detail: 'Check-in kapal phinisi, sunset di Pulau Kelor.' },
      { hari: 'Hari 2', judul: 'Padar & Pink Beach', detail: 'Trekking Padar sunrise, bersantai di Pink Beach.' },
      { hari: 'Hari 3', judul: 'Pulau Komodo', detail: 'Bertemu komodo, snorkeling di Taka Makassar.' },
      { hari: 'Hari 4', judul: 'Kepulangan', detail: 'Manjarite snorkeling, kembali ke Labuan Bajo.' },
    ],
  },
  {
    id: 'pkt-bromo',
    nama: 'Bromo Sunrise Journey',
    destinasi: 'Gunung Bromo, Jawa Timur',
    gambar: img('bromo'),
    durasi: '3 Hari 2 Malam',
    harga: 1850000,
    hargaCoret: 2300000,
    rating: 4.8,
    ulasan: 673,
    kategori: 'Petualangan',
    termasuk: ['Hotel dekat Bromo', 'Jeep 4WD', 'Tiket masuk TNBTS', 'Sarapan', 'Guide sunrise', 'Transfer Surabaya/Malang'],
    itinerary: [
      { hari: 'Hari 1', judul: 'Menuju Bromo', detail: 'Transfer ke Cemoro Lawang, istirahat & persiapan.' },
      { hari: 'Hari 2', judul: 'Sunrise & Kawah', detail: 'Jeep dini hari, sunrise Penanjakan, kawah & lautan pasir.' },
      { hari: 'Hari 3', judul: 'Kepulangan', detail: 'Air terjun Madakaripura, kembali ke kota.' },
    ],
  },
  {
    id: 'pkt-toba',
    nama: 'Toba Heritage Retreat',
    destinasi: 'Danau Toba, Sumatra Utara',
    gambar: img('toba'),
    durasi: '4 Hari 3 Malam',
    harga: 2400000,
    rating: 4.7,
    ulasan: 214,
    kategori: 'Keluarga',
    termasuk: ['Resort tepi danau', 'Sarapan', 'Ferry Samosir', 'Cultural tour', 'Transportasi', 'Guide Batak'],
    itinerary: [
      { hari: 'Hari 1', judul: 'Medan – Parapat', detail: 'Perjalanan darat, sunset di tepi Danau Toba.' },
      { hari: 'Hari 2', judul: 'Pulau Samosir', detail: 'Ferry ke Samosir, desa adat Tomok & Ambarita.' },
      { hari: 'Hari 3', judul: 'Bukit Holbung', detail: 'Trekking bukit, panorama danau, berenang.' },
      { hari: 'Hari 4', judul: 'Kepulangan', detail: 'Belanja ulos, transfer ke Medan.' },
    ],
  },
  {
    id: 'pkt-honeymoon',
    nama: 'Nusa Penida Honeymoon',
    destinasi: 'Nusa Penida, Bali',
    gambar: img('nusa-penida'),
    durasi: '3 Hari 2 Malam',
    harga: 4300000,
    hargaCoret: 5100000,
    rating: 4.9,
    ulasan: 389,
    kategori: 'Honeymoon',
    populer: true,
    termasuk: ['Villa privat', 'Romantic dinner', 'Private boat tour', 'Spa couple', 'Dokumentasi foto', 'Fast boat PP'],
    itinerary: [
      { hari: 'Hari 1', judul: 'Tiba di Nusa Penida', detail: 'Fast boat, check-in villa, candle-light dinner.' },
      { hari: 'Hari 2', judul: 'West & East Tour', detail: 'Kelingking, Broken Beach, Diamond Beach, snorkeling manta.' },
      { hari: 'Hari 3', judul: 'Kepulangan', detail: 'Couple spa, kembali ke Bali.' },
    ],
  },
]

export interface Pengalaman {
  id: string
  judul: string
  gambar: string
  ikon: string
  desc: string
  durasi: string
  level: string
}

export const pengalamans: Pengalaman[] = [
  { id: 'diving', judul: 'Diving & Snorkeling', gambar: img('diving'), ikon: 'waves', desc: 'Selami terumbu karang paling beragam di dunia bersama instruktur bersertifikat.', durasi: '2–6 jam', level: 'Pemula – Mahir' },
  { id: 'surfing', judul: 'Surfing', gambar: img('surfing'), ikon: 'wind', desc: 'Taklukkan ombak legendaris Uluwatu, Mentawai, dan G-Land.', durasi: '3 jam', level: 'Menengah' },
  { id: 'kuliner', judul: 'Wisata Kuliner', gambar: img('sate'), ikon: 'utensils', desc: 'Jelajahi cita rasa Nusantara dari sate, rendang, hingga jajanan pasar.', durasi: '4 jam', level: 'Semua' },
  { id: 'budaya', judul: 'Pengalaman Budaya', gambar: img('kecak'), ikon: 'drama', desc: 'Saksikan tari Kecak, upacara adat, dan kehidupan desa tradisional.', durasi: '2–3 jam', level: 'Semua' },
  { id: 'trekking', judul: 'Trekking Gunung', gambar: img('bromo-alt'), ikon: 'mountain', desc: 'Daki gunung berapi ikonik dan kejar matahari terbit di atas awan.', durasi: '4–8 jam', level: 'Menengah – Mahir' },
  { id: 'air-terjun', judul: 'Air Terjun & Alam', gambar: img('waterfall'), ikon: 'trees', desc: 'Susuri hutan tropis menuju air terjun tersembunyi yang menyegarkan.', durasi: '3–5 jam', level: 'Pemula' },
]

export interface Testimoni {
  id: string
  nama: string
  asal: string
  avatar: string
  rating: number
  teks: string
  paket: string
}

export const testimonis: Testimoni[] = [
  { id: 't1', nama: 'Andini Pratiwi', asal: 'Jakarta', avatar: 'https://i.pravatar.cc/150?img=45', rating: 5, teks: 'Pengalaman ke Raja Ampat benar-benar mengubah hidup saya. Pelayanan Jelajah Indonesia sangat profesional, dari awal hingga akhir semuanya lancar. Pemandangannya? Tak terlukiskan!', paket: 'Raja Ampat Explorer' },
  { id: 't2', nama: 'Budi Santoso', asal: 'Surabaya', avatar: 'https://i.pravatar.cc/150?img=12', rating: 5, teks: 'Sunrise di Bromo adalah momen paling magis dalam hidup saya. Tim guide-nya ramah dan sangat membantu. Highly recommended untuk yang suka petualangan!', paket: 'Bromo Sunrise Journey' },
  { id: 't3', nama: 'Clara Wijaya', asal: 'Bandung', avatar: 'https://i.pravatar.cc/150?img=32', rating: 5, teks: 'Honeymoon di Nusa Penida sempurna! Villa-nya cantik, dinner romantisnya berkesan, dan spot fotonya luar biasa. Terima kasih Jelajah Indonesia!', paket: 'Nusa Penida Honeymoon' },
  { id: 't4', nama: 'Dewi Lestari', asal: 'Yogyakarta', avatar: 'https://i.pravatar.cc/150?img=28', rating: 4, teks: 'Tour budaya di Bali sangat berkesan. Cooking class dan tari Kecak-nya jadi favorit keluarga. Anak-anak pun senang. Pasti akan booking lagi.', paket: 'Bali Cultural Escape' },
  { id: 't5', nama: 'Eka Kurniawan', asal: 'Medan', avatar: 'https://i.pravatar.cc/150?img=59', rating: 5, teks: 'Sebagai orang Sumatra, saya bangga melihat Danau Toba dikemas begitu apik. Guide Batak-nya bercerita dengan penuh semangat. Sangat edukatif dan menyenangkan.', paket: 'Toba Heritage Retreat' },
  { id: 't6', nama: 'Fira Ramadhani', asal: 'Makassar', avatar: 'https://i.pravatar.cc/150?img=48', rating: 5, teks: 'Sailing trip Komodo dengan kapal phinisi jadi liburan terbaik! Padar sunrise, komodo, dan snorkeling-nya juara. Dokumentasi drone-nya bonus yang berharga.', paket: 'Komodo Sailing Adventure' },
]

export const galleryItems = [
  { id: 'g1', src: img('raja-ampat'), judul: 'Gugusan Karst Piaynemo', lokasi: 'Raja Ampat', span: 'row-span-2' },
  { id: 'g2', src: img('nusa-penida'), judul: 'Kelingking Beach', lokasi: 'Nusa Penida', span: '' },
  { id: 'g3', src: img('bromo'), judul: 'Lautan Awan Bromo', lokasi: 'Jawa Timur', span: '' },
  { id: 'g4', src: img('borobudur'), judul: 'Stupa Borobudur', lokasi: 'Magelang', span: 'row-span-2' },
  { id: 'g5', src: img('komodo'), judul: 'Pink Beach', lokasi: 'Komodo', span: '' },
  { id: 'g6', src: img('coral'), judul: 'Terumbu Karang', lokasi: 'Bawah Laut', span: '' },
  { id: 'g7', src: img('tanah-lot'), judul: 'Pura Tanah Lot', lokasi: 'Bali', span: '' },
  { id: 'g8', src: img('ijen'), judul: 'Kawah Ijen', lokasi: 'Banyuwangi', span: 'row-span-2' },
  { id: 'g9', src: img('gili'), judul: 'Gili Trawangan', lokasi: 'Lombok', span: '' },
  { id: 'g10', src: img('waterfall'), judul: 'Tumpak Sewu', lokasi: 'Lumajang', span: '' },
  { id: 'g11', src: img('padar'), judul: 'Pulau Padar', lokasi: 'Komodo', span: '' },
  { id: 'g12', src: img('prambanan'), judul: 'Candi Prambanan', lokasi: 'Yogyakarta', span: '' },
]

export const statistik = [
  { label: 'Destinasi Pilihan', value: '120+' },
  { label: 'Wisatawan Bahagia', value: '48K+' },
  { label: 'Rating Kepuasan', value: '4.9/5' },
  { label: 'Tahun Pengalaman', value: '12' },
]
