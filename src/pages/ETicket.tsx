import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toPng } from 'html-to-image'
import { CheckCircle2, Download, Plane, Calendar, User, MapPin, Clock, Ticket, Home, Loader2, Sparkles } from 'lucide-react'
import { ambilOrder, type Order, type OrderItem } from '../lib/order'
import { formatRupiah } from '../lib/format'
import FakeQR from '../components/ui/FakeQR'
import { useToast } from '../context/ToastContext'

function TicketCard({ order, item, index }: { order: Order; item: OrderItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [unduh, setUnduh] = useState(false)
  const { toast } = useToast()

  const download = async () => {
    if (!ref.current) return
    setUnduh(true)
    try {
      const dataUrl = await toPng(ref.current, { pixelRatio: 2, cacheBust: true, skipFonts: true })
      const link = document.createElement('a')
      link.download = `e-ticket-${item.kodeTiket}.png`
      link.href = dataUrl
      link.click()
      toast('E-Ticket berhasil diunduh! 🎫')
    } catch {
      toast('Gagal mengunduh tiket. Coba lagi.', 'error')
    } finally {
      setUnduh(false)
    }
  }

  const tglBerangkat = new Date(order.tanggalBerangkat).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12 }}
    >
      <div ref={ref} className="relative overflow-hidden rounded-3xl bg-white shadow-card dark:bg-malam-900">
        {/* Header bergambar */}
        <div className="relative h-40">
          <img src={item.gambar} alt={item.nama} className="h-full w-full object-cover" crossOrigin="anonymous" />
          <div className="absolute inset-0 bg-gradient-to-r from-malam-950/85 via-malam-950/50 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-display text-lg font-semibold">
                <Plane className="h-5 w-5 text-laut-300" /> Jelajah Indonesia
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">E-TICKET</span>
            </div>
            <div>
              <p className="text-xs text-white/70">Destinasi</p>
              <h3 className="font-display text-2xl font-semibold">{item.nama}</h3>
              <p className="flex items-center gap-1 text-sm text-white/80"><MapPin className="h-3.5 w-3.5" /> {item.destinasi}</p>
            </div>
          </div>
        </div>

        {/* Perforasi */}
        <div className="relative flex items-center">
          <span className="absolute -left-3 h-6 w-6 rounded-full bg-malam-50 dark:bg-malam-950" />
          <div className="my-0 h-px w-full border-t-2 border-dashed border-malam-200 dark:border-malam-700" />
          <span className="absolute -right-3 h-6 w-6 rounded-full bg-malam-50 dark:bg-malam-950" />
        </div>

        {/* Detail */}
        <div className="grid gap-5 p-6 sm:grid-cols-[1fr_auto]">
          <div className="grid grid-cols-2 gap-x-4 gap-y-4">
            <Info ikon={User} label="Nama Pemesan" nilai={order.nama} />
            <Info ikon={Ticket} label="Kode Tiket" nilai={item.kodeTiket} />
            <Info ikon={Calendar} label="Tanggal Berangkat" nilai={tglBerangkat} />
            <Info ikon={Clock} label="Durasi" nilai={item.durasi} />
            <Info ikon={User} label="Jumlah Peserta" nilai={`${item.jumlah} orang`} />
            <Info ikon={MapPin} label="Kode Pesanan" nilai={order.kodePesanan} />
          </div>
          <div className="flex flex-col items-center justify-center gap-2 border-t border-dashed border-malam-200 pt-4 dark:border-malam-700 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
            <FakeQR value={item.kodeTiket} size={104} />
            <p className="text-center text-[10px] text-muted">Pindai saat check-in</p>
          </div>
        </div>

        <div className="flex items-center justify-between bg-laut-500/10 px-6 py-3">
          <span className="text-xs text-muted">Total Dibayar</span>
          <span className="font-display text-lg font-semibold text-laut-600 dark:text-laut-300">{formatRupiah(item.harga * item.jumlah)}</span>
        </div>
      </div>

      <button onClick={download} disabled={unduh} className="btn-outline mt-4 w-full">
        {unduh ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
        {unduh ? 'Menyiapkan...' : 'Unduh E-Ticket (PNG)'}
      </button>
    </motion.div>
  )
}

function Info({ ikon: Icon, label, nilai }: { ikon: typeof User; label: string; nilai: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-laut-500" />
      <div className="min-w-0">
        <p className="text-[11px] text-muted">{label}</p>
        <p className="truncate text-sm font-semibold">{nilai}</p>
      </div>
    </div>
  )
}

export default function ETicket() {
  const [order] = useState<Order | null>(() => ambilOrder())
  const navigate = useNavigate()

  if (!order) {
    return (
      <div className="container-xl grid min-h-[70vh] place-items-center pt-24 text-center">
        <div>
          <Ticket className="mx-auto h-14 w-14 text-malam-300" />
          <h1 className="mt-5 heading-lg">Belum Ada E-Ticket</h1>
          <p className="mx-auto mt-3 max-w-md text-muted">Selesaikan pemesanan terlebih dahulu untuk mendapatkan e-ticket perjalananmu.</p>
          <Link to="/paket-wisata" className="btn-primary mt-6">Pesan Sekarang</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container-xl pt-28">
      {/* Sukses */}
      <div className="mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-laut-500/15"
        >
          <CheckCircle2 className="h-11 w-11 text-laut-500" />
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-5 heading-lg">
          Pembayaran Berhasil!
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-3 text-muted">
          Terima kasih, <span className="font-semibold text-laut-600 dark:text-laut-400">{order.nama}</span>! Pesananmu{' '}
          <span className="font-semibold">{order.kodePesanan}</span> telah dikonfirmasi. E-ticket juga dikirim ke {order.email}.
        </motion.p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-senja-500/10 px-4 py-2 text-sm font-medium text-senja-600 dark:text-senja-400">
          <Sparkles className="h-4 w-4" /> Simpan e-ticket untuk ditunjukkan saat check-in
        </div>
      </div>

      {/* Tiket */}
      <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-2">
        {order.items.map((item, i) => (
          <TicketCard key={item.kodeTiket} order={order} item={item} index={i} />
        ))}
      </div>

      {/* Ringkasan */}
      <div className="mx-auto mt-10 max-w-md rounded-3xl bg-malam-100/60 p-6 dark:bg-malam-900/40">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-muted"><span>Subtotal</span><span>{formatRupiah(order.subtotal)}</span></div>
          <div className="flex justify-between text-muted"><span>Pajak & Layanan</span><span>{formatRupiah(order.pajak)}</span></div>
          <div className="flex justify-between border-t border-black/10 pt-2 font-display text-lg font-semibold dark:border-white/10">
            <span>Total</span><span className="text-laut-600 dark:text-laut-300">{formatRupiah(order.total)}</span>
          </div>
          <p className="pt-1 text-xs text-muted">Metode: {order.metode}</p>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-md flex-wrap justify-center gap-3 pb-8">
        <button onClick={() => navigate('/beranda')} className="btn-primary"><Home className="h-4 w-4" /> Kembali ke Beranda</button>
        <button onClick={() => navigate('/destinasi')} className="btn-outline">Jelajah Lagi</button>
      </div>
    </div>
  )
}
