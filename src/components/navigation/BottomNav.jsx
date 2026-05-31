import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, Dumbbell, Activity, Apple, TrendingUp, MoreHorizontal,
         Zap, FlaskConical, X } from 'lucide-react'
import { useState } from 'react'

const TABS = [
  { path: '/',          label: 'Home',    Icon: Home     },
  { path: '/workout',   label: 'Workout', Icon: Dumbbell },
  { path: '/recovery',  label: 'Recover', Icon: Activity },
  { path: '/nutrition', label: 'Nutrition',Icon: Apple   },
  { path: '/progress',  label: 'Progress',Icon: TrendingUp },
]

const MORE_ITEMS = [
  { path: '/overload', label: 'Overload Tracker', Icon: Zap,         color: '#F59E0B', desc: 'PRs & strength trends' },
  { path: '/peptide',  label: 'Peptides',          Icon: FlaskConical,color: '#22D3EE', desc: 'Dose calculator & log' },
]

export default function BottomNav() {
  const navigate  = useNavigate()
  const { pathname } = useLocation()
  const [moreOpen, setMoreOpen] = useState(false)

  const isActive = (path) => pathname === path

  return (
    <>
      {/* More sheet */}
      <AnimatePresence>
        {moreOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMoreOpen(false)}
            />
            <motion.div
              className="fixed bottom-0 left-0 right-0 z-50 max-w-[430px] mx-auto
                         rounded-t-[28px] bg-bg-surface border border-bg-border border-b-0"
              style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 350 }}
            >
              <div className="flex items-center justify-between px-5 pt-4 pb-3">
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-bg-border" />
                <span className="text-base font-semibold text-txt-primary mt-2">More</span>
                <button
                  className="mt-2 p-1.5 rounded-xl text-txt-muted"
                  onClick={() => setMoreOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="px-4 pb-6 space-y-3">
                {MORE_ITEMS.map(({ path, label, Icon, color, desc }) => (
                  <motion.button
                    key={path}
                    className="w-full flex items-center gap-4 p-4 rounded-2xl bg-bg-card border border-bg-border text-left"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => { navigate(path); setMoreOpen(false) }}
                  >
                    <div className="w-11 h-11 rounded-2xl flex items-center justify-center"
                         style={{ background: `${color}20` }}>
                      <Icon size={22} style={{ color }} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-txt-primary">{label}</div>
                      <div className="text-xs text-txt-muted">{desc}</div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Nav bar */}
      <nav className="bottom-nav glass border-t border-bg-border">
        <div className="flex items-center justify-around px-2 pt-2 pb-1">
          {TABS.map(({ path, label, Icon }) => {
            const active = isActive(path)
            return (
              <motion.button
                key={path}
                className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl min-w-[56px]"
                whileTap={{ scale: 0.88 }}
                onClick={() => navigate(path)}
              >
                <div className="relative">
                  <Icon
                    size={22}
                    strokeWidth={active ? 2.2 : 1.7}
                    style={{ color: active ? '#8B5CF6' : '#475569' }}
                  />
                  {active && (
                    <motion.div
                      layoutId="nav-dot"
                      className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent-violet"
                      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                    />
                  )}
                </div>
                <span
                  className="text-2xs font-medium"
                  style={{ color: active ? '#8B5CF6' : '#475569' }}
                >
                  {label}
                </span>
              </motion.button>
            )
          })}

          {/* More button */}
          <motion.button
            className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl min-w-[56px]"
            whileTap={{ scale: 0.88 }}
            onClick={() => setMoreOpen(true)}
          >
            <MoreHorizontal size={22} strokeWidth={1.7} style={{ color: '#475569' }} />
            <span className="text-2xs font-medium text-txt-disabled">More</span>
          </motion.button>
        </div>
      </nav>
    </>
  )
}
