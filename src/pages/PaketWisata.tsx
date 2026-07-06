import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { pakets, type Paket } from '../data/content'
import PaketCard from '../components/ui/PaketCard'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import { staggerContainer, staggerItem } from '../lib/motion'
import { X, Clock, Check } from 'lucide-react'
import { formatRupiah } from '../lib/format'
import { useNavigate } from 'react-router-dom'
import { useAppState } from '../context/AppStateContext'
import { useToast } from '../context/ToastContext'

const kategoriList = ['Semua', 'Petualangan', 'Budaya', 'Keluarga', 'Honeymoon', 'Mewah'] as const

export default function PaketWisata() {
  const [kategori, setKategori] = useState<string>('Semua')
  const [detail, setDetail] = useState<Paket | null>(null)
  const navigate = useNavigate()
  const { addToCart } = useAppState()
  const { toast } = useToast()

  const hasil = useMemo(
    () => (kategori === 'Semua' ? pakets : pakets.filter((p) => p.kategori === kategori)),
    [kategori],
  )

  const pesan = (p: Paket) => {
    addToCart({ id: p.id, nama: p.nama, destinasi: p.destinasi, gambar: p.gambar, harga: p.harga, durasi: p.durasi })
    toast(`${p.nama} ditambahkan ke pesanan`)
    setDetail(null)
    navigate('/checkout')
  }

  return (
    <div>
      <PageHero
        judul="Paket Wisata"
        deskripsi="Pilih paket perjalanan lengkap dengan itinerary, akomodasi, dan pemandu profesional."
        gambar="/images/komodo.jpg"
        breadcrumb={[{ label: 'Beranda', to: '/beranda' }, { label: 'Paket Wisata' }]}
      />

      <section className="container-xl py-14">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {kategoriList.map((k) => (
            <button
              key={k}
              onClick={() => setKategori(k)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                kategori === k ? 'bg-laut-500 text-white shadow-soft' : 'bg-malam-100 text-muted hover:bg-laut-500/15 dark:bg-malam-800'
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        <motion.div
          key={kategori}
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {hasil.map((p) => (
            <motion.div key={p.id} variants={staggerItem} layout>
              <PaketCard p={p} onDetail={() => setDetail(p)} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Modal itinerary */}
      <AnimatePresence>
        {detail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetail(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-malam-950/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-card dark:bg-malam-900"
            >
              <div className="relative h-52">
                <img src={detail.gambar} alt={detail.nama} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-malam-950/80 to-transparent" />
                <button
                  onClick={() => setDetail(null)}
                  className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-black/60"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="chip bg-white/20 text-white">{detail.kategori}</span>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{detail.nama}</h3>
                  <p className="flex items-center gap-1.5 text-sm text-white/80"><Clock className="h-4 w-4" /> {detail.durasi}</p>
                </div>
              </div>

              <div className="max-h-[calc(88vh-13rem)] overflow-y-auto p-6">
                <h4 className="font-display text-lg font-semibold">Rencana Perjalanan</h4>
                <div className="mt-4 space-y-4 border-l-2 border-dashed border-laut-500/40 pl-6">
                  {detail.itinerary.map((it) => (
                    <div key={it.hari} className="relative">
                      <span className="absolute -left-[1.95rem] top-1 grid h-4 w-4 place-items-center rounded-full bg-laut-500 ring-4 ring-laut-500/20" />
                      <p className="text-xs font-bold uppercase tracking-wide text-laut-600 dark:text-laut-400">{it.hari}</p>
                      <p className="font-semibold">{it.judul}</p>
                      <p className="text-sm text-muted">{it.detail}</p>
                    </div>
                  ))}
                </div>

                <h4 className="mt-6 font-display text-lg font-semibold">Yang Termasuk</h4>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {detail.termasuk.map((t) => (
                    <span key={t} className="flex items-center gap-2 text-sm text-muted">
                      <Check className="h-4 w-4 shrink-0 text-laut-500" /> {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between rounded-2xl bg-malam-100/60 p-4 dark:bg-malam-800/40">
                  <div>
                    <span className="text-xs text-muted">Harga per orang</span>
                    <p className="font-display text-2xl font-semibold text-laut-600 dark:text-laut-300">{formatRupiah(detail.harga)}</p>
                  </div>
                  <button onClick={() => pesan(detail)} className="btn-primary">Pesan Paket Ini</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="container-xl pb-20">
        <Reveal>
          <div className="rounded-3xl bg-malam-100/60 p-8 text-center dark:bg-malam-900/40 md:p-12">
            <h2 className="heading-lg">Butuh Paket Khusus?</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">Kami dapat merancang perjalanan yang sepenuhnya disesuaikan dengan keinginan dan anggaranmu.</p>
            <button onClick={() => navigate('/kontak')} className="btn-primary mt-6">Hubungi Kami</button>
          </div>
        </Reveal>
      </section>
    </div>
  )
}
