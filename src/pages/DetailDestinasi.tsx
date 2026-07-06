import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, Star, Clock, CalendarDays, CloudSun, Compass, Heart, Share2, Check, ArrowRight, ChevronRight } from 'lucide-react'
import { getDestinationBySlug, destinations } from '../data/destinations'
import { formatRupiah } from '../lib/format'
import StarRating from '../components/ui/StarRating'
import Reveal from '../components/ui/Reveal'
import DestinationCard from '../components/ui/DestinationCard'
import { useAppState } from '../context/AppStateContext'
import { useToast } from '../context/ToastContext'
import NotFound from './NotFound'

const tanggalDefault = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10)

export default function DetailDestinasi() {
  const { slug } = useParams()
  const d = getDestinationBySlug(slug ?? '')
  const [aktif, setAktif] = useState(0)
  const [peserta, setPeserta] = useState(2)
  const { isWished, toggleWishlist, addToCart } = useAppState()
  const { toast } = useToast()
  const navigate = useNavigate()

  if (!d) return <NotFound />

  const wished = isWished(d.id)
  const total = d.hargaMulai * peserta
  const serupa = destinations.filter((x) => x.id !== d.id && x.region === d.region).slice(0, 3)
  const fallback = destinations.filter((x) => x.id !== d.id).slice(0, 3)
  const rekomendasi = serupa.length >= 3 ? serupa : fallback

  const pesan = (langsung?: boolean) => {
    addToCart(
      { id: d.id, nama: d.nama, destinasi: d.lokasi, gambar: d.gambar, harga: d.hargaMulai, durasi: d.durasi },
      peserta,
    )
    if (langsung) navigate('/checkout')
    else toast(`${d.nama} (${peserta} peserta) ditambahkan ke pesanan`)
  }

  return (
    <div className="pt-20">
      <div className="container-xl">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 py-6 text-sm text-muted">
          <Link to="/beranda" className="hover:text-laut-500">Beranda</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/destinasi" className="hover:text-laut-500">Destinasi</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-malam-800 dark:text-white">{d.nama}</span>
        </nav>

        {/* Galeri */}
        <div className="grid gap-3 lg:grid-cols-[2fr_1fr]">
          <motion.div layout className="relative aspect-[16/10] overflow-hidden rounded-3xl">
            <motion.img
              key={aktif}
              src={d.galeri[aktif]}
              alt={d.nama}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="h-full w-full object-cover"
            />
            {d.populer && (
              <span className="absolute left-5 top-5 rounded-full bg-senja-500 px-3 py-1 text-xs font-bold text-white">Populer</span>
            )}
          </motion.div>
          <div className="grid grid-cols-4 gap-3 lg:grid-cols-2">
            {d.galeri.map((g, i) => (
              <button
                key={i}
                onClick={() => setAktif(i)}
                className={`relative aspect-square overflow-hidden rounded-2xl ring-2 transition-all lg:aspect-[16/10] ${
                  aktif === i ? 'ring-laut-500' : 'ring-transparent hover:ring-laut-300'
                }`}
              >
                <img src={g} alt="" className="h-full w-full object-cover" />
                {aktif !== i && <div className="absolute inset-0 bg-malam-950/20" />}
              </button>
            ))}
          </div>
        </div>

        {/* Konten */}
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="mb-2 flex flex-wrap gap-2">
                  {d.kategori.map((k) => (
                    <span key={k} className="chip">{k}</span>
                  ))}
                </div>
                <h1 className="heading-lg">{d.nama}</h1>
                <p className="mt-2 flex items-center gap-1.5 text-muted">
                  <MapPin className="h-4 w-4" /> {d.lokasi}, {d.region}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    toggleWishlist(d.id)
                    toast(wished ? 'Dihapus dari favorit' : 'Ditambahkan ke favorit', wished ? 'info' : 'success')
                  }}
                  className="grid h-11 w-11 place-items-center rounded-full bg-malam-100 transition-all hover:scale-105 dark:bg-malam-800"
                >
                  <Heart className={`h-5 w-5 ${wished ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
                <button
                  onClick={() => toast('Tautan disalin ke clipboard!', 'info')}
                  className="grid h-11 w-11 place-items-center rounded-full bg-malam-100 transition-all hover:scale-105 dark:bg-malam-800"
                >
                  <Share2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-5 text-sm">
              <span className="flex items-center gap-1.5 font-semibold">
                <Star className="h-4 w-4 fill-senja-400 text-senja-400" /> {d.rating}
                <span className="font-normal text-muted">({d.ulasan} ulasan)</span>
              </span>
              <span className="flex items-center gap-1.5 text-muted"><Clock className="h-4 w-4" /> {d.durasi}</span>
            </div>

            <p className="mt-6 leading-relaxed text-muted">{d.deskripsi}</p>

            {/* Info cepat */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { ikon: CloudSun, label: 'Cuaca', nilai: d.cuaca },
                { ikon: CalendarDays, label: 'Waktu Terbaik', nilai: d.waktuTerbaik },
                { ikon: Compass, label: 'Koordinat', nilai: d.koordinat },
              ].map((info) => (
                <div key={info.label} className="rounded-2xl bg-malam-100/60 p-4 dark:bg-malam-800/40">
                  <info.ikon className="h-5 w-5 text-laut-500" />
                  <p className="mt-2 text-xs text-muted">{info.label}</p>
                  <p className="text-sm font-semibold">{info.nilai}</p>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <h2 className="mt-10 font-display text-2xl font-semibold">Sorotan Perjalanan</h2>
            <div className="mt-5 space-y-3">
              {d.highlights.map((h, i) => (
                <Reveal key={h.title} delay={i * 0.05}>
                  <div className="flex gap-4 rounded-2xl border border-black/5 p-4 dark:border-white/10">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-laut-500/15 font-display font-bold text-laut-600 dark:text-laut-300">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold">{h.title}</h3>
                      <p className="text-sm text-muted">{h.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Aktivitas */}
            <h2 className="mt-10 font-display text-2xl font-semibold">Aktivitas Populer</h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {d.aktivitas.map((a) => (
                <span key={a} className="flex items-center gap-2 rounded-full bg-malam-100 px-4 py-2 text-sm font-medium dark:bg-malam-800">
                  <Check className="h-4 w-4 text-laut-500" /> {a}
                </span>
              ))}
            </div>
          </div>

          {/* Booking sidebar */}
          <aside>
            <div className="card sticky top-24 p-6">
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-sm text-muted">Mulai dari</span>
                  <p className="font-display text-3xl font-semibold text-laut-600 dark:text-laut-300">{formatRupiah(d.hargaMulai)}</p>
                  <span className="text-xs text-muted">/ orang</span>
                </div>
                <StarRating value={d.rating} size={16} />
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Tanggal Keberangkatan</label>
                  <input type="date" className="input-field" defaultValue={tanggalDefault} />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Jumlah Peserta</label>
                  <div className="flex items-center justify-between rounded-2xl border border-black/10 px-4 py-2.5 dark:border-white/10">
                    <button onClick={() => setPeserta((p) => Math.max(1, p - 1))} className="grid h-8 w-8 place-items-center rounded-full bg-malam-100 text-lg dark:bg-malam-800">−</button>
                    <span className="font-semibold">{peserta} orang</span>
                    <button onClick={() => setPeserta((p) => p + 1)} className="grid h-8 w-8 place-items-center rounded-full bg-malam-100 text-lg dark:bg-malam-800">+</button>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2 border-t border-black/5 pt-4 text-sm dark:border-white/10">
                <div className="flex justify-between text-muted">
                  <span>{formatRupiah(d.hargaMulai)} × {peserta}</span>
                  <span>{formatRupiah(total)}</span>
                </div>
                <div className="flex justify-between font-display text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-laut-600 dark:text-laut-300">{formatRupiah(total)}</span>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <button onClick={() => pesan(true)} className="btn-primary w-full">
                  Pesan Sekarang <ArrowRight className="h-4 w-4" />
                </button>
                <button onClick={() => pesan(false)} className="btn-ghost w-full">Tambah ke Pesanan</button>
              </div>
              <p className="mt-3 text-center text-xs text-muted">Belum ada biaya yang ditagihkan · Gratis pembatalan</p>
            </div>
          </aside>
        </div>

        {/* Rekomendasi */}
        <section className="py-20">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Destinasi Serupa</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rekomendasi.map((r) => (
              <DestinationCard key={r.id} d={r} />
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
