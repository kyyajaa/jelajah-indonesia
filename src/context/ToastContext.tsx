import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, X, AlertTriangle } from 'lucide-react'

type ToastType = 'success' | 'info' | 'error'
interface Toast {
  id: number
  type: ToastType
  pesan: string
}

interface ToastCtx {
  toast: (pesan: string, type?: ToastType) => void
}

const Ctx = createContext<ToastCtx | undefined>(undefined)

const icons = {
  success: CheckCircle2,
  info: Info,
  error: AlertTriangle,
}
const colors = {
  success: 'text-laut-500',
  info: 'text-senja-500',
  error: 'text-red-500',
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const toast = useCallback((pesan: string, type: ToastType = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, type, pesan }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800)
  }, [])

  const remove = (id: number) => setToasts((t) => t.filter((x) => x.id !== id))

  return (
    <Ctx.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-24 z-[100] flex flex-col items-center gap-3 px-4">
        <AnimatePresence>
          {toasts.map((t) => {
            const Icon = icons[t.type]
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: -24, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="glass pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl px-4 py-3 shadow-card"
              >
                <Icon className={`h-5 w-5 shrink-0 ${colors[t.type]}`} />
                <p className="flex-1 text-sm font-medium">{t.pesan}</p>
                <button onClick={() => remove(t.id)} className="text-malam-400 hover:text-malam-600 dark:hover:text-white">
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useToast harus di dalam ToastProvider')
  return ctx
}
