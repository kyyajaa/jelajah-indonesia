import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, Eye, EyeOff, Loader2, Check } from 'lucide-react'
import AuthShell from '../components/layout/AuthShell'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Daftar() {
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [setuju, setSetuju] = useState(false)
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()

  const kekuatan = password.length >= 8 ? 3 : password.length >= 5 ? 2 : password.length > 0 ? 1 : 0
  const labelKekuatan = ['', 'Lemah', 'Sedang', 'Kuat'][kekuatan]

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!setuju) {
      toast('Harap setujui syarat & ketentuan.', 'error')
      return
    }
    setLoading(true)
    try {
      await register(nama, email, password)
      toast(`Akun berhasil dibuat. Selamat datang, ${nama}! 🎉`)
      navigate('/beranda')
    } catch {
      toast('Gagal mendaftar, coba lagi.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell
      judul="Mulai Petualanganmu"
      subjudul="Buat akun gratis dan temukan surga tersembunyi Indonesia."
      gambar="/images/raja-ampat.jpg"
      kutipan="Daftar hanya butuh semenit, tapi kenangannya bertahan seumur hidup."
      penulis="Fira, Makassar"
    >
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Nama Lengkap</label>
          <div className="relative">
            <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-malam-400" />
            <input
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Nama Anda"
              className="input-field pl-11"
            />
          </div>
        </div>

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
              placeholder="Minimal 8 karakter"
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
          {password && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex h-1.5 flex-1 gap-1">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={`h-full flex-1 rounded-full transition-colors ${
                      n <= kekuatan ? (kekuatan === 3 ? 'bg-laut-500' : kekuatan === 2 ? 'bg-senja-400' : 'bg-red-400') : 'bg-malam-200 dark:bg-malam-700'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-muted">{labelKekuatan}</span>
            </div>
          )}
        </div>

        <label className="flex cursor-pointer items-start gap-2 text-sm text-muted">
          <input
            type="checkbox"
            checked={setuju}
            onChange={(e) => setSetuju(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-malam-300 text-laut-500 focus:ring-laut-500"
          />
          Saya menyetujui{' '}
          <span className="font-medium text-laut-600 dark:text-laut-400">Syarat & Ketentuan</span> serta{' '}
          <span className="font-medium text-laut-600 dark:text-laut-400">Kebijakan Privasi</span>.
        </label>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
          {loading ? 'Membuat akun...' : 'Daftar Sekarang'}
        </button>

        <p className="text-center text-sm text-muted">
          Sudah punya akun?{' '}
          <Link to="/masuk" className="font-semibold text-laut-600 hover:underline dark:text-laut-400">
            Masuk di sini
          </Link>
        </p>
      </form>
    </AuthShell>
  )
}
