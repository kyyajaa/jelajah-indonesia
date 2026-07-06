import { motion } from 'framer-motion'
import { Clock, MapPin, Check, ArrowRight } from 'lucide-react'
import type { Paket } from '../../data/content'
import { formatRupiah } from '../../lib/format'
import StarRating from './StarRating'
import { useAppState } from '../../context/AppStateContext'
import { useToast } from '../../context/ToastContext'
import { useNavigate } from 'react-router-dom'

export default function PaketCard({ p, onDetail }: { p: Paket; onDetail?: () => void }) {
  const { addToCart } = useAppState()
  const { toast } = useToast()
  const navigate = useNavigate()

  const pesan = (langsung?: boolean) => {
    addToCart({ id: p.id, nama: p.nama, destinasi: p.destinasi, gambar: p.gambar, harga: p.harga, durasi: p.durasi })
    if (langsung) {
      navigate('/checkout')
    } else {
      toast(`${p.nama} ditambahkan ke pesanan`)
    }
  }

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="card group flex flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={p.gambar} alt={p.nama} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <span className="absolute left-4 top-4 chip bg-white/85 text-malam-800 backdrop-blur dark:bg-malam-900/80 dark:text-white">
          {p.kategori}
        </span>
        {p.hargaCoret && (
          <span className="absolute right-4 top-4 rounded-full bg-senja-500 px-3 py-1 text-xs font-bold text-white">
            Hemat {Math.round((1 - p.harga / p.hargaCoret) * 100)}%
          </span>
        )}
        {onDetail && (
          <div className="absolute inset-0 grid place-items-center bg-malam-950/40 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
            <button
              onClick={(e) => {
                e.preventDefault()
                onDetail()
              }}
              className="btn bg-white/95 text-malam-800 hover:bg-white"
            >
              Lihat Itinerary
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-muted">
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {p.durasi}</span>
          <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {p.destinasi.split(',')[0]}</span>
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold leading-tight">{p.nama}</h3>
        <div className="mt-2 flex items-center gap-2 text-xs text-muted">
          <StarRating value={p.rating} /> <span>{p.rating} · {p.ulasan} ulasan</span>
        </div>

        <ul className="mt-4 space-y-1.5">
          {p.termasuk.slice(0, 3).map((t) => (
            <li key={t} className="flex items-center gap-2 text-sm text-muted">
              <Check className="h-4 w-4 shrink-0 text-laut-500" /> {t}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between pt-5">
          <div>
            {p.hargaCoret && <span className="text-xs text-muted line-through">{formatRupiah(p.hargaCoret)}</span>}
            <p className="font-display text-2xl font-semibold text-laut-600 dark:text-laut-300">{formatRupiah(p.harga)}</p>
            <span className="text-xs text-muted">/ orang</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => pesan(false)} className="btn-ghost !px-4 !py-2.5 text-xs" aria-label="Tambah ke pesanan">
              + Pesanan
            </button>
            <button onClick={() => pesan(true)} className="btn-primary !px-4 !py-2.5 text-xs">
              Pesan <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
