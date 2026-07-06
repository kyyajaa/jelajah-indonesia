# Jelajah Indonesia

Website travelling premium yang berfokus pada destinasi wisata di Indonesia. Seluruh antarmuka, konten, dan bahasa menggunakan **Bahasa Indonesia**. Proyek ini berfokus pada **Frontend Development** dengan penekanan pada desain visual yang premium, modern, elegan, dan interaktif, serta animasi yang halus.

![Jelajah Indonesia](public/images/raja-ampat.jpg)

## ✨ Fitur

- **Autentikasi** — halaman Masuk & Daftar (simulasi front-end via `localStorage`)
- **Beranda** — hero parallax, statistik, destinasi unggulan, keunggulan, paket, pengalaman, testimoni, galeri, CTA
- **Destinasi** — pencarian, filter kategori/region, dan pengurutan
- **Detail Destinasi** — galeri, highlight, aktivitas, dan panel pemesanan
- **Pengalaman**, **Paket Wisata** (dengan modal itinerary), **Galeri** (lightbox), **Testimoni** (carousel)
- **Tentang Kami** & **Kontak** (form + FAQ accordion)
- **Checkout** — ringkasan pesanan, kupon, metode pembayaran
- **E-Ticket** — konfirmasi pemesanan, QR, dan **unduh tiket sebagai PNG**
- **Ekstra** — dark/light mode, navbar transparan→solid saat scroll, wishlist/favorit, keranjang, toast notifikasi, back-to-top, halaman 404, dan desain responsif

## 🛠️ Teknologi

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) — build tool
- [Tailwind CSS](https://tailwindcss.com/) — styling & design system
- [Framer Motion](https://www.framer.com/motion/) — animasi
- [React Router](https://reactrouter.com/) — routing
- [Lucide React](https://lucide.dev/) — ikon
- [html-to-image](https://github.com/bubkoo/html-to-image) — unduh e-ticket

## 🚀 Menjalankan Proyek

```bash
# instal dependensi
npm install

# jalankan server pengembangan
npm run dev

# build untuk produksi
npm run build

# pratinjau hasil build
npm run preview

# lint
npm run lint
```

Buka [http://localhost:5173](http://localhost:5173) di browser.

## 🔑 Akun Demo

Autentikasi disimulasikan di sisi klien — masukkan email & kata sandi apa pun untuk masuk. Contoh:

- **Email:** `tamu@jelajahindonesia.id`
- **Kata Sandi:** `rahasia123`

Kupon checkout demo: `JELAJAH10` (diskon 10%).

## 📁 Struktur Proyek

```
src/
├── components/
│   ├── layout/     # Navbar, Footer, Layout, AuthShell
│   └── ui/         # Reveal, Logo, StarRating, kartu, PageHero, FakeQR
├── context/        # Theme, Auth, AppState (cart/wishlist), Toast
├── data/           # data destinasi & konten
├── lib/            # util format, motion variants, order
├── pages/          # seluruh halaman
├── App.tsx         # routing
└── main.tsx        # entry + provider
```

## 📝 Catatan

Ini adalah proyek **frontend-only** untuk keperluan portfolio. Tidak ada backend, pembayaran, atau pengiriman email/SMS yang sesungguhnya — semua alur (auth, pembayaran, e-ticket) disimulasikan di sisi klien.
