import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { galleryItems } from '../data/content'
import PageHero from '../components/ui/PageHero'

const filterLokasi = ['Semua', 'Raja Ampat', 'Nusa Penida', 'Bali', 'Komodo', 'Jawa Timur', 'Yogyakarta']

export default function Galeri() {
  const [filter, setFilter] = useState('Semua')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const hasil = useMemo(
    () => (filter === 'Semua' ? galleryItems : galleryItems.filter((g) => g.lokasi === filter || g.judul.includes(filter))),
    [filter],
  )

  const buka = (id: string) => setLightbox(galleryItems.findIndex((g) => g.id === id))
  const next = () => setLightbox((i) => (i === null ? i : (i + 1) % galleryItems.length))
  const prev = () => setLightbox((i) => (i === null ? i : (i - 1 + galleryItems.length) % galleryItems.length))

  return (
    <div>
      <PageHero
        judul="Galeri Nusantara"
        deskripsi="Bingkai keindahan Indonesia yang akan membuatmu ingin segera berkemas."
        gambar="/images/tanah-lot.jpg"
        breadcrumb={[{ label: 'Beranda', to: '/beranda' }, { label: 'Galeri' }]}
      />

      <section className="container-xl py-14">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filterLokasi.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                filter === f ? 'bg-laut-500 text-white shadow-soft' : 'bg-malam-100 text-muted hover:bg-laut-500/15 dark:bg-malam-800'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence>
            {hasil.map((g) => (
              <motion.button
                key={g.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={() => buka(g.id)}
                className={`group relative overflow-hidden rounded-3xl ${g.span}`}
              >
                <img src={g.src} alt={g.judul} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-malam-950/80 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="text-left text-white">
                    <p className="font-display text-lg font-semibold">{g.judul}</p>
                    <p className="flex items-center gap-1 text-xs text-white/75"><MapPin className="h-3 w-3" /> {g.lokasi}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-malam-950/90 p-4 backdrop-blur"
          >
            <button onClick={() => setLightbox(null)} className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
              <X className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              className="absolute left-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.div
              key={lightbox}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl"
            >
              <img src={galleryItems[lightbox].src} alt="" className="max-h-[80vh] w-full rounded-2xl object-contain" />
              <div className="mt-4 text-center text-white">
                <p className="font-display text-xl font-semibold">{galleryItems[lightbox].judul}</p>
                <p className="flex items-center justify-center gap-1 text-sm text-white/70"><MapPin className="h-4 w-4" /> {galleryItems[lightbox].lokasi}</p>
              </div>
            </motion.div>
            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              className="absolute right-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
