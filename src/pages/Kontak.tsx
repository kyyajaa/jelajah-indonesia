import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Loader2 } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { useToast } from '../context/ToastContext'

const info = [
  { ikon: MapPin, judul: 'Alamat', isi: 'Jl. Nusantara No. 17, Jakarta Selatan, Indonesia' },
  { ikon: Phone, judul: 'Telepon', isi: '+62 812 3456 7890' },
  { ikon: Mail, judul: 'Email', isi: 'halo@jelajahindonesia.id' },
  { ikon: Clock, judul: 'Jam Operasional', isi: 'Senin – Minggu, 08.00 – 21.00 WIB' },
]

const faq = [
  { q: 'Bagaimana cara memesan paket wisata?', a: 'Pilih paket yang diinginkan, klik "Pesan", lalu selesaikan proses checkout. E-Ticket akan langsung tersedia untuk diunduh.' },
  { q: 'Apakah harga sudah termasuk tiket pesawat?', a: 'Sebagian besar paket belum termasuk tiket pesawat kecuali disebutkan. Detail lengkap tertera pada masing-masing paket.' },
  { q: 'Apakah bisa reschedule atau refund?', a: 'Tentu. Kami menawarkan gratis pembatalan hingga 7 hari sebelum keberangkatan untuk sebagian besar paket.' },
  { q: 'Apakah tersedia paket khusus rombongan?', a: 'Ya, kami melayani paket privat dan rombongan. Silakan hubungi tim kami untuk penawaran khusus.' },
]

export default function Kontak() {
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [buka, setBuka] = useState<number | null>(0)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast('Pesanmu berhasil terkirim! Kami akan segera menghubungimu.')
      ;(e.target as HTMLFormElement).reset()
    }, 1200)
  }

  return (
    <div>
      <PageHero
        judul="Hubungi Kami"
        deskripsi="Punya pertanyaan atau ingin merancang perjalanan khusus? Tim kami siap membantu."
        gambar="/images/gili-boat.jpg"
        breadcrumb={[{ label: 'Beranda', to: '/beranda' }, { label: 'Kontak' }]}
      />

      <section className="container-xl py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* Info */}
          <div>
            <span className="section-eyebrow">Kontak</span>
            <h2 className="heading-lg mt-4">Mari Terhubung</h2>
            <p className="mt-3 text-muted">Kami senang mendengar rencanamu. Hubungi kami melalui kanal berikut atau isi formulir di samping.</p>

            <div className="mt-8 space-y-4">
              {info.map((i) => (
                <Reveal key={i.judul}>
                  <div className="flex items-start gap-4 rounded-2xl border border-black/5 p-4 dark:border-white/10">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-laut-500/15 text-laut-600 dark:text-laut-300">
                      <i.ikon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{i.judul}</p>
                      <p className="text-sm text-muted">{i.isi}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <button
              onClick={() => toast('Membuka WhatsApp (demo).', 'info')}
              className="btn mt-6 w-full bg-[#25D366] text-white hover:bg-[#1eb955]"
            >
              <MessageCircle className="h-5 w-5" /> Chat via WhatsApp
            </button>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <form onSubmit={submit} className="card p-7 md:p-9">
              <h3 className="font-display text-xl font-semibold">Kirim Pesan</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Nama Lengkap</label>
                  <input required placeholder="Nama Anda" className="input-field" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Email</label>
                  <input required type="email" placeholder="nama@email.com" className="input-field" />
                </div>
              </div>
              <div className="mt-4">
                <label className="mb-1.5 block text-sm font-medium">Subjek</label>
                <input required placeholder="Perihal pesan" className="input-field" />
              </div>
              <div className="mt-4">
                <label className="mb-1.5 block text-sm font-medium">Pesan</label>
                <textarea required rows={5} placeholder="Tuliskan pesanmu di sini..." className="input-field resize-none" />
              </div>
              <button type="submit" disabled={loading} className="btn-primary mt-5 w-full">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                {loading ? 'Mengirim...' : 'Kirim Pesan'}
              </button>
            </form>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-xl pb-20">
        <SectionHeader eyebrow="FAQ" judul="Pertanyaan yang Sering Diajukan" />
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faq.map((f, i) => (
            <div key={i} className="card overflow-hidden">
              <button
                onClick={() => setBuka(buka === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium"
              >
                {f.q}
                <span className={`shrink-0 text-2xl text-laut-500 transition-transform ${buka === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              <div className={`grid transition-all duration-300 ${buka === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm text-muted">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
