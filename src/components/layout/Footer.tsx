import { Link } from 'react-router-dom'
import { Camera, AtSign, Video, Music2, Mail, Phone, MapPin, Send } from 'lucide-react'
import Logo from '../ui/Logo'
import { useToast } from '../../context/ToastContext'
import { useState } from 'react'

const kolom = [
  {
    judul: 'Jelajahi',
    tautan: [
      { label: 'Destinasi', to: '/destinasi' },
      { label: 'Paket Wisata', to: '/paket-wisata' },
      { label: 'Pengalaman', to: '/pengalaman' },
      { label: 'Galeri', to: '/galeri' },
    ],
  },
  {
    judul: 'Perusahaan',
    tautan: [
      { label: 'Tentang Kami', to: '/tentang-kami' },
      { label: 'Testimoni', to: '/testimoni' },
      { label: 'Kontak', to: '/kontak' },
      { label: 'Karier', to: '/kontak' },
    ],
  },
  {
    judul: 'Bantuan',
    tautan: [
      { label: 'Pusat Bantuan', to: '/kontak' },
      { label: 'Syarat & Ketentuan', to: '/kontak' },
      { label: 'Kebijakan Privasi', to: '/kontak' },
      { label: 'FAQ', to: '/kontak' },
    ],
  },
]

const sosmed = [Camera, AtSign, Video, Music2]

export default function Footer() {
  const { toast } = useToast()
  const [email, setEmail] = useState('')

  return (
    <footer className="relative mt-24 overflow-hidden bg-malam-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-hero-radial opacity-60" />
      <div className="container-xl relative py-16">
        {/* Newsletter */}
        <div className="mb-14 grid gap-8 rounded-3xl bg-gradient-to-br from-laut-600 to-laut-800 p-8 shadow-glow md:grid-cols-2 md:items-center md:p-12">
          <div>
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">Dapatkan Inspirasi Perjalanan</h3>
            <p className="mt-2 text-white/80">Berlangganan newsletter untuk penawaran eksklusif & tips wisata Nusantara.</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              if (!email) return
              toast('Terima kasih! Anda berhasil berlangganan.')
              setEmail('')
            }}
            className="flex gap-2 rounded-2xl bg-white/15 p-2 backdrop-blur"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Alamat email Anda"
              className="w-full bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/60"
            />
            <button type="submit" className="btn bg-white text-laut-700 hover:bg-white/90">
              <Send className="h-4 w-4" /> Langganan
            </button>
          </form>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Partner perjalanan terpercaya untuk menjelajahi keindahan tersembunyi Indonesia — dari Sabang sampai Merauke.
            </p>
            <div className="mt-5 space-y-2 text-sm text-white/70">
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-laut-400" /> Jl. Nusantara No. 17, Jakarta</p>
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-laut-400" /> +62 812 3456 7890</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-laut-400" /> halo@jelajahindonesia.id</p>
            </div>
          </div>

          {kolom.map((k) => (
            <div key={k.judul}>
              <h4 className="font-display text-lg font-semibold">{k.judul}</h4>
              <ul className="mt-4 space-y-2.5">
                {k.tautan.map((t) => (
                  <li key={t.label}>
                    <Link to={t.to} className="text-sm text-white/70 transition-colors hover:text-laut-300">
                      {t.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="my-8 border-white/10" />
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} Jelajah Indonesia. Dibuat dengan ❤️ untuk Nusantara.</p>
          <div className="flex gap-2">
            {sosmed.map((Icon, i) => (
              <a
                key={i}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-all hover:bg-laut-500 hover:text-white"
                aria-label="Media sosial"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
