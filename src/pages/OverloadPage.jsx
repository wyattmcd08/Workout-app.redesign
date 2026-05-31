import { useState } from 'react'
import { motion } from 'framer-motion'
import { Trophy, TrendingUp, Zap, BarChart2, ChevronRight } from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  BarChart, Bar, CartesianGrid
} from 'recharts'
import useAppStore from '../store/useAppStore'
import Card from '../components/ui/Card'

const MUSCLE_GROUPS = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Arms']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-bg-elevated border border-bg-border rounded-2xl px-3 py-2 shadow-card">
      <p className="text-xs text-txt-muted mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="text-xs font-semibold" style={{ color: p.color }}>
          {p.value} lbs
        </p>
      ))}
    </div>
  )
}

function PRCard({ prKey, pr, rank }) {
  const rankConfig = {
    0: { color: '#F59E0B', label: '#1', glow: 'glow-amber' },
    1: { color: '#94A3B8', label: '#2', glow: '' },
    2: { color: '#F97316', label: '#3', glow: '' },
  }
  const cfg = rankConfig[rank] || rankConfig[1]
  const pctGain = pr.history.length >= 2
    ? Math.round(((pr.history.at(-1).weight - pr.history[0].weight) / pr.history[0].weight) * 100)
    : 0

  return (
    <Card className="p-4 overflow-hidden relative" style={{ flex: '0 0 auto', width: '72%', maxWidth: 260 }}>
      <div className="absolute top-3 right-3 text-xs font-black" style={{ color: cfg.color }}>{cfg.label}</div>
      <div className="absolute -bottom-4 -right-4 text-6xl opacity-5">🏆</div>

      <div className="text-xs text-txt-muted font-medium mb-1">{pr.name}</div>
      <div className="text-4xl font-black num-display" style={{ color: cfg.color }}>
        {pr.current}
        <span className="text-base font-medium text-txt-muted ml-1">{pr.unit}</span>
      </div>
      <div className="text-xs text-txt-muted mt-1">{pr.date}</div>

      {pctGain > 0 && (
        <div className="flex items-center gap-1 mt-2">
          <TrendingUp size={11} className="text-accent-emerald" />
          <span className="text-xs font-semibold text-accent-emerald">+{pctGain}% since start</span>
        </div>
      )}

      {/* Mini sparkline */}
      <div className="mt-3 -mx-1">
        <ResponsiveContainer width="100%" height={48}>
          <AreaChart data={pr.history.slice(-6)}>
            <defs>
              <linearGradient id={`g-${prKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={cfg.color} stopOpacity={0.4} />
                <stop offset="100%" stopColor={cfg.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="weight"
              stroke={cfg.color} strokeWidth={2}
              fill={`url(#g-${prKey})`}
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

function ExerciseProgressRow({ exercise }) {
  const [open, setOpen] = useState(false)
  return (
    <Card className="overflow-hidden">
      <motion.button
        className="w-full p-4 flex items-center justify-between"
        onClick={() => setOpen(!open)}
        whileTap={{ scale: 0.98 }}
      >
        <div className="text-left">
          <div className="text-sm font-bold text-txt-primary">{exercise.name}</div>
          <div className="text-xs text-txt-muted capitalize">{exercise.muscle}</div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-black text-accent-violet num-display">{exercise.pr} lbs</div>
            <div className="text-2xs text-accent-emerald">PR</div>
          </div>
          <ChevronRight size={15} className={`text-txt-muted transition-transform ${open ? 'rotate-90' : ''}`} />
        </div>
      </motion.button>

      {open && (
        <motion.div
          initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
          className="border-t border-bg-border overflow-hidden"
        >
          <div className="p-4">
            <p className="text-xs text-txt-muted mb-3">Estimated progression — recent 8 sessions</p>
            <ResponsiveContainer width="100%" height={100}>
              <AreaChart data={Array.from({ length: 8 }, (_, i) => ({
                s: `S${i+1}`,
                w: Math.round(exercise.pr * 0.78 + i * (exercise.pr * 0.03) + (Math.random() - 0.5) * 5),
              }))}>
                <defs>
                  <linearGradient id={`ex-${exercise.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="s" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="w" stroke="#8B5CF6" strokeWidth={2}
                  fill={`url(#ex-${exercise.id})`} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}
    </Card>
  )
}

export default function OverloadPage() {
  const { personalRecords, exercises, volumeByWeek } = useAppStore()
  const [filter, setFilter] = useState('All')

  const filteredExercises = exercises.filter((e) =>
    filter === 'All' || e.muscle.toLowerCase().includes(filter.toLowerCase()) ||
    (filter === 'Arms' && ['biceps', 'triceps'].includes(e.muscle))
  )

  const prEntries = Object.entries(personalRecords)

  return (
    <div className="page">
      <h1 className="text-3xl font-black text-txt-primary mb-6">Overload</h1>

      {/* Featured PRs — horizontal scroll */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs text-txt-muted uppercase tracking-wider font-medium">Featured PRs</p>
          <div className="flex items-center gap-1">
            <Trophy size={12} className="text-accent-amber" />
            <span className="text-xs text-txt-muted">Lifetime bests</span>
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4"
             style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}>
          {prEntries.map(([key, pr], i) => (
            <div key={key} style={{ scrollSnapAlign: 'start' }}>
              <PRCard prKey={key} pr={pr} rank={i} />
            </div>
          ))}
        </div>
      </div>

      {/* Weekly volume chart */}
      <div className="mt-6">
        <div className="flex items-center gap-2 mb-3">
          <BarChart2 size={15} className="text-accent-violet" />
          <p className="text-xs text-txt-muted uppercase tracking-wider font-medium">Weekly Volume (lbs)</p>
        </div>
        <Card className="p-4">
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={volumeByWeek.slice(-8)} barSize={10} barGap={3}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="week" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false}
                     tickFormatter={(v) => `${Math.round(v/1000)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="push"  fill="#8B5CF6" radius={[4,4,0,0]} name="Push"/>
              <Bar dataKey="pull"  fill="#22D3EE" radius={[4,4,0,0]} name="Pull"/>
              <Bar dataKey="legs"  fill="#10B981" radius={[4,4,0,0]} name="Legs"/>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 justify-center mt-2">
            {[['Push','#8B5CF6'], ['Pull','#22D3EE'], ['Legs','#10B981']].map(([l,c]) => (
              <div key={l} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-sm" style={{ background: c }} />
                <span className="text-2xs text-txt-muted">{l}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Exercises list */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs text-txt-muted uppercase tracking-wider font-medium">Exercise PRs</p>
          <span className="text-xs text-txt-muted">{filteredExercises.length} exercises</span>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-3 -mx-4 px-4">
          {MUSCLE_GROUPS.map((g) => (
            <motion.button
              key={g}
              className={`flex-none px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                filter === g
                  ? 'bg-accent-violet text-white'
                  : 'bg-bg-card text-txt-muted border border-bg-border'
              }`}
              whileTap={{ scale: 0.92 }}
              onClick={() => setFilter(g)}
            >
              {g}
            </motion.button>
          ))}
        </div>

        <div className="space-y-2">
          {filteredExercises.filter(e => e.pr > 0).map((ex) => (
            <ExerciseProgressRow key={ex.id} exercise={ex} />
          ))}
        </div>
      </div>
    </div>
  )
}
