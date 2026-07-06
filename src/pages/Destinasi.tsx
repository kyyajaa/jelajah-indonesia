import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, SlidersHorizontal, MapPin, X } from 'lucide-react'
import { destinations, allKategori, allRegion } from '../data/destinations'
import DestinationCard from '../components/ui/DestinationCard'
import PageHero from '../components/ui/PageHero'
import { staggerContainer, staggerItem } from '../lib/motion'

type Sort = 'populer' | 'harga-naik' | 'harga-turun' | 'rating'

export default function Destinasi() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(() => params.get('q') ?? '')
  const [kategori, setKategori] = useState<string>('Semua')
  const [region, setRegion] = useState<string>('Semua')
  const [sort, setSort] = useState<Sort>('populer')
  const [showFilter, setShowFilter] = useState(false)

  const hasil = useMemo(() => {
    let list = destinations.filter((d) => {
      const cocokQuery =
        !query ||
        d.nama.toLowerCase().includes(query.toLowerCase()) ||
        d.lokasi.toLowerCase().includes(query.toLowerCase()) ||
        d.ringkas.toLowerCase().includes(query.toLowerCase())
      const cocokKategori = kategori === 'Semua' || d.kategori.includes(kategori as never)
      const cocokRegion = region === 'Semua' || d.region === region
      return cocokQuery && cocokKategori && cocokRegion
    })
    list = [...list].sort((a, b) => {
      if (sort === 'harga-naik') return a.hargaMulai - b.hargaMulai
      if (sort === 'harga-turun') return b.hargaMulai - a.hargaMulai
      if (sort === 'rating') return b.rating - a.rating
      return (b.populer ? 1 : 0) - (a.populer ? 1 : 0)
    })
    return list
  }, [query, kategori, region, sort])

  const reset = () => {
    setQuery('')
    setKategori('Semua')
    setRegion('Semua')
    setSort('populer')
  }

  return (
    <div>
      <PageHero
        judul="Jelajahi Destinasi"
        deskripsi="Temukan lebih dari seratus destinasi menakjubkan di seluruh penjuru Indonesia."
        gambar="/images/padar.jpg"
        breadcrumb={[{ label: 'Beranda', to: '/beranda' }, { label: 'Destinasi' }]}
      />

      <section className="container-xl py-14">
        {/* Toolbar */}
        <div className="card mb-8 flex flex-col gap-4 p-5 lg:flex-row lg:items-center">
          <div className="flex flex-1 items-center gap-2 rounded-2xl bg-malam-100/70 px-4 dark:bg-malam-800/50">
            <Search className="h-5 w-5 text-malam-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari destinasi, lokasi, aktivitas..."
              className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-malam-400"
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-malam-400 hover:text-malam-600">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="rounded-2xl border border-black/10 bg-transparent px-4 py-3 text-sm outline-none dark:border-white/10"
            >
              <option value="populer">Paling Populer</option>
              <option value="rating">Rating Tertinggi</option>
              <option value="harga-naik">Harga Terendah</option>
              <option value="harga-turun">Harga Tertinggi</option>
            </select>
            <button onClick={() => setShowFilter((v) => !v)} className="btn-ghost lg:hidden">
              <SlidersHorizontal className="h-4 w-4" /> Filter
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Sidebar filter */}
          <aside className={`${showFilter ? 'block' : 'hidden'} lg:block`}>
            <div className="card sticky top-24 space-y-6 p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold">Filter</h3>
                <button onClick={reset} className="text-xs font-medium text-laut-600 hover:underline dark:text-laut-400">
                  Reset
                </button>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold">Kategori</p>
                <div className="flex flex-wrap gap-2">
                  {allKategori.map((k) => (
                    <button
                      key={k}
                      onClick={() => setKategori(k)}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                        kategori === k
                          ? 'bg-laut-500 text-white'
                          : 'bg-malam-100 text-muted hover:bg-laut-500/15 dark:bg-malam-800'
                      }`}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold">Wilayah</p>
                <div className="space-y-1.5">
                  {allRegion.map((r) => (
                    <label key={r} className="flex cursor-pointer items-center gap-2 text-sm text-muted">
                      <input
                        type="radio"
                        name="region"
                        checked={region === r}
                        onChange={() => setRegion(r)}
                        className="h-4 w-4 text-laut-500 focus:ring-laut-500"
                      />
                      {r}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Grid hasil */}
          <div>
            <p className="mb-6 text-sm text-muted">
              Menampilkan <span className="font-semibold text-laut-600 dark:text-laut-400">{hasil.length}</span> destinasi
            </p>
            {hasil.length === 0 ? (
              <div className="card grid place-items-center gap-3 p-16 text-center">
                <MapPin className="h-12 w-12 text-malam-300" />
                <p className="font-display text-xl font-semibold">Tidak ada destinasi ditemukan</p>
                <p className="text-muted">Coba ubah kata kunci atau filter pencarianmu.</p>
                <button onClick={reset} className="btn-primary mt-2">Reset Filter</button>
              </div>
            ) : (
              <motion.div
                key={`${kategori}-${region}-${sort}-${query}`}
                variants={staggerContainer}
                initial="hidden"
                animate="show"
                className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
              >
                <AnimatePresence>
                  {hasil.map((d) => (
                    <motion.div key={d.id} variants={staggerItem} layout>
                      <DestinationCard d={d} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
