import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Star } from 'lucide-react'
import Logo from '../ui/Logo'

interface Props {
  children: ReactNode
  judul: string
  subjudul: string
  gambar: string
  kutipan: string
  penulis: string
}

export default function AuthShell({ children, judul, subjudul, gambar, kutipan, penulis }: Props) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Sisi visual */}
      <div className="relative hidden overflow-hidden lg:block">
        <motion.img
          src={gambar}
          alt="Destinasi Indonesia"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 8, ease: 'easeOut' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-malam-950 via-malam-950/40 to-malam-950/30" />
        <div className="absolute inset-0 flex flex-col justify-between p-12 text-white">
          <Logo light />
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="glass max-w-md rounded-3xl p-7"
            >
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-senja-400 text-senja-400" />
                ))}
              </div>
              <p className="font-display text-xl italic leading-relaxed">“{kutipan}”</p>
              <p className="mt-4 text-sm font-medium text-white/80">— {penulis}</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Sisi form */}
      <div className="relative flex items-center justify-center bg-malam-50 px-6 py-12 dark:bg-malam-950">
        <div className="pointer-events-none absolute inset-0 bg-hero-radial opacity-40" />
        <div className="relative w-full max-w-md">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Logo />
          </div>
          <Link to="/beranda" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-laut-500">
            <ArrowLeft className="h-4 w-4" /> Kembali ke Beranda
          </Link>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="heading-lg">{judul}</h1>
            <p className="mt-2 text-muted">{subjudul}</p>
            <div className="mt-8">{children}</div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
