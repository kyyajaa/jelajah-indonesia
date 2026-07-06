import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Sun, Moon, ShoppingBag, Heart, User, LogOut, ChevronDown } from 'lucide-react'
import Logo from '../ui/Logo'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import { useAppState } from '../../context/AppStateContext'
import { cn } from '../../lib/format'

const navLinks = [
  { to: '/beranda', label: 'Beranda' },
  { to: '/destinasi', label: 'Destinasi' },
  { to: '/paket-wisata', label: 'Paket Wisata' },
  { to: '/pengalaman', label: 'Pengalaman' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/tentang-kami', label: 'Tentang' },
  { to: '/kontak', label: 'Kontak' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > 24)
  const [open, setOpen] = useState(false)
  const [userMenu, setUserMenu] = useState(false)
  const { theme, toggle } = useTheme()
  const { user, logout } = useAuth()
  const { cartCount, wishlist } = useAppState()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [prevPath, setPrevPath] = useState(location.pathname)
  if (location.pathname !== prevPath) {
    setPrevPath(location.pathname)
    setOpen(false)
    setUserMenu(false)
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'py-2' : 'py-4',
      )}
    >
      <div className="container-xl">
        <nav
          className={cn(
            'flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500',
            scrolled ? 'glass shadow-soft' : 'bg-transparent',
          )}
        >
          <Logo light={!scrolled} />

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    cn(
                      'rounded-full px-4 py-2 text-sm font-medium transition-all',
                      isActive
                        ? 'bg-laut-500/15 text-laut-600 dark:text-laut-300'
                        : scrolled
                          ? 'hover:bg-black/5 dark:hover:bg-white/10'
                          : 'text-white/90 hover:bg-white/10',
                    )
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggle}
              aria-label="Ganti tema"
              className={cn(
                'grid h-10 w-10 place-items-center rounded-full transition-all',
                scrolled ? 'hover:bg-black/5 dark:hover:bg-white/10' : 'text-white hover:bg-white/10',
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </motion.span>
              </AnimatePresence>
            </button>

            <Link
              to="/destinasi"
              aria-label="Favorit"
              className={cn(
                'relative hidden h-10 w-10 place-items-center rounded-full transition-all sm:grid',
                scrolled ? 'hover:bg-black/5 dark:hover:bg-white/10' : 'text-white hover:bg-white/10',
              )}
            >
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/checkout"
              aria-label="Pesanan"
              className={cn(
                'relative grid h-10 w-10 place-items-center rounded-full transition-all',
                scrolled ? 'hover:bg-black/5 dark:hover:bg-white/10' : 'text-white hover:bg-white/10',
              )}
            >
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-laut-500 px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative hidden lg:block">
                <button
                  onClick={() => setUserMenu((v) => !v)}
                  className={cn(
                    'flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 transition-all',
                    scrolled ? 'hover:bg-black/5 dark:hover:bg-white/10' : 'text-white hover:bg-white/10',
                  )}
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-laut-500 to-senja-500 text-sm font-bold text-white">
                    {user.nama.charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-24 truncate text-sm font-medium">{user.nama}</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                <AnimatePresence>
                  {userMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      className="glass absolute right-0 mt-2 w-52 rounded-2xl p-2 shadow-card"
                    >
                      <div className="px-3 py-2">
                        <p className="text-sm font-semibold">{user.nama}</p>
                        <p className="truncate text-xs text-muted">{user.email}</p>
                      </div>
                      <hr className="my-1 border-black/5 dark:border-white/10" />
                      <button
                        onClick={() => {
                          logout()
                          navigate('/beranda')
                        }}
                        className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-red-500 hover:bg-red-500/10"
                      >
                        <LogOut className="h-4 w-4" /> Keluar
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/masuk" className="hidden lg:inline-flex btn-primary !py-2.5">
                <User className="h-4 w-4" /> Masuk
              </Link>
            )}

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              className={cn(
                'grid h-10 w-10 place-items-center rounded-full transition-all lg:hidden',
                scrolled ? 'hover:bg-black/5 dark:hover:bg-white/10' : 'text-white hover:bg-white/10',
              )}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="container-xl overflow-hidden lg:hidden"
          >
            <div className="glass mt-2 rounded-2xl p-3 shadow-card">
              {navLinks.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-xl px-4 py-3 text-sm font-medium transition-all',
                      isActive ? 'bg-laut-500/15 text-laut-600 dark:text-laut-300' : 'hover:bg-black/5 dark:hover:bg-white/10',
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <hr className="my-2 border-black/5 dark:border-white/10" />
              {user ? (
                <button
                  onClick={() => {
                    logout()
                    navigate('/beranda')
                  }}
                  className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-sm text-red-500"
                >
                  <LogOut className="h-4 w-4" /> Keluar ({user.nama})
                </button>
              ) : (
                <Link to="/masuk" className="btn-primary w-full">
                  <User className="h-4 w-4" /> Masuk / Daftar
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
