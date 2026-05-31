import { motion } from 'framer-motion'

const MACRO_COLORS = {
  protein: '#8B5CF6',
  carbs:   '#22D3EE',
  fat:     '#F59E0B',
}

export function MacroBar({ label, value, max, unit = 'g', color }) {
  const pct = Math.min(100, Math.round((value / (max || 1)) * 100))
  const c = color || MACRO_COLORS[label.toLowerCase()] || '#8B5CF6'

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-xs text-txt-secondary font-medium">{label}</span>
        <span className="text-xs font-semibold num-display" style={{ color: c }}>
          {value}<span className="text-txt-muted font-normal">/{max}{unit}</span>
        </span>
      </div>
      <div className="h-2 rounded-full bg-bg-elevated overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: c }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

export function MacroTriple({ protein, carbs, fat, targets }) {
  return (
    <div className="space-y-3">
      <MacroBar label="Protein" value={protein} max={targets.protein} color="#8B5CF6" />
      <MacroBar label="Carbs"   value={carbs}   max={targets.carbs}   color="#22D3EE" />
      <MacroBar label="Fat"     value={fat}      max={targets.fat}     color="#F59E0B" />
    </div>
  )
}
