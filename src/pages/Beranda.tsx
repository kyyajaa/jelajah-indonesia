import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Search, MapPin, ArrowRight, Compass, ShieldCheck, HeartHandshake, Sparkles, Play, Quote } from 'lucide-react'
import { destinations } from '../data/destinations'
import { pakets, pengalamans, testimonis, statistik, galleryItems } from '../data/content'
import DestinationCard from '../components/ui/DestinationCard'
import PaketCard from '../components/ui/PaketCard'
import SectionHeader from '../components/ui/SectionHeader'
import Reveal from '../components/ui/Reveal'
import { staggerContainer, staggerItem } from '../lib/motion'
import StarRating from '../components/ui/StarRating'
import { useNavigate } from 'react-router-dom'

const keunggulan = [
  { ikon: Compass, judul: 'Kurasi Ahli Lokal', desc: 'Setiap destinasi dipilih oleh pemandu lokal berpengalaman yang mengenal Nusantara.' },
  { ikon: ShieldCheck, judul: 'Aman & Terpercaya', desc: 'Asuransi perjalanan, pemandu bersertifikat, dan dukungan 24/7 untuk ketenangan Anda.' },
  { ikon: HeartHandshake, judul: 'Pariwisata Berkelanjutan', desc: 'Kami mendukung komunitas lokal dan menjaga kelestarian alam Indonesia.' },
  { ikon: Sparkles, judul: 'Pengalaman Premium', desc: 'Layanan personal, akomodasi terbaik, dan momen tak terlupakan di setiap perjalanan.' },
]

export default function Beranda() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  return (
    <div>
      {/* HERO */}
      <section ref={heroRef} className="relative h-screen min-h-[680px] overflow-hidden">
        <motion.div style={{ y, scale }} className="absolute inset-0">
          <img src="/images/raja-ampat.jpg" alt="Raja Ampat" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-malam-950/70 via-malam-950/30 to-malam-950/90" />
        </motion.div>

        <motion.div style={{ opacity }} className="container-xl relative flex h-full flex-col items-center justify-center text-center text-white">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-md ring-1 ring-white/20"
          >
            <Sparkles className="h-4 w-4 text-senja-400" /> Jelajahi 17.000+ pulau surga Nusantara
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="heading-xl max-w-4xl"
          >
            Temukan Keajaiban <span className="text-gradient">Indonesia</span> yang Sesungguhnya
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="mt-6 max-w-2xl text-lg text-white/85"
          >
            Dari gugusan karst Raja Ampat hingga sunrise magis Gunung Bromo — wujudkan perjalanan impianmu bersama pemandu lokal terbaik.
          </motion.p>

          {/* Search bar */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            onSubmit={(e) => {
              e.preventDefault()
              navigate(`/destinasi${query ? `?q=${encodeURIComponent(query)}` : ''}`)
            }}
            className="glass mt-9 flex w-full max-w-xl items-center gap-2 rounded-2xl p-2 shadow-glow"
          >
            <div className="flex flex-1 items-center gap-2 pl-3">
              <Search className="h-5 w-5 text-malam-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Mau ke mana? Bali, Komodo, Bromo..."
                className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-malam-400"
              />
            </div>
            <button type="submit" className="btn-primary shrink-0">
              Cari <ArrowRight className="h-4 w-4" />
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-white/70"
          >
            <span>Populer:</span>
            {['Raja Ampat', 'Bali', 'Komodo', 'Bromo'].map((t) => (
              <Link key={t} to="/destinasi" className="rounded-full bg-white/10 px-3 py-1 backdrop-blur transition-colors hover:bg-white/20">
                {t}
              </Link>
            ))}
          </motion.div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex h-11 w-7 items-start justify-center rounded-full border-2 border-white/40 p-1.5"
          >
            <span className="h-2 w-1 rounded-full bg-white/80" />
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="container-xl -mt-16 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="card grid grid-cols-2 gap-6 p-8 md:grid-cols-4"
        >
          {statistik.map((s) => (
            <motion.div key={s.label} variants={staggerItem} className="text-center">
              <p className="font-display text-3xl font-bold text-gradient sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* DESTINASI POPULER */}
      <section className="container-xl py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            align="left"
            eyebrow="Destinasi Unggulan"
            judul="Surga yang Wajib Dikunjungi"
            deskripsi="Destinasi pilihan dengan pemandangan paling memukau di seluruh Indonesia."
          />
          <Reveal>
            <Link to="/destinasi" className="btn-outline">
              Lihat Semua <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {destinations.slice(0, 4).map((d) => (
            <motion.div key={d.id} variants={staggerItem}>
              <DestinationCard d={d} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* KEUNGGULAN */}
      <section className="relative overflow-hidden bg-malam-900 py-24 text-white">
        <div className="pointer-events-none absolute inset-0 bg-hero-radial" />
        <div className="container-xl relative">
          <SectionHeader
            light
            eyebrow="Mengapa Jelajah Indonesia"
            judul="Perjalanan Tanpa Khawatir"
            deskripsi="Kami hadir untuk memastikan setiap langkah petualanganmu berjalan sempurna."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {keunggulan.map((k) => (
              <motion.div
                key={k.judul}
                variants={staggerItem}
                className="group rounded-3xl bg-white/5 p-7 ring-1 ring-white/10 transition-all duration-300 hover:bg-white/10 hover:ring-laut-400/50"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-laut-500 to-senja-500 text-white transition-transform duration-300 group-hover:scale-110">
                  <k.ikon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">{k.judul}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{k.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PAKET WISATA */}
      <section className="container-xl py-20">
        <SectionHeader
          eyebrow="Paket Wisata"
          judul="Paket Terlaris Pilihan Traveler"
          deskripsi="Harga transparan, itinerary lengkap, tanpa biaya tersembunyi."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {pakets.filter((p) => p.populer).slice(0, 3).map((p) => (
            <motion.div key={p.id} variants={staggerItem}>
              <PaketCard p={p} />
            </motion.div>
          ))}
        </motion.div>
        <Reveal className="mt-10 text-center">
          <Link to="/paket-wisata" className="btn-primary">
            Jelajahi Semua Paket <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      {/* PENGALAMAN */}
      <section className="bg-malam-100/60 py-24 dark:bg-malam-900/40">
        <div className="container-xl">
          <SectionHeader
            eyebrow="Pengalaman"
            judul="Lebih dari Sekadar Liburan"
            deskripsi="Rasakan petualangan autentik yang membekas seumur hidup."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pengalamans.slice(0, 6).map((e, i) => (
              <Reveal key={e.id} delay={i * 0.06}>
                <Link to="/pengalaman" className="group relative block h-64 overflow-hidden rounded-3xl">
                  <img src={e.gambar} alt={e.judul} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-malam-950/90 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h3 className="font-display text-xl font-semibold">{e.judul}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-white/75">{e.desc}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO / CTA PARALLAX */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden py-24">
        <div className="absolute inset-0">
          <img src="/images/bromo.jpg" alt="Bromo" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-malam-950/70" />
        </div>
        <div className="container-xl relative text-center text-white">
          <Reveal>
            <button className="group mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-white/15 backdrop-blur ring-1 ring-white/30 transition-all hover:bg-white/25">
              <span className="absolute h-20 w-20 animate-ping rounded-full bg-white/20" />
              <Play className="h-8 w-8 translate-x-0.5 fill-white" />
            </button>
            <h2 className="heading-lg mx-auto max-w-2xl">Saksikan Keindahan Nusantara dalam Gerak</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/80">Sebuah perjalanan sinematik melintasi pulau-pulau eksotis Indonesia.</p>
          </Reveal>
        </div>
      </section>

      {/* TESTIMONI */}
      <section className="container-xl py-20">
        <SectionHeader
          eyebrow="Testimoni"
          judul="Kata Mereka yang Sudah Menjelajah"
          deskripsi="Ribuan traveler telah mempercayakan petualangan mereka kepada kami."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonis.slice(0, 3).map((t, i) => (
            <Reveal key={t.id} delay={i * 0.08}>
              <div className="card h-full p-7">
                <Quote className="h-9 w-9 text-laut-500/30" />
                <p className="mt-3 text-sm leading-relaxed text-muted">{t.teks}</p>
                <div className="mt-6 flex items-center gap-3">
                  <img src={t.avatar} alt={t.nama} className="h-12 w-12 rounded-full object-cover" />
                  <div className="flex-1">
                    <p className="font-semibold">{t.nama}</p>
                    <p className="text-xs text-muted">{t.asal}</p>
                  </div>
                  <StarRating value={t.rating} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <Link to="/testimoni" className="btn-outline">
            Baca Semua Testimoni <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>

      {/* GALERI PREVIEW */}
      <section className="container-xl pb-24">
        <SectionHeader eyebrow="Galeri" judul="Sekilas Pesona Indonesia" />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {galleryItems.slice(0, 6).map((g, i) => (
            <Reveal key={g.id} delay={i * 0.05}>
              <Link to="/galeri" className="group relative block aspect-square overflow-hidden rounded-2xl">
                <img src={g.src} alt={g.judul} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="text-white">
                    <p className="text-sm font-semibold">{g.judul}</p>
                    <p className="flex items-center gap-1 text-xs text-white/70"><MapPin className="h-3 w-3" /> {g.lokasi}</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="container-xl pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-laut-600 via-laut-700 to-malam-900 p-10 text-center text-white shadow-glow md:p-16">
            <div className="pointer-events-none absolute inset-0 bg-grid-lines bg-[size:40px_40px] opacity-20" />
            <div className="relative">
              <h2 className="heading-lg mx-auto max-w-2xl">Siap Memulai Petualangan Berikutnya?</h2>
              <p className="mx-auto mt-4 max-w-xl text-white/80">Bergabunglah dengan puluhan ribu traveler dan mulai jelajahi keindahan Indonesia hari ini.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/daftar" className="btn bg-white text-laut-700 hover:bg-white/90">Daftar Gratis</Link>
                <Link to="/paket-wisata" className="btn-ghost !text-white ring-white/30">Lihat Paket Wisata</Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
