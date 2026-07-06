import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export interface User {
  nama: string
  email: string
}

interface AuthCtx {
  user: User | null
  login: (email: string, _password: string) => Promise<void>
  register: (nama: string, email: string, _password: string) => Promise<void>
  logout: () => void
}

const Ctx = createContext<AuthCtx | undefined>(undefined)
const KEY = 'ji-user'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === 'undefined') return null
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as User) : null
  })

  useEffect(() => {
    if (user) localStorage.setItem(KEY, JSON.stringify(user))
    else localStorage.removeItem(KEY)
  }, [user])

  // Simulasi autentikasi front-end (tanpa backend)
  const login = async (email: string) => {
    await new Promise((r) => setTimeout(r, 900))
    const nama = email.split('@')[0].replace(/[._]/g, ' ')
    setUser({ nama: nama.charAt(0).toUpperCase() + nama.slice(1), email })
  }

  const register = async (nama: string, email: string) => {
    await new Promise((r) => setTimeout(r, 1100))
    setUser({ nama, email })
  }

  const logout = () => setUser(null)

  return <Ctx.Provider value={{ user, login, register, logout }}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth harus di dalam AuthProvider')
  return ctx
}
