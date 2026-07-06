import type { CartItem } from '../context/AppStateContext'

export interface OrderItem extends CartItem {
  kodeTiket: string
}

export interface Order {
  kodePesanan: string
  tanggal: string
  tanggalBerangkat: string
  nama: string
  email: string
  telepon: string
  metode: string
  items: OrderItem[]
  subtotal: number
  pajak: number
  total: number
}

const KODE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
function acak(len: number) {
  let s = ''
  for (let i = 0; i < len; i++) s += KODE[Math.floor(Math.random() * KODE.length)]
  return s
}

export function buatKodePesanan() {
  return `JI-${acak(4)}-${acak(4)}`
}

export function buatKodeTiket() {
  return `TKT${acak(8)}`
}

export function simpanOrder(order: Order) {
  localStorage.setItem('ji-order', JSON.stringify(order))
}

export function ambilOrder(): Order | null {
  const raw = localStorage.getItem('ji-order')
  return raw ? (JSON.parse(raw) as Order) : null
}
