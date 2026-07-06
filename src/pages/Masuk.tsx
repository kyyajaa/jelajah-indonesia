import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, Loader2 } from 'lucide-react'
import AuthShell from '../components/layout/AuthShell'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Masuk() {
  const [email, setEmail] = useState('tamu@jelajahindonesia.id')
  const [password, setPassword] = useState('rahasia123')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(email, password)
      toast('Selamat datang kembali! 🌴')
      navigate('/beranda')
    } catch {
      toast('Gagal masuk, coba lagi.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell
      judul="Selamat Datang Kembali"
      subjudul="Masuk untuk melanjutkan petualanganmu di Nusantara."
      gambar="/images/bali.jpg"
      kutipan="Perjalanan terbaik dalam hidup saya dimulai dari satu klik di Jelajah Indonesia."
      penulis="Andini, Jakarta"
    >
      <form onSubmit={submit} className="space-y-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Email</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-malam-400" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="input-field pl-11"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">Kata Sandi</label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-malam-400" />
            <input
              type={show ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input-field px-11"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-malam-400 hover:text-laut-500"
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-muted">
            <input type="checkbox" className="h-4 w-4 rounded border-malam-300 text-laut-500 focus:ring-laut-500" />
            Ingat saya
          </label>
          <button type="button" className="font-medium text-laut-600 hover:underline dark:text-laut-400">
            Lupa sandi?
          </button>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {loading ? 'Memproses...' : 'Masuk'}
        </button>

        <div className="relative py-2 text-center">
          <span className="relative z-10 bg-malam-50 px-3 text-xs text-muted dark:bg-malam-950">atau lanjut dengan</span>
          <span className="absolute inset-x-0 top-1/2 h-px bg-black/10 dark:bg-white/10" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => toast('Login sosial (demo).', 'info')} className="btn-ghost">
            Google
          </button>
          <button type="button" onClick={() => toast('Login sosial (demo).', 'info')} className="btn-ghost">
            Facebook
          </button>
        </div>

        <p className="text-center text-sm text-muted">
          Belum punya akun?{' '}
          <Link to="/daftar" className="font-semibold text-laut-600 hover:underline dark:text-laut-400">
            Daftar sekarang
          </Link>
        </p>
      </form>
    </AuthShell>
  )
}
