import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Minus, Plus, ShoppingBag, ShieldCheck, CreditCard, Wallet, Building2, Loader2, ArrowRight, Tag } from 'lucide-react'
import { useAppState } from '../context/AppStateContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { formatRupiah } from '../lib/format'
import { buatKodePesanan, buatKodeTiket, simpanOrder, type Order } from '../lib/order'

const metodeBayar = [
  { id: 'kartu', label: 'Kartu Kredit / Debit', ikon: CreditCard, ket: 'Visa, Mastercard, JCB' },
  { id: 'ewallet', label: 'E-Wallet', ikon: Wallet, ket: 'GoPay, OVO, DANA, ShopeePay' },
  { id: 'va', label: 'Virtual Account', ikon: Building2, ket: 'BCA, Mandiri, BNI, BRI' },
]

const tanggalDefault = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10)

export default function Checkout() {
  const { cart, cartTotal, updateQty, removeFromCart, clearCart } = useAppState()
  const { user } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [nama, setNama] = useState(user?.nama ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [telepon, setTelepon] = useState('')
  const [tanggal, setTanggal] = useState(tanggalDefault)
  const [metode, setMetode] = useState('kartu')
  const [kupon, setKupon] = useState('')
  const [diskon, setDiskon] = useState(0)
  const [loading, setLoading] = useState(false)

  const subtotalSetelahDiskon = Math.max(0, cartTotal - diskon)
  const pajak = Math.round(subtotalSetelahDiskon * 0.11)
  const total = subtotalSetelahDiskon + pajak

  const pakaiKupon = () => {
    if (kupon.trim().toUpperCase() === 'JELAJAH10') {
      setDiskon(Math.round(cartTotal * 0.1))
      toast('Kupon berhasil dipakai! Diskon 10% 🎉')
    } else {
      toast('Kode kupon tidak valid. Coba "JELAJAH10".', 'error')
    }
  }

  const bayar = (e: React.FormEvent) => {
    e.preventDefault()
    if (cart.length === 0) return
    setLoading(true)
    setTimeout(() => {
      const order: Order = {
        kodePesanan: buatKodePesanan(),
        tanggal: new Date().toISOString(),
        tanggalBerangkat: tanggal,
        nama,
        email,
        telepon,
        metode: metodeBayar.find((m) => m.id === metode)?.label ?? metode,
        items: cart.map((i) => ({ ...i, kodeTiket: buatKodeTiket() })),
        subtotal: cartTotal,
        pajak,
        total,
      }
      simpanOrder(order)
      clearCart()
      setLoading(false)
      toast('Pembayaran berhasil! E-Ticket telah diterbitkan. 🎫')
      navigate('/e-ticket')
    }, 1600)
  }

  if (cart.length === 0) {
    return (
      <div className="container-xl grid min-h-[70vh] place-items-center pt-24">
        <div className="text-center">
          <span className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-malam-100 dark:bg-malam-800">
            <ShoppingBag className="h-11 w-11 text-malam-400" />
          </span>
          <h1 className="mt-6 heading-lg">Pesananmu Masih Kosong</h1>
          <p className="mx-auto mt-3 max-w-md text-muted">Yuk, mulai jelajahi destinasi dan paket wisata impianmu, lalu tambahkan ke pesanan.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/destinasi" className="btn-primary">Jelajahi Destinasi <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/paket-wisata" className="btn-outline">Lihat Paket Wisata</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container-xl pt-28">
      <h1 className="heading-lg">Checkout</h1>
      <p className="mt-2 text-muted">Selesaikan pemesananmu dengan aman dalam beberapa langkah mudah.</p>

      <form onSubmit={bayar} className="mt-10 grid gap-8 lg:grid-cols-[1fr_400px]">
        {/* Kiri */}
        <div className="space-y-8">
          {/* Item pesanan */}
          <section className="card p-6">
            <h2 className="font-display text-xl font-semibold">Ringkasan Pesanan</h2>
            <div className="mt-4 space-y-4">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-4 rounded-2xl border border-black/5 p-3 dark:border-white/10"
                  >
                    <img src={item.gambar} alt={item.nama} className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-semibold leading-tight">{item.nama}</h3>
                          <p className="text-xs text-muted">{item.destinasi} · {item.durasi}</p>
                        </div>
                        <button type="button" onClick={() => removeFromCart(item.id)} className="text-malam-400 hover:text-red-500">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={() => updateQty(item.id, item.jumlah - 1)} className="grid h-7 w-7 place-items-center rounded-full bg-malam-100 dark:bg-malam-800">
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold">{item.jumlah}</span>
                          <button type="button" onClick={() => updateQty(item.id, item.jumlah + 1)} className="grid h-7 w-7 place-items-center rounded-full bg-malam-100 dark:bg-malam-800">
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="font-display font-semibold text-laut-600 dark:text-laut-300">{formatRupiah(item.harga * item.jumlah)}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>

          {/* Data pemesan */}
          <section className="card p-6">
            <h2 className="font-display text-xl font-semibold">Data Pemesan</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium">Nama Lengkap</label>
                <input required value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama Anda" className="input-field" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Email</label>
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" className="input-field" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Nomor Telepon</label>
                <input required value={telepon} onChange={(e) => setTelepon(e.target.value)} placeholder="+62 812..." className="input-field" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium">Tanggal Keberangkatan</label>
                <input required type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} className="input-field" />
              </div>
            </div>
          </section>

          {/* Metode bayar */}
          <section className="card p-6">
            <h2 className="font-display text-xl font-semibold">Metode Pembayaran</h2>
            <div className="mt-4 space-y-3">
              {metodeBayar.map((m) => (
                <label
                  key={m.id}
                  className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition-all ${
                    metode === m.id ? 'border-laut-500 bg-laut-500/5' : 'border-black/10 dark:border-white/10'
                  }`}
                >
                  <input type="radio" name="metode" checked={metode === m.id} onChange={() => setMetode(m.id)} className="h-4 w-4 text-laut-500 focus:ring-laut-500" />
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-malam-100 text-laut-600 dark:bg-malam-800 dark:text-laut-300">
                    <m.ikon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{m.label}</p>
                    <p className="text-xs text-muted">{m.ket}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Kanan - ringkasan harga */}
        <aside>
          <div className="card sticky top-24 p-6">
            <h2 className="font-display text-xl font-semibold">Rincian Pembayaran</h2>

            <div className="mt-4 flex gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-xl bg-malam-100/70 px-3 dark:bg-malam-800/50">
                <Tag className="h-4 w-4 text-malam-400" />
                <input value={kupon} onChange={(e) => setKupon(e.target.value)} placeholder="Kode kupon" className="w-full bg-transparent py-2.5 text-sm outline-none" />
              </div>
              <button type="button" onClick={pakaiKupon} className="btn-ghost !px-4">Pakai</button>
            </div>

            <div className="mt-5 space-y-2.5 text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span>{formatRupiah(cartTotal)}</span>
              </div>
              {diskon > 0 && (
                <div className="flex justify-between text-laut-600 dark:text-laut-400">
                  <span>Diskon</span>
                  <span>−{formatRupiah(diskon)}</span>
                </div>
              )}
              <div className="flex justify-between text-muted">
                <span>Pajak & Layanan (11%)</span>
                <span>{formatRupiah(pajak)}</span>
              </div>
              <div className="flex justify-between border-t border-black/5 pt-3 font-display text-lg font-semibold dark:border-white/10">
                <span>Total</span>
                <span className="text-laut-600 dark:text-laut-300">{formatRupiah(total)}</span>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary mt-6 w-full">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
              {loading ? 'Memproses Pembayaran...' : `Bayar ${formatRupiah(total)}`}
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-laut-500" /> Pembayaran aman & terenkripsi
            </p>
            <p className="mt-2 text-center text-xs text-muted">Gunakan kupon <span className="font-semibold text-laut-600 dark:text-laut-400">JELAJAH10</span> untuk diskon 10%</p>
          </div>
        </aside>
      </form>
    </div>
  )
}
