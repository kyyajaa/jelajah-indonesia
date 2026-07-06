import { Link } from 'react-router-dom'
import { MountainSnow } from 'lucide-react'

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/beranda" className="group flex items-center gap-2.5">
      <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-laut-500 to-senja-500 text-white shadow-glow transition-transform duration-300 group-hover:scale-105">
        <MountainSnow className="h-5 w-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-lg font-semibold tracking-tight ${light ? 'text-white' : ''}`}>
          Jelajah<span className="text-laut-500">Indonesia</span>
        </span>
        <span className={`text-[10px] font-medium uppercase tracking-[0.25em] ${light ? 'text-white/70' : 'text-muted'}`}>
          Nikmati Nusantara
        </span>
      </span>
    </Link>
  )
}
