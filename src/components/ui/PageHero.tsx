import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

interface Crumb {
  label: string
  to?: string
}

interface Props {
  judul: string
  deskripsi?: string
  gambar: string
  breadcrumb: Crumb[]
}

export default function PageHero({ judul, deskripsi, gambar, breadcrumb }: Props) {
  return (
    <section className="relative flex h-[46vh] min-h-[360px] items-center overflow-hidden">
      <motion.img
        src={gambar}
        alt={judul}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: 'easeOut' }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-malam-950/90 via-malam-950/50 to-malam-950/60" />
      <div className="container-xl relative pt-16 text-white">
        <motion.nav
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 flex items-center gap-1.5 text-sm text-white/70"
        >
          {breadcrumb.map((c, i) => (
            <span key={c.label} className="flex items-center gap-1.5">
              {c.to ? (
                <Link to={c.to} className="transition-colors hover:text-white">
                  {c.label}
                </Link>
              ) : (
                <span className="text-white">{c.label}</span>
              )}
              {i < breadcrumb.length - 1 && <ChevronRight className="h-4 w-4" />}
            </span>
          ))}
        </motion.nav>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="heading-xl max-w-3xl"
        >
          {judul}
        </motion.h1>
        {deskripsi && (
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-lg text-white/85"
          >
            {deskripsi}
          </motion.p>
        )}
      </div>
    </section>
  )
}
