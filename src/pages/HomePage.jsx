import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import { Flame, Zap, Activity, TrendingUp, ChevronRight, Play, Target } from 'lucide-react'
import useAppStore from '../store/useAppStore'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import ProgressRing from '../components/ui/ProgressRing'
import { MacroTriple } from '../components/ui/MacroBar'
import { pct, getGreeting, formatDuration } from '../utils/calculations'
import { getFatigueColor, getFatigueLabel, overallRecoveryScore } from '../utils/fatigue'

const stagger = {
  animate: { transition: { staggerChildren: 0.07 } }
}
const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
}

export default function HomePage() {
  const navigate   = useNavigate()
  const { user, streak, nutritionProfile, todayNutrition, muscleRecovery,
          weightLog, workoutHistory, splits, activeWorkout } = useAppStore()

  const today        = new Date()
  const dayName      = format(today, 'EEEE')
  const calRemaining = Math.max(0, nutritionProfile.calories - todayNutrition.calories)
  const calPct       = pct(todayNutrition.calories, nutritionProfile.calories)
  const recovScore   = overallRecoveryScore(muscleRecovery)

  // Today's planned split
  const todaySplit = splits.find((s) => s.days.includes(dayName))
  const lastWorkout = workoutHistory.find((w) => w.status === 'completed')

  // Weight trend
  const last2 = weightLog.slice(-2)
  const weightDelta = last2.length === 2 ? +(last2[1].weight - last2[0].weight).toFixed(1) : 0

  const recoveryColor = getFatigueColor(100 - recovScore)

  return (
    <div className="page space-y-4">
      {/* Header */}
      <motion.div variants={fadeUp} initial="initial" animate="animate" className="flex items-start justify-between">
        <div>
          <p className="text-sm text-txt-muted font-medium">
            {getGreeting()},
          </p>
          <h1 className="text-3xl font-black text-txt-primary tracking-tight">
            {user.name} <span className="grad-text-violet">💪</span>
          </h1>
          <p className="text-xs text-txt-muted mt-0.5">{format(today, 'EEEE, MMMM d')}</p>
        </div>

        {/* Streak */}
        <motion.div
          className="flex flex-col items-center px-3 py-2 rounded-2xl bg-bg-card border border-bg-border"
          whileTap={{ scale: 0.94 }}
        >
          <div className="flex items-center gap-1">
            <Flame size={16} className="text-accent-amber" />
            <span className="text-lg font-black grad-text-gold num-display">{streak.current}</span>
          </div>
          <span className="text-2xs text-txt-muted">Streak</span>
        </motion.div>
      </motion.div>

      {/* Calories card */}
      <motion.div variants={fadeUp} initial="initial" animate="animate">
        <Card className="p-5" glow="violet">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-txt-muted font-medium uppercase tracking-wider">Calories Today</p>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-5xl font-black num-display grad-text-violet">{calRemaining}</span>
                <span className="text-base text-txt-muted">remaining</span>
              </div>
              <p className="text-xs text-txt-muted mt-1">
                {todayNutrition.calories} eaten · {nutritionProfile.calories} goal
              </p>
            </div>
            <ProgressRing
              value={calPct} max={100} size={80} strokeWidth={7}
              color="#8B5CF6"
            >
              <span className="text-base font-black num-display text-txt-primary">{calPct}%</span>
            </ProgressRing>
          </div>

          <MacroTriple
            protein={todayNutrition.protein}
            carbs={todayNutrition.carbs}
            fat={todayNutrition.fat}
            targets={nutritionProfile}
          />

          <Button
            variant="ghost" size="sm"
            className="mt-3 text-accent-violet"
            onClick={() => navigate('/nutrition')}
            icon={<ChevronRight size={14}/>}
          >
            Log food
          </Button>
        </Card>
      </motion.div>

      {/* Today's workout */}
      <motion.div variants={fadeUp} initial="initial" animate="animate">
        <Card className="p-5 overflow-hidden relative" glow={activeWorkout ? 'violet' : undefined}>
          {/* Background accent */}
          {todaySplit && (
            <div
              className="absolute inset-0 opacity-5 pointer-events-none"
              style={{ background: `linear-gradient(135deg, ${todaySplit.color}, transparent)` }}
            />
          )}

          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-xs text-txt-muted uppercase tracking-wider font-medium">Today's Workout</p>
              {todaySplit ? (
                <>
                  <h2 className="text-xl font-black text-txt-primary mt-0.5" style={{ color: todaySplit.color }}>
                    {todaySplit.emoji} {todaySplit.name} Day
                  </h2>
                  <p className="text-xs text-txt-muted mt-0.5">
                    {todaySplit.exercises.slice(0, 3).join(' · ')}{todaySplit.exercises.length > 3 ? ` +${todaySplit.exercises.length - 3}` : ''}
                  </p>
                </>
              ) : (
                <h2 className="text-xl font-black text-txt-muted mt-0.5">Rest Day</h2>
              )}
            </div>
            {lastWorkout && !activeWorkout && (
              <div className="text-right">
                <p className="text-2xs text-txt-muted">Last workout</p>
                <p className="text-xs font-semibold text-txt-secondary">{lastWorkout.split}</p>
                <p className="text-2xs text-txt-muted">{formatDuration(lastWorkout.duration)}</p>
              </div>
            )}
          </div>

          {activeWorkout ? (
            <Button
              variant="primary" size="lg" fullWidth
              onClick={() => navigate('/workout')}
              icon={<Zap size={18} />}
            >
              Continue Workout
            </Button>
          ) : todaySplit ? (
            <Button
              variant="primary" size="lg" fullWidth
              onClick={() => navigate('/workout')}
              icon={<Play size={18} />}
            >
              Start {todaySplit.name} Day
            </Button>
          ) : (
            <Button variant="secondary" size="md" fullWidth onClick={() => navigate('/workout')}>
              View All Workouts
            </Button>
          )}
        </Card>
      </motion.div>

      {/* Stats row: recovery + weight */}
      <motion.div variants={fadeUp} initial="initial" animate="animate" className="grid grid-cols-2 gap-3">
        {/* Recovery */}
        <Card className="p-4" onClick={() => navigate('/recovery')}>
          <div className="flex items-center gap-2 mb-2">
            <Activity size={15} style={{ color: recoveryColor }} />
            <span className="text-xs text-txt-muted font-medium">Recovery</span>
          </div>
          <div className="text-2xl font-black num-display" style={{ color: recoveryColor }}>
            {recovScore}%
          </div>
          <div className="text-xs font-medium mt-0.5" style={{ color: recoveryColor }}>
            {getFatigueLabel(100 - recovScore)}
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-bg-elevated overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${recovScore}%`, background: recoveryColor }} />
          </div>
        </Card>

        {/* Weight */}
        <Card className="p-4" onClick={() => navigate('/progress')}>
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={15} className="text-accent-cyan" />
            <span className="text-xs text-txt-muted font-medium">Weight</span>
          </div>
          <div className="text-2xl font-black num-display text-txt-primary">
            {user.bodyWeight}
            <span className="text-sm font-medium text-txt-muted ml-1">{user.unit}</span>
          </div>
          <div className={`text-xs font-medium mt-0.5 ${weightDelta > 0 ? 'text-accent-emerald' : weightDelta < 0 ? 'text-accent-rose' : 'text-txt-muted'}`}>
            {weightDelta > 0 ? `+${weightDelta}` : weightDelta} lbs this week
          </div>
        </Card>
      </motion.div>

      {/* Quick shortcuts */}
      <motion.div variants={fadeUp} initial="initial" animate="animate">
        <p className="text-xs text-txt-muted font-medium uppercase tracking-wider mb-3">Quick Access</p>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'PR Tracker',   sub: 'See your records',      icon: '🏆', path: '/overload', color: '#F59E0B' },
            { label: 'Peptides',     sub: 'Log injection',         icon: '💉', path: '/peptide',  color: '#22D3EE' },
          ].map(({ label, sub, icon, path, color }) => (
            <Card key={path} className="p-4" onClick={() => navigate(path)}>
              <div className="text-2xl mb-2">{icon}</div>
              <div className="text-sm font-bold text-txt-primary">{label}</div>
              <div className="text-xs text-txt-muted">{sub}</div>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Recent activity */}
      {lastWorkout && (
        <motion.div variants={fadeUp} initial="initial" animate="animate">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs text-txt-muted font-medium uppercase tracking-wider">Recent Activity</p>
            <button className="text-xs text-accent-violet" onClick={() => navigate('/workout')}>See all</button>
          </div>
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-txt-primary">{lastWorkout.split} Day</div>
                <div className="text-xs text-txt-muted mt-0.5">{lastWorkout.date} · {formatDuration(lastWorkout.duration)}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-accent-violet">
                  {Math.round(lastWorkout.volume / 1000)}k lbs
                </div>
                <div className="text-xs text-txt-muted">volume</div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
