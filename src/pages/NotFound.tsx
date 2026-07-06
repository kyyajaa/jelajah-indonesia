import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20 text-white">
      <img src="/images/nusa-penida.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-malam-950/75" />
      <div className="container-xl relative text-center">
        <motion.p
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="font-display text-8xl font-bold text-gradient sm:text-9xl"
        >
          404
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-4 font-display text-3xl font-semibold sm:text-4xl"
        >
          Tersesat di Nusantara?
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mx-auto mt-3 max-w-md text-white/80"
        >
          Halaman yang kamu cari tidak ditemukan. Mari kembali menjelajah tempat-tempat indah lainnya.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <Link to="/beranda" className="btn-primary"><Home className="h-4 w-4" /> Ke Beranda</Link>
          <Link to="/destinasi" className="btn-ghost !text-white ring-white/30"><Compass className="h-4 w-4" /> Lihat Destinasi</Link>
        </motion.div>
      </div>
    </section>
  )
}
