import { motion } from 'framer-motion'

export default function Card({ children, className = '', glow, onClick, style }) {
  const glowClass = glow === 'violet'  ? 'card-glow-violet'
                  : glow === 'cyan'    ? 'card-glow-cyan'
                  : glow === 'emerald' ? 'card-glow-emerald'
                  : ''

  const base = `rounded-3xl bg-bg-card border border-bg-border ${glowClass} ${className}`

  if (onClick) {
    return (
      <motion.div
        className={base}
        style={style}
        onClick={onClick}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.12 }}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={base} style={style}>
      {children}
    </div>
  )
}
