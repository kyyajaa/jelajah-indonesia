import { motion } from 'framer-motion'
import { Target, Eye, Leaf, Users, Award, Globe2 } from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import SectionHeader from '../components/ui/SectionHeader'
import { statistik } from '../data/content'

const nilai = [
  { ikon: Leaf, judul: 'Berkelanjutan', desc: 'Menjaga alam dan memberdayakan komunitas lokal di setiap destinasi.' },
  { ikon: Users, judul: 'Berpusat pada Tamu', desc: 'Kepuasan dan kenyamananmu adalah prioritas utama kami.' },
  { ikon: Award, judul: 'Kualitas Premium', desc: 'Standar layanan tinggi dari perencanaan hingga kepulangan.' },
  { ikon: Globe2, judul: 'Cinta Nusantara', desc: 'Mempromosikan keindahan Indonesia ke seluruh dunia.' },
]

const tim = [
  { nama: 'Rizky Maulana', peran: 'Founder & CEO', avatar: 'https://i.pravatar.cc/300?img=13' },
  { nama: 'Siti Nurhaliza', peran: 'Head of Experience', avatar: 'https://i.pravatar.cc/300?img=44' },
  { nama: 'Agus Firmansyah', peran: 'Lead Travel Designer', avatar: 'https://i.pravatar.cc/300?img=15' },
  { nama: 'Maya Anggraini', peran: 'Customer Happiness', avatar: 'https://i.pravatar.cc/300?img=47' },
]

export default function TentangKami() {
  return (
    <div>
      <PageHero
        judul="Tentang Jelajah Indonesia"
        deskripsi="Lahir dari kecintaan pada Nusantara, kami hadir untuk menghubungkanmu dengan keajaiban Indonesia."
        gambar="/images/toba.jpg"
        breadcrumb={[{ label: 'Beranda', to: '/beranda' }, { label: 'Tentang Kami' }]}
      />

      {/* Cerita */}
      <section className="container-xl py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-[2rem]">
                <img src="/images/rice-wide.jpg" alt="Perjalanan" className="aspect-[4/3] w-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-4 hidden w-48 overflow-hidden rounded-2xl shadow-card sm:block">
                <img src="/images/kecak.jpg" alt="" className="aspect-square w-full object-cover" />
              </div>
              <div className="absolute -left-4 -top-4 rounded-2xl bg-senja-500 px-5 py-4 text-white shadow-glow">
                <p className="font-display text-3xl font-bold">12+</p>
                <p className="text-xs">Tahun Pengalaman</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <span className="section-eyebrow">Cerita Kami</span>
            <h2 className="heading-lg mt-4">Menghubungkan Hati dengan Keindahan Nusantara</h2>
            <p className="mt-5 leading-relaxed text-muted">
              Jelajah Indonesia bermula dari sekelompok petualang yang percaya bahwa Indonesia menyimpan terlalu banyak keindahan untuk dilewatkan. Sejak 2013, kami telah membawa lebih dari 48.000 wisatawan menyusuri pantai perawan, gunung berapi megah, dan warisan budaya yang tak ternilai.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Kami bukan sekadar agen perjalanan — kami adalah kurator pengalaman, penjaga alam, dan sahabat perjalananmu. Setiap paket dirancang dengan cinta, detail, dan komitmen pada pariwisata yang bertanggung jawab.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-black/5 p-5 dark:border-white/10">
                <Target className="h-7 w-7 text-laut-500" />
                <h3 className="mt-3 font-display text-lg font-semibold">Misi Kami</h3>
                <p className="mt-1 text-sm text-muted">Menghadirkan pengalaman wisata autentik yang memberdayakan komunitas lokal.</p>
              </div>
              <div className="rounded-2xl border border-black/5 p-5 dark:border-white/10">
                <Eye className="h-7 w-7 text-senja-500" />
                <h3 className="mt-3 font-display text-lg font-semibold">Visi Kami</h3>
                <p className="mt-1 text-sm text-muted">Menjadi jembatan utama dunia untuk menemukan pesona Indonesia.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Statistik banner */}
      <section className="relative overflow-hidden bg-malam-900 py-16 text-white">
        <div className="pointer-events-none absolute inset-0 bg-hero-radial" />
        <div className="container-xl relative grid grid-cols-2 gap-8 md:grid-cols-4">
          {statistik.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-display text-4xl font-bold text-gradient sm:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-white/70">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Nilai */}
      <section className="container-xl py-16">
        <SectionHeader eyebrow="Nilai Kami" judul="Prinsip yang Kami Pegang" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {nilai.map((n, i) => (
            <Reveal key={n.judul} delay={i * 0.08}>
              <div className="card group h-full p-7 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-laut-500/15 text-laut-600 transition-transform duration-300 group-hover:scale-110 dark:text-laut-300">
                  <n.ikon className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{n.judul}</h3>
                <p className="mt-2 text-sm text-muted">{n.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Tim */}
      <section className="bg-malam-100/60 py-16 dark:bg-malam-900/40">
        <div className="container-xl">
          <SectionHeader eyebrow="Tim Kami" judul="Orang-Orang di Balik Petualanganmu" deskripsi="Tim penuh gairah yang berdedikasi mewujudkan perjalanan impianmu." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tim.map((m, i) => (
              <Reveal key={m.nama} delay={i * 0.08}>
                <div className="group overflow-hidden rounded-3xl bg-white shadow-card dark:bg-malam-900">
                  <div className="aspect-square overflow-hidden">
                    <img src={m.avatar} alt={m.nama} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-display text-lg font-semibold">{m.nama}</h3>
                    <p className="text-sm text-laut-600 dark:text-laut-400">{m.peran}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
