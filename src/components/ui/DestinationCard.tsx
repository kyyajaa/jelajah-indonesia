import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, MapPin, Star, ArrowUpRight } from 'lucide-react'
import type { Destination } from '../../data/destinations'
import { formatRupiah } from '../../lib/format'
import { useAppState } from '../../context/AppStateContext'
import { useToast } from '../../context/ToastContext'

export default function DestinationCard({ d }: { d: Destination }) {
  const { isWished, toggleWishlist } = useAppState()
  const { toast } = useToast()
  const wished = isWished(d.id)

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="card group relative overflow-hidden"
    >
      <Link to={`/destinasi/${d.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={d.gambar}
            alt={d.nama}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-malam-950/85 via-malam-950/10 to-transparent" />

          {d.populer && (
            <span className="absolute left-4 top-4 rounded-full bg-senja-500 px-3 py-1 text-xs font-bold text-white shadow-soft">
              Populer
            </span>
          )}

          <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-black/30 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
            <Star className="h-3.5 w-3.5 fill-senja-400 text-senja-400" />
            {d.rating}
          </div>

          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <span className="flex items-center gap-1 text-xs font-medium text-white/80">
              <MapPin className="h-3.5 w-3.5" /> {d.lokasi}
            </span>
            <h3 className="mt-1 font-display text-2xl font-semibold leading-tight">{d.nama}</h3>
            <p className="mt-1.5 line-clamp-2 text-sm text-white/75">{d.ringkas}</p>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <span className="text-xs text-white/60">Mulai dari</span>
                <p className="font-display text-lg font-semibold text-laut-300">{formatRupiah(d.hargaMulai)}</p>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white/15 backdrop-blur transition-all group-hover:bg-laut-500">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
          </div>
        </div>
      </Link>

      <button
        onClick={(e) => {
          e.preventDefault()
          toggleWishlist(d.id)
          toast(wished ? `${d.nama} dihapus dari favorit` : `${d.nama} ditambahkan ke favorit`, wished ? 'info' : 'success')
        }}
        aria-label="Simpan ke favorit"
        className="absolute left-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/30 text-white backdrop-blur transition-all hover:scale-110"
        style={{ top: d.populer ? '3.25rem' : '1rem' }}
      >
        <Heart className={`h-4 w-4 transition-all ${wished ? 'fill-red-500 text-red-500' : ''}`} />
      </button>
    </motion.article>
  )
}
