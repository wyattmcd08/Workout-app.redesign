import { motion } from 'framer-motion'
import { Activity, Clock, Zap } from 'lucide-react'
import useAppStore from '../store/useAppStore'
import Card from '../components/ui/Card'
import ProgressRing from '../components/ui/ProgressRing'
import BodyDiagram from '../components/recovery/BodyDiagram'
import {
  getFatigueColor, getFatigueLabel, getFatigueBg,
  hoursToRecovery, overallRecoveryScore
} from '../utils/fatigue'

const MUSCLE_ORDER = [
  ['chest', 'Chest'],
  ['shoulders', 'Shoulders'],
  ['triceps', 'Triceps'],
  ['back', 'Back'],
  ['lats', 'Lats'],
  ['biceps', 'Biceps'],
  ['abs', 'Abs'],
  ['quads', 'Quads'],
  ['hamstrings', 'Hamstrings'],
  ['glutes', 'Glutes'],
  ['calves', 'Calves'],
  ['lowerBack', 'Lower Back'],
]

function MuscleRow({ muscleKey, label, data }) {
  if (!data) return null
  const color = getFatigueColor(data.fatigue)
  const hrs   = hoursToRecovery(data.fatigue, data.recoveryHours)

  return (
    <motion.div
      className="flex items-center gap-3 p-3 rounded-2xl"
      style={{ background: getFatigueBg(data.fatigue) }}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <div className="w-2.5 h-2.5 rounded-full flex-none" style={{ background: color }} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-semibold text-txt-primary">{label}</span>
          <span className="text-xs font-bold num-display" style={{ color }}>{data.fatigue}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-bg-elevated/50 overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: color }}
            initial={{ width: 0 }}
            animate={{ width: `${data.fatigue}%` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
      <div className="text-right flex-none">
        <div className="text-xs font-medium" style={{ color }}>{getFatigueLabel(data.fatigue)}</div>
        {hrs > 0 && (
          <div className="flex items-center gap-0.5 text-2xs text-txt-muted">
            <Clock size={9} />
            <span>{hrs}h</span>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function RecoveryPage() {
  const { muscleRecovery } = useAppStore()
  const recovScore = overallRecoveryScore(muscleRecovery)
  const recovColor = getFatigueColor(100 - recovScore)

  const mostFatigued = Object.entries(muscleRecovery)
    .sort(([, a], [, b]) => b.fatigue - a.fatigue)
    .slice(0, 3)

  const freshMuscles = Object.values(muscleRecovery).filter(m => m.fatigue < 30).length
  const totalMuscles = Object.values(muscleRecovery).length

  return (
    <div className="page">
      <h1 className="text-3xl font-black text-txt-primary mb-6">Recovery</h1>

      {/* Overall recovery score */}
      <Card className="p-5 mb-4" glow={recovScore > 70 ? 'emerald' : recovScore > 40 ? undefined : 'violet'}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-txt-muted uppercase tracking-wider font-medium">Overall Recovery</p>
            <div className="text-5xl font-black num-display mt-1" style={{ color: recovColor }}>
              {recovScore}<span className="text-xl text-txt-muted font-medium">%</span>
            </div>
            <p className="text-sm font-semibold mt-1" style={{ color: recovColor }}>
              {getFatigueLabel(100 - recovScore)}
            </p>
            <p className="text-xs text-txt-muted mt-1">
              {freshMuscles}/{totalMuscles} muscle groups ready
            </p>
          </div>
          <ProgressRing
            value={recovScore} max={100} size={96} strokeWidth={8}
            color={recovColor}
            trackColor="rgba(255,255,255,0.05)"
          >
            <Activity size={20} style={{ color: recovColor }} />
          </ProgressRing>
        </div>
      </Card>

      {/* Most fatigued */}
      <div className="mb-4">
        <p className="text-xs text-txt-muted uppercase tracking-wider font-medium mb-3">
          Most Fatigued
        </p>
        <div className="grid grid-cols-3 gap-2">
          {mostFatigued.map(([key, data]) => {
            const label = MUSCLE_ORDER.find(([k]) => k === key)?.[1] || key
            const color = getFatigueColor(data.fatigue)
            return (
              <Card key={key} className="p-3 text-center">
                <div className="text-lg font-black num-display" style={{ color }}>{data.fatigue}%</div>
                <div className="text-xs text-txt-muted mt-0.5">{label}</div>
                <div className="flex items-center justify-center gap-0.5 mt-1 text-2xs text-txt-muted">
                  <Clock size={9} />
                  <span>{hoursToRecovery(data.fatigue, data.recoveryHours)}h left</span>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Body diagram */}
      <div className="mb-4">
        <p className="text-xs text-txt-muted uppercase tracking-wider font-medium mb-3">Muscle Map</p>
        <BodyDiagram muscles={muscleRecovery} />
      </div>

      {/* All muscles list */}
      <div>
        <p className="text-xs text-txt-muted uppercase tracking-wider font-medium mb-3">All Muscles</p>
        <div className="space-y-1.5">
          {MUSCLE_ORDER.map(([key, label]) =>
            muscleRecovery[key] ? (
              <MuscleRow key={key} muscleKey={key} label={label} data={muscleRecovery[key]} />
            ) : null
          )}
        </div>
      </div>

      {/* Recovery tips */}
      <Card className="mt-4 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Zap size={15} className="text-accent-amber" />
          <span className="text-sm font-bold text-txt-primary">Recovery Tips</span>
        </div>
        <div className="space-y-2">
          {[
            'Aim for 7–9 hours of sleep tonight',
            recovScore < 60 ? 'Consider active recovery or mobility work' : 'You\'re primed — great day to train!',
            'Hydrate: 0.5–1 oz per lb bodyweight',
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-accent-violet text-sm">•</span>
              <span className="text-xs text-txt-secondary">{tip}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
