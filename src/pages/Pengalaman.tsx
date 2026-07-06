import { Clock, Signal, ArrowRight, Waves, Wind, Utensils, Drama, Mountain, Trees } from 'lucide-react'
import { pengalamans } from '../data/content'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { Link } from 'react-router-dom'

const ikonMap: Record<string, typeof Waves> = {
  waves: Waves,
  wind: Wind,
  utensils: Utensils,
  drama: Drama,
  mountain: Mountain,
  trees: Trees,
}

const langkah = [
  { no: '01', judul: 'Pilih Pengalaman', desc: 'Telusuri beragam aktivitas dan pilih yang paling menggugah jiwa petualanganmu.' },
  { no: '02', judul: 'Sesuaikan Jadwal', desc: 'Atur tanggal, jumlah peserta, dan preferensi sesuai keinginanmu.' },
  { no: '03', judul: 'Nikmati Momennya', desc: 'Pemandu profesional kami siap menemani setiap detik petualanganmu.' },
]

export default function Pengalaman() {
  return (
    <div>
      <PageHero
        judul="Pengalaman Tak Terlupakan"
        deskripsi="Bukan sekadar melihat, tapi merasakan langsung denyut kehidupan dan alam Nusantara."
        gambar="/images/diving.jpg"
        breadcrumb={[{ label: 'Beranda', to: '/beranda' }, { label: 'Pengalaman' }]}
      />

      <section className="container-xl py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          {pengalamans.map((e, i) => {
            const Icon = ikonMap[e.ikon] ?? Waves
            return (
              <Reveal key={e.id} delay={(i % 2) * 0.1}>
                <div className="group card flex h-full flex-col overflow-hidden sm:flex-row">
                  <div className="relative sm:w-2/5">
                    <div className="aspect-[4/3] h-full overflow-hidden sm:aspect-auto">
                      <img src={e.gambar} alt={e.judul} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
                    </div>
                    <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-2xl bg-white/90 text-laut-600 backdrop-blur dark:bg-malam-900/80 dark:text-laut-300">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-semibold">{e.judul}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{e.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted">
                      <span className="flex items-center gap-1.5 rounded-full bg-malam-100 px-3 py-1.5 dark:bg-malam-800"><Clock className="h-3.5 w-3.5" /> {e.durasi}</span>
                      <span className="flex items-center gap-1.5 rounded-full bg-malam-100 px-3 py-1.5 dark:bg-malam-800"><Signal className="h-3.5 w-3.5" /> {e.level}</span>
                    </div>
                    <Link to="/paket-wisata" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-laut-600 link-underline dark:text-laut-400">
                      Pesan Pengalaman <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="bg-malam-100/60 py-20 dark:bg-malam-900/40">
        <div className="container-xl">
          <SectionHeader eyebrow="Cara Kerja" judul="Tiga Langkah Mudah" deskripsi="Memulai petualangan impianmu semudah menghitung satu, dua, tiga." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {langkah.map((l, i) => (
              <Reveal key={l.no} delay={i * 0.1}>
                <div className="relative rounded-3xl bg-white p-8 shadow-card dark:bg-malam-900">
                  <span className="font-display text-6xl font-bold text-laut-500/15">{l.no}</span>
                  <h3 className="mt-2 font-display text-xl font-semibold">{l.judul}</h3>
                  <p className="mt-2 text-sm text-muted">{l.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
