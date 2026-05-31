// Muscle fatigue & recovery utilities

// Color for a given fatigue percentage
export function getFatigueColor(pct) {
  if (pct < 20) return '#10B981'  // emerald – fresh
  if (pct < 40) return '#22D3EE'  // cyan – ready
  if (pct < 60) return '#F59E0B'  // amber – moderate
  if (pct < 80) return '#F97316'  // orange – fatigued
  return '#EF4444'                // red – exhausted
}

export function getFatigueLabel(pct) {
  if (pct < 20) return 'Fresh'
  if (pct < 40) return 'Ready'
  if (pct < 60) return 'Moderate'
  if (pct < 80) return 'Fatigued'
  return 'Exhausted'
}

export function getFatigueBg(pct) {
  if (pct < 20) return 'rgba(16,185,129,0.15)'
  if (pct < 40) return 'rgba(34,211,238,0.12)'
  if (pct < 60) return 'rgba(245,158,11,0.15)'
  if (pct < 80) return 'rgba(249,115,22,0.15)'
  return 'rgba(239,68,68,0.15)'
}

// Estimated recovery hours remaining
export function hoursToRecovery(fatigue, recoveryHours) {
  return Math.round((fatigue / 100) * recoveryHours)
}

// Overall recovery score (0–100)
export function overallRecoveryScore(muscleRecovery) {
  const values = Object.values(muscleRecovery)
  if (!values.length) return 100
  const avg = values.reduce((acc, m) => acc + m.fatigue, 0) / values.length
  return Math.round(100 - avg)
}

// Simulate fatigue decay since last workout
export function decayFatigue(fatigue, lastWorked, recoveryHours) {
  const hoursElapsed = (Date.now() - new Date(lastWorked).getTime()) / 3_600_000
  const decayFactor = Math.min(1, hoursElapsed / recoveryHours)
  return Math.max(0, Math.round(fatigue * (1 - decayFactor)))
}

// Assign fatigue when a workout is logged
export const MUSCLE_FATIGUE_MAP = {
  Push: {
    chest:     70,
    shoulders: 60,
    triceps:   65,
    frontDelts: 55,
  },
  Pull: {
    back:      65,
    biceps:    60,
    lats:      70,
    traps:     50,
    rearDelts: 55,
    forearms:  50,
  },
  Legs: {
    quads:      80,
    hamstrings: 75,
    glutes:     70,
    calves:     60,
    lowerBack:  55,
  },
}
