import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export interface CartItem {
  id: string
  nama: string
  destinasi: string
  gambar: string
  harga: number
  durasi: string
  jumlah: number
}

interface AppStateCtx {
  wishlist: string[]
  toggleWishlist: (id: string) => void
  isWished: (id: string) => boolean
  cart: CartItem[]
  addToCart: (item: Omit<CartItem, 'jumlah'>, jumlah?: number) => void
  removeFromCart: (id: string) => void
  updateQty: (id: string, jumlah: number) => void
  clearCart: () => void
  cartTotal: number
  cartCount: number
}

const Ctx = createContext<AppStateCtx | undefined>(undefined)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const raw = localStorage.getItem('ji-wishlist')
    return raw ? JSON.parse(raw) : []
  })
  const [cart, setCart] = useState<CartItem[]>(() => {
    const raw = localStorage.getItem('ji-cart')
    return raw ? JSON.parse(raw) : []
  })

  useEffect(() => {
    localStorage.setItem('ji-wishlist', JSON.stringify(wishlist))
  }, [wishlist])
  useEffect(() => {
    localStorage.setItem('ji-cart', JSON.stringify(cart))
  }, [cart])

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]))
  }, [])
  const isWished = useCallback((id: string) => wishlist.includes(id), [wishlist])

  const addToCart = useCallback((item: Omit<CartItem, 'jumlah'>, jumlah = 1) => {
    setCart((c) => {
      const existing = c.find((i) => i.id === item.id)
      if (existing) return c.map((i) => (i.id === item.id ? { ...i, jumlah: i.jumlah + jumlah } : i))
      return [...c, { ...item, jumlah }]
    })
  }, [])
  const removeFromCart = useCallback((id: string) => setCart((c) => c.filter((i) => i.id !== id)), [])
  const updateQty = useCallback(
    (id: string, jumlah: number) =>
      setCart((c) => c.map((i) => (i.id === id ? { ...i, jumlah: Math.max(1, jumlah) } : i))),
    [],
  )
  const clearCart = useCallback(() => setCart([]), [])

  const cartTotal = useMemo(() => cart.reduce((s, i) => s + i.harga * i.jumlah, 0), [cart])
  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.jumlah, 0), [cart])

  return (
    <Ctx.Provider
      value={{ wishlist, toggleWishlist, isWished, cart, addToCart, removeFromCart, updateQty, clearCart, cartTotal, cartCount }}
    >
      {children}
    </Ctx.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppState() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAppState harus di dalam AppStateProvider')
  return ctx
}
