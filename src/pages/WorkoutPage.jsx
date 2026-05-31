import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Square, Plus, Check, ChevronDown, ChevronUp, Timer,
         Trash2, Dumbbell, Clock, Flame, BarChart2 } from 'lucide-react'
import useAppStore from '../store/useAppStore'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { formatDuration, formatVolume } from '../utils/calculations'
import { format, subDays } from 'date-fns'

function RestTimerBar() {
  const { restTimer, stopRestTimer, tickRestTimer } = useAppStore()
  const intervalRef = useRef(null)

  useEffect(() => {
    if (restTimer.active) {
      intervalRef.current = setInterval(() => tickRestTimer(), 1000)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [restTimer.active])

  if (!restTimer.active) return null
  const pct = restTimer.seconds / restTimer.duration

  return (
    <motion.div
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -60, opacity: 0 }}
      className="sticky top-0 z-30 mx-4 mt-2 rounded-2xl overflow-hidden glass border border-bg-border"
    >
      <div className="h-1 bg-bg-elevated">
        <motion.div className="h-full bg-accent-violet rounded-full" style={{ width: `${pct * 100}%` }}
          animate={{ width: `${pct * 100}%` }} transition={{ duration: 0.9 }}/>
      </div>
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <Timer size={16} className="text-accent-violet" />
          <span className="text-sm font-semibold text-txt-primary">Rest Timer</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xl font-black num-display text-accent-violet">
            {Math.floor(restTimer.seconds / 60)}:{String(restTimer.seconds % 60).padStart(2, '0')}
          </span>
          <button onClick={stopRestTimer} className="text-txt-muted hover:text-txt-primary">
            <Square size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function SetRow({ set, idx, exIdx, onUpdate, onToggle }) {
  const { startRestTimer } = useAppStore()
  return (
    <motion.div
      className={`flex items-center gap-2 py-2 rounded-xl px-2 transition-colors ${set.done ? 'bg-accent-violet/10' : ''}`}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: idx * 0.03 }}
    >
      <span className="w-6 text-xs text-txt-muted font-semibold text-center">{idx + 1}</span>
      <input
        type="number"
        placeholder="lbs"
        value={set.weight}
        onChange={(e) => onUpdate(exIdx, idx, 'weight', e.target.value)}
        className="flex-1 bg-bg-elevated text-txt-primary text-sm font-semibold text-center
                   rounded-xl px-2 py-2 border border-bg-border focus:border-accent-violet
                   focus:outline-none placeholder-txt-disabled"
      />
      <span className="text-txt-muted text-xs">×</span>
      <input
        type="number"
        placeholder="reps"
        value={set.reps}
        onChange={(e) => onUpdate(exIdx, idx, 'reps', e.target.value)}
        className="flex-1 bg-bg-elevated text-txt-primary text-sm font-semibold text-center
                   rounded-xl px-2 py-2 border border-bg-border focus:border-accent-violet
                   focus:outline-none placeholder-txt-disabled"
      />
      <motion.button
        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors
          ${set.done ? 'bg-accent-violet text-white' : 'bg-bg-elevated text-txt-muted border border-bg-border'}`}
        whileTap={{ scale: 0.88 }}
        onClick={() => {
          onToggle(exIdx, idx)
          if (!set.done) startRestTimer(90)
        }}
      >
        <Check size={15} />
      </motion.button>
    </motion.div>
  )
}

function ExerciseCard({ exercise, exIdx }) {
  const { updateExerciseSet, addSet, toggleSetDone, toggleExerciseExpanded } = useAppStore()
  const doneSets = exercise.sets.filter((s) => s.done).length

  return (
    <Card className="overflow-hidden">
      {/* Header */}
      <motion.button
        className="w-full flex items-center justify-between p-4"
        onClick={() => toggleExerciseExpanded(exIdx)}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-accent-violet/10 flex items-center justify-center">
            <Dumbbell size={17} className="text-accent-violet" />
          </div>
          <div className="text-left">
            <div className="text-sm font-bold text-txt-primary">{exercise.name}</div>
            <div className="text-xs text-txt-muted">
              {doneSets}/{exercise.sets.length} sets
              {exercise.sets[0]?.weight ? ` · ${exercise.sets[0].weight} lbs` : ''}
            </div>
          </div>
        </div>
        {exercise.expanded ? <ChevronUp size={16} className="text-txt-muted" /> : <ChevronDown size={16} className="text-txt-muted" />}
      </motion.button>

      {/* Expanded sets */}
      <AnimatePresence initial={false}>
        {exercise.expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-2">
              {/* Column labels */}
              <div className="flex items-center gap-2 px-2 pb-1">
                <span className="w-6" />
                <span className="flex-1 text-2xs text-txt-muted text-center">Weight</span>
                <span className="w-4" />
                <span className="flex-1 text-2xs text-txt-muted text-center">Reps</span>
                <span className="w-9" />
              </div>

              {exercise.sets.map((set, i) => (
                <SetRow
                  key={set.id}
                  set={set} idx={i} exIdx={exIdx}
                  onUpdate={updateExerciseSet}
                  onToggle={toggleSetDone}
                />
              ))}

              <button
                className="w-full mt-2 py-2.5 rounded-xl border border-dashed border-bg-border
                           text-xs text-txt-muted flex items-center justify-center gap-1.5
                           hover:border-accent-violet hover:text-accent-violet transition-colors"
                onClick={() => addSet(exIdx)}
              >
                <Plus size={14} /> Add Set
              </button>
            </div>
            <div className="h-4" />
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}

function ActiveWorkoutView() {
  const { activeWorkout, finishWorkout, discardWorkout } = useAppStore()
  const [elapsed, setElapsed] = useState(0)
  const [showDiscard, setShowDiscard] = useState(false)

  useEffect(() => {
    const iv = setInterval(() => {
      setElapsed(Math.floor((Date.now() - activeWorkout.startTime) / 1000))
    }, 1000)
    return () => clearInterval(iv)
  }, [activeWorkout.startTime])

  const totalDone = activeWorkout.exercises.reduce((a, ex) =>
    a + ex.sets.filter((s) => s.done).length, 0)
  const totalSets = activeWorkout.exercises.reduce((a, ex) => a + ex.sets.length, 0)

  const mm = Math.floor(elapsed / 60)
  const ss = String(elapsed % 60).padStart(2, '0')

  return (
    <div>
      <RestTimerBar />

      {/* Active header */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-emerald animate-pulse" />
              <span className="text-xs text-accent-emerald font-semibold uppercase tracking-wider">Active</span>
            </div>
            <h1 className="text-2xl font-black text-txt-primary">{activeWorkout.splitName} Day</h1>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1.5">
              <Clock size={14} className="text-txt-muted" />
              <span className="text-xl font-black num-display text-txt-primary">{mm}:{ss}</span>
            </div>
            <div className="text-xs text-txt-muted">{totalDone}/{totalSets} sets done</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 rounded-full bg-bg-elevated overflow-hidden mb-4">
          <motion.div
            className="h-full bg-gradient-violet rounded-full"
            animate={{ width: `${totalSets ? (totalDone / totalSets) * 100 : 0}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      {/* Exercises */}
      <div className="px-4 space-y-3">
        {activeWorkout.exercises.map((ex, i) => (
          <ExerciseCard key={ex.id} exercise={ex} exIdx={i} />
        ))}
      </div>

      {/* Finish / Discard */}
      <div className="px-4 pt-4 space-y-2">
        <Button variant="primary" size="lg" fullWidth onClick={finishWorkout}
                icon={<Check size={18}/>}>
          Finish Workout
        </Button>
        <Button variant="danger" size="sm" fullWidth onClick={() => setShowDiscard(true)}>
          Discard
        </Button>
      </div>

      {/* Discard confirm */}
      <AnimatePresence>
        {showDiscard && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-black/70" onClick={() => setShowDiscard(false)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.div
              className="fixed bottom-24 left-4 right-4 z-50 max-w-[400px] mx-auto bg-bg-surface
                         rounded-3xl border border-bg-border p-5"
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
              transition={{ type: 'spring', damping: 28, stiffness: 380 }}
            >
              <p className="text-base font-bold text-txt-primary mb-1">Discard workout?</p>
              <p className="text-sm text-txt-muted mb-4">All your progress will be lost.</p>
              <div className="flex gap-3">
                <Button variant="secondary" size="sm" fullWidth onClick={() => setShowDiscard(false)}>Cancel</Button>
                <Button variant="danger"    size="sm" fullWidth onClick={() => { discardWorkout(); setShowDiscard(false) }}>Discard</Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

function WorkoutHistoryItem({ workout }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <Card className="overflow-hidden">
      <motion.button className="w-full p-4 flex items-center justify-between" onClick={() => setExpanded(!expanded)}
        whileTap={{ scale: 0.98 }}>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-2xl flex items-center justify-center
            ${workout.split === 'Push' ? 'bg-accent-violet/10' : workout.split === 'Pull' ? 'bg-accent-cyan/10' : 'bg-accent-emerald/10'}`}>
            <Dumbbell size={17} className={
              workout.split === 'Push' ? 'text-accent-violet' : workout.split === 'Pull' ? 'text-accent-cyan' : 'text-accent-emerald'
            }/>
          </div>
          <div className="text-left">
            <div className="text-sm font-bold text-txt-primary">{workout.split} Day</div>
            <div className="text-xs text-txt-muted">{workout.date} · {formatDuration(workout.duration)}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-semibold text-accent-violet">{formatVolume(workout.volume)}</div>
          </div>
          {expanded ? <ChevronUp size={15} className="text-txt-muted" /> : <ChevronDown size={15} className="text-txt-muted" />}
        </div>
      </motion.button>

      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
            className="overflow-hidden border-t border-bg-border">
            <div className="p-4 space-y-2">
              {workout.exercises.map((ex, i) => (
                <div key={i} className="flex items-start justify-between">
                  <span className="text-sm text-txt-secondary font-medium">{ex.name}</span>
                  <div className="text-right">
                    {ex.sets.map((s, j) => (
                      <div key={j} className="text-xs text-txt-muted num-display">
                        {s.weight > 0 ? `${s.weight}×${s.reps}` : `BW×${s.reps}`}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}

export default function WorkoutPage() {
  const { splits, workoutHistory, activeWorkout, startWorkout } = useAppStore()
  const [view, setView] = useState(activeWorkout ? 'active' : 'splits')

  useEffect(() => {
    if (activeWorkout) setView('active')
  }, [activeWorkout])

  if (view === 'active' && activeWorkout) {
    return <ActiveWorkoutView />
  }

  const completedWorkouts = workoutHistory.filter((w) => w.status === 'completed')

  return (
    <div className="page">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-black text-txt-primary">Workout</h1>
        <div className="flex bg-bg-card rounded-2xl p-1 border border-bg-border gap-1">
          {['splits', 'history'].map((v) => (
            <button
              key={v}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors capitalize ${
                view === v ? 'bg-accent-violet text-white' : 'text-txt-muted'
              }`}
              onClick={() => setView(v)}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {view === 'splits' && (
        <div className="space-y-3">
          <p className="text-xs text-txt-muted uppercase tracking-wider font-medium mb-4">Your Splits</p>
          {splits.map((split) => (
            <Card key={split.id} className="overflow-hidden">
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg"
                         style={{ background: `${split.color}15` }}>
                      {split.emoji}
                    </div>
                    <div>
                      <div className="text-base font-bold text-txt-primary">{split.name}</div>
                      <div className="text-xs text-txt-muted">{split.days.join(' · ')}</div>
                    </div>
                  </div>
                  <Button
                    variant="primary" size="sm"
                    onClick={() => { startWorkout(split.id); setView('active') }}
                    icon={<Play size={13} />}
                  >
                    Start
                  </Button>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {split.exercises.map((ex) => (
                    <span key={ex}
                      className="text-2xs px-2 py-0.5 rounded-lg font-medium"
                      style={{ background: `${split.color}12`, color: split.color }}>
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}

          {/* Quick stats */}
          {completedWorkouts.length > 0 && (
            <Card className="p-4 mt-4">
              <div className="grid grid-cols-3 gap-3 divide-x divide-bg-border">
                {[
                  { label: 'Workouts', value: completedWorkouts.length, icon: <Dumbbell size={14}/> },
                  { label: 'This Week', value: completedWorkouts.filter(w => new Date(w.date) > subDays(new Date(), 7)).length, icon: <Flame size={14}/> },
                  { label: 'Avg Volume', value: `${Math.round(completedWorkouts.reduce((a,w) => a+w.volume,0)/completedWorkouts.length/1000)}k`, icon: <BarChart2 size={14}/> },
                ].map(({ label, value, icon }) => (
                  <div key={label} className="flex flex-col items-center gap-1">
                    <div className="text-txt-muted">{icon}</div>
                    <div className="text-lg font-black num-display text-txt-primary">{value}</div>
                    <div className="text-2xs text-txt-muted">{label}</div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}

      {view === 'history' && (
        <div className="space-y-3">
          {completedWorkouts.length === 0 ? (
            <div className="text-center py-16">
              <Dumbbell size={40} className="text-txt-disabled mx-auto mb-3" />
              <p className="text-txt-muted">No workouts logged yet</p>
            </div>
          ) : (
            completedWorkouts.map((w) => <WorkoutHistoryItem key={w.id} workout={w} />)
          )}
        </div>
      )}
    </div>
  )
}
