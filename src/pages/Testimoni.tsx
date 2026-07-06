import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { testimonis, statistik } from '../data/content'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import StarRating from '../components/ui/StarRating'

export default function Testimoni() {
  const [aktif, setAktif] = useState(0)
  const t = testimonis[aktif]

  return (
    <div>
      <PageHero
        judul="Kisah Para Penjelajah"
        deskripsi="Setiap perjalanan meninggalkan cerita. Inilah kesan dari mereka yang telah menjelajah bersama kami."
        gambar="/images/gili.jpg"
        breadcrumb={[{ label: 'Beranda', to: '/beranda' }, { label: 'Testimoni' }]}
      />

      {/* Sorotan carousel */}
      <section className="container-xl py-16">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-laut-600 to-malam-900 p-8 text-white shadow-glow md:p-14">
          <Quote className="absolute right-8 top-8 h-24 w-24 text-white/10" />
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="relative max-w-3xl"
            >
              <StarRating value={t.rating} size={20} />
              <p className="mt-5 font-display text-2xl leading-relaxed sm:text-3xl">“{t.teks}”</p>
              <div className="mt-8 flex items-center gap-4">
                <img src={t.avatar} alt={t.nama} className="h-14 w-14 rounded-full object-cover ring-2 ring-white/30" />
                <div>
                  <p className="font-semibold">{t.nama}</p>
                  <p className="text-sm text-white/70">{t.asal} · {t.paket}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center gap-3">
            <button onClick={() => setAktif((i) => (i - 1 + testimonis.length) % testimonis.length)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 hover:bg-white/25">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={() => setAktif((i) => (i + 1) % testimonis.length)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 hover:bg-white/25">
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="ml-2 flex gap-1.5">
              {testimonis.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setAktif(i)}
                  className={`h-2 rounded-full transition-all ${i === aktif ? 'w-8 bg-white' : 'w-2 bg-white/40'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Statistik */}
      <section className="container-xl">
        <div className="grid grid-cols-2 gap-6 rounded-3xl bg-malam-100/60 p-8 dark:bg-malam-900/40 md:grid-cols-4">
          {statistik.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl font-bold text-gradient sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Grid semua testimoni */}
      <section className="container-xl py-16">
        <SectionHeader eyebrow="Ulasan" judul="Ribuan Cerita Bahagia" />
        <div className="mt-12 columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
          {testimonis.map((tm, i) => (
            <Reveal key={tm.id} delay={(i % 3) * 0.08}>
              <div className="card break-inside-avoid p-6">
                <Quote className="h-7 w-7 text-laut-500/30" />
                <p className="mt-3 text-sm leading-relaxed text-muted">{tm.teks}</p>
                <div className="mt-5 flex items-center gap-3">
                  <img src={tm.avatar} alt={tm.nama} className="h-11 w-11 rounded-full object-cover" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{tm.nama}</p>
                    <p className="text-xs text-muted">{tm.asal}</p>
                  </div>
                  <StarRating value={tm.rating} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
