import { motion } from 'framer-motion'

export default function ProgressRing({
  value = 0,
  max = 100,
  size = 80,
  strokeWidth = 7,
  color = '#8B5CF6',
  trackColor = 'rgba(255,255,255,0.06)',
  children,
  label,
  className = '',
}) {
  const pct = Math.min(1, value / (max || 1))
  const r = (size - strokeWidth) / 2
  const circ = 2 * Math.PI * r
  const offset = circ * (1 - pct)
  const cx = size / 2
  const cy = size / 2

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}
         style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {children}
        {label && <span className="text-2xs text-txt-muted mt-0.5">{label}</span>}
      </div>
    </div>
  )
}
