import { subDays, format } from 'date-fns'

const today = new Date()
const fmt = (d) => format(d, 'yyyy-MM-dd')

// ─── Weight history (30 days slow bulk) ───────────────────────────────────────
export const mockWeightLog = Array.from({ length: 30 }, (_, i) => ({
  id: `w${i}`,
  date: fmt(subDays(today, 29 - i)),
  weight: +(182.4 + i * 0.09 + (Math.random() - 0.5) * 0.6).toFixed(1),
  unit: 'lbs',
}))

// ─── Measurements ─────────────────────────────────────────────────────────────
export const mockMeasurements = [
  { id: 'm1', date: fmt(subDays(today, 30)), chest: 42.0, waist: 32.5, hips: 39.0, bicep: 16.0, thigh: 25.0 },
  { id: 'm2', date: fmt(subDays(today, 14)), chest: 42.5, waist: 32.2, hips: 39.2, bicep: 16.3, thigh: 25.5 },
  { id: 'm3', date: fmt(today),              chest: 43.0, waist: 32.0, hips: 39.5, bicep: 16.6, thigh: 26.0 },
]

// ─── Workout splits ────────────────────────────────────────────────────────────
export const mockSplits = [
  {
    id: 's1',
    name: 'Push',
    emoji: '💪',
    days: ['Monday', 'Thursday'],
    color: '#8B5CF6',
    exercises: ['Bench Press', 'Incline DB Press', 'Shoulder Press', 'Lateral Raises', 'Tricep Pushdown', 'Overhead Extension'],
  },
  {
    id: 's2',
    name: 'Pull',
    emoji: '🔄',
    days: ['Tuesday', 'Friday'],
    color: '#22D3EE',
    exercises: ['Deadlift', 'Pull-ups', 'Barbell Row', 'Cable Row', 'Face Pulls', 'Hammer Curls', 'EZ-Bar Curl'],
  },
  {
    id: 's3',
    name: 'Legs',
    emoji: '🦵',
    days: ['Wednesday', 'Saturday'],
    color: '#10B981',
    exercises: ['Back Squat', 'Romanian Deadlift', 'Leg Press', 'Hack Squat', 'Leg Curl', 'Leg Extension', 'Calf Raises'],
  },
]

// ─── Exercise library ──────────────────────────────────────────────────────────
export const mockExercises = [
  { id: 'e1',  name: 'Bench Press',          muscle: 'chest',      equipment: 'barbell', pr: 225 },
  { id: 'e2',  name: 'Incline DB Press',     muscle: 'chest',      equipment: 'dumbbell',pr: 90 },
  { id: 'e3',  name: 'Shoulder Press',       muscle: 'shoulders',  equipment: 'barbell', pr: 155 },
  { id: 'e4',  name: 'Lateral Raises',       muscle: 'shoulders',  equipment: 'dumbbell',pr: 40 },
  { id: 'e5',  name: 'Tricep Pushdown',      muscle: 'triceps',    equipment: 'cable',   pr: 70 },
  { id: 'e6',  name: 'Overhead Extension',   muscle: 'triceps',    equipment: 'cable',   pr: 80 },
  { id: 'e7',  name: 'Deadlift',             muscle: 'back',       equipment: 'barbell', pr: 405 },
  { id: 'e8',  name: 'Pull-ups',             muscle: 'back',       equipment: 'bodyweight', pr: 0 },
  { id: 'e9',  name: 'Barbell Row',          muscle: 'back',       equipment: 'barbell', pr: 225 },
  { id: 'e10', name: 'Cable Row',            muscle: 'back',       equipment: 'cable',   pr: 160 },
  { id: 'e11', name: 'Face Pulls',           muscle: 'shoulders',  equipment: 'cable',   pr: 50 },
  { id: 'e12', name: 'Hammer Curls',         muscle: 'biceps',     equipment: 'dumbbell',pr: 55 },
  { id: 'e13', name: 'EZ-Bar Curl',          muscle: 'biceps',     equipment: 'barbell', pr: 115 },
  { id: 'e14', name: 'Back Squat',           muscle: 'legs',       equipment: 'barbell', pr: 315 },
  { id: 'e15', name: 'Romanian Deadlift',    muscle: 'legs',       equipment: 'barbell', pr: 275 },
  { id: 'e16', name: 'Leg Press',            muscle: 'legs',       equipment: 'machine', pr: 540 },
  { id: 'e17', name: 'Hack Squat',           muscle: 'legs',       equipment: 'machine', pr: 360 },
  { id: 'e18', name: 'Leg Curl',             muscle: 'legs',       equipment: 'machine', pr: 150 },
  { id: 'e19', name: 'Calf Raises',          muscle: 'calves',     equipment: 'machine', pr: 220 },
]

// ─── PR history (Bench / Squat / Deadlift) ────────────────────────────────────
export const mockPRs = {
  bench: {
    name: 'Bench Press',
    unit: 'lbs',
    current: 225,
    date: fmt(subDays(today, 18)),
    history: Array.from({ length: 12 }, (_, i) => ({
      date: fmt(subDays(today, (11 - i) * 14)),
      weight: Math.round(185 + i * 3.8),
    })),
  },
  squat: {
    name: 'Back Squat',
    unit: 'lbs',
    current: 315,
    date: fmt(subDays(today, 7)),
    history: Array.from({ length: 12 }, (_, i) => ({
      date: fmt(subDays(today, (11 - i) * 14)),
      weight: Math.round(255 + i * 5.5),
    })),
  },
  deadlift: {
    name: 'Deadlift',
    unit: 'lbs',
    current: 405,
    date: fmt(subDays(today, 4)),
    history: Array.from({ length: 12 }, (_, i) => ({
      date: fmt(subDays(today, (11 - i) * 14)),
      weight: Math.round(335 + i * 6.5),
    })),
  },
}

// ─── Workout history ───────────────────────────────────────────────────────────
export const mockWorkoutHistory = [
  {
    id: 'wh1',
    date: fmt(today),
    split: 'Push',
    duration: 0,
    volume: 0,
    exercises: [],
    status: 'planned',
  },
  {
    id: 'wh2',
    date: fmt(subDays(today, 1)),
    split: 'Legs',
    duration: 62,
    volume: 28500,
    exercises: [
      { name: 'Back Squat',        sets: [{ reps: 5, weight: 295 }, { reps: 5, weight: 305 }, { reps: 3, weight: 315 }, { reps: 8, weight: 275 }] },
      { name: 'Romanian Deadlift', sets: [{ reps: 10, weight: 225 }, { reps: 10, weight: 235 }, { reps: 10, weight: 245 }] },
      { name: 'Leg Press',         sets: [{ reps: 12, weight: 450 }, { reps: 12, weight: 500 }, { reps: 10, weight: 540 }] },
      { name: 'Leg Curl',          sets: [{ reps: 12, weight: 130 }, { reps: 12, weight: 140 }, { reps: 10, weight: 150 }] },
      { name: 'Calf Raises',       sets: [{ reps: 15, weight: 200 }, { reps: 15, weight: 210 }, { reps: 15, weight: 220 }] },
    ],
  },
  {
    id: 'wh3',
    date: fmt(subDays(today, 2)),
    split: 'Pull',
    duration: 58,
    volume: 22800,
    exercises: [
      { name: 'Deadlift',     sets: [{ reps: 5, weight: 365 }, { reps: 3, weight: 385 }, { reps: 1, weight: 405 }] },
      { name: 'Pull-ups',     sets: [{ reps: 10, weight: 0 }, { reps: 9, weight: 0 }, { reps: 8, weight: 0 }] },
      { name: 'Barbell Row',  sets: [{ reps: 8, weight: 205 }, { reps: 8, weight: 215 }, { reps: 8, weight: 225 }] },
      { name: 'Cable Row',    sets: [{ reps: 12, weight: 150 }, { reps: 12, weight: 160 }, { reps: 10, weight: 160 }] },
      { name: 'EZ-Bar Curl',  sets: [{ reps: 10, weight: 95 }, { reps: 10, weight: 105 }, { reps: 8, weight: 115 }] },
    ],
  },
  {
    id: 'wh4',
    date: fmt(subDays(today, 3)),
    split: 'Push',
    duration: 55,
    volume: 20400,
    exercises: [
      { name: 'Bench Press',       sets: [{ reps: 5, weight: 205 }, { reps: 5, weight: 215 }, { reps: 3, weight: 225 }, { reps: 8, weight: 195 }] },
      { name: 'Incline DB Press',  sets: [{ reps: 10, weight: 80 }, { reps: 10, weight: 85 }, { reps: 8, weight: 90 }] },
      { name: 'Shoulder Press',    sets: [{ reps: 8, weight: 135 }, { reps: 8, weight: 145 }, { reps: 6, weight: 155 }] },
      { name: 'Tricep Pushdown',   sets: [{ reps: 12, weight: 60 }, { reps: 12, weight: 65 }, { reps: 12, weight: 70 }] },
    ],
  },
]

// ─── Muscle fatigue state ──────────────────────────────────────────────────────
export const mockMuscleRecovery = {
  chest:      { fatigue: 22, lastWorked: fmt(subDays(today, 3)), recoveryHours: 48 },
  shoulders:  { fatigue: 18, lastWorked: fmt(subDays(today, 3)), recoveryHours: 48 },
  triceps:    { fatigue: 20, lastWorked: fmt(subDays(today, 3)), recoveryHours: 48 },
  back:       { fatigue: 35, lastWorked: fmt(subDays(today, 2)), recoveryHours: 60 },
  biceps:     { fatigue: 30, lastWorked: fmt(subDays(today, 2)), recoveryHours: 48 },
  lats:       { fatigue: 38, lastWorked: fmt(subDays(today, 2)), recoveryHours: 60 },
  traps:      { fatigue: 25, lastWorked: fmt(subDays(today, 2)), recoveryHours: 48 },
  forearms:   { fatigue: 28, lastWorked: fmt(subDays(today, 2)), recoveryHours: 36 },
  abs:        { fatigue: 12, lastWorked: fmt(subDays(today, 5)), recoveryHours: 36 },
  quads:      { fatigue: 82, lastWorked: fmt(subDays(today, 1)), recoveryHours: 72 },
  hamstrings: { fatigue: 78, lastWorked: fmt(subDays(today, 1)), recoveryHours: 72 },
  glutes:     { fatigue: 74, lastWorked: fmt(subDays(today, 1)), recoveryHours: 72 },
  calves:     { fatigue: 65, lastWorked: fmt(subDays(today, 1)), recoveryHours: 48 },
  obliques:   { fatigue: 10, lastWorked: fmt(subDays(today, 6)), recoveryHours: 36 },
  rearDelts:  { fatigue: 32, lastWorked: fmt(subDays(today, 2)), recoveryHours: 48 },
  lowerBack:  { fatigue: 40, lastWorked: fmt(subDays(today, 1)), recoveryHours: 60 },
}

// ─── Nutrition profile & today's log ──────────────────────────────────────────
export const mockNutritionProfile = {
  calories: 2800,
  protein:  200,
  carbs:    310,
  fat:      93,
  goal:     'bulk',
}

export const mockTodayNutrition = {
  calories: 1842,
  protein:  138,
  carbs:    194,
  fat:      58,
  meals: {
    breakfast: [
      { id: 'f1', name: '5 Egg Whites + 2 Whole Eggs', cal: 220, p: 28, c: 1,  f: 10 },
      { id: 'f2', name: 'Oatmeal (1 cup dry)',           cal: 300, p: 10, c: 54, f: 6  },
      { id: 'f3', name: 'Blueberries (1 cup)',            cal: 84,  p: 1,  c: 21, f: 0  },
    ],
    lunch: [
      { id: 'f4', name: 'Ground Beef (8oz 90/10)',        cal: 380, p: 48, c: 0,  f: 20 },
      { id: 'f5', name: 'White Rice (1.5 cups cooked)',   cal: 307, p: 6,  c: 67, f: 1  },
      { id: 'f6', name: 'Mixed Greens Salad',             cal: 35,  p: 2,  c: 6,  f: 0  },
    ],
    dinner: [],
    snacks: [
      { id: 'f7', name: 'Greek Yogurt (7oz)',             cal: 130, p: 20, c: 8,  f: 0  },
      { id: 'f8', name: 'Protein Shake',                  cal: 150, p: 25, c: 5,  f: 3  },
      { id: 'f9', name: 'Banana',                         cal: 105, p: 1,  c: 27, f: 0  },
      { id: 'f10',name: 'Rice Cakes x3',                  cal: 105, p: 2,  c: 21, f: 0  },
    ],
  },
}

// Weekly nutrition history (last 7 days calories)
export const mockNutritionHistory = Array.from({ length: 7 }, (_, i) => ({
  date: fmt(subDays(today, 6 - i)),
  day: format(subDays(today, 6 - i), 'EEE'),
  calories: Math.round(2700 + (Math.random() - 0.5) * 400),
  protein:  Math.round(190 + (Math.random() - 0.5) * 30),
  carbs:    Math.round(300 + (Math.random() - 0.5) * 50),
  fat:      Math.round(88 + (Math.random() - 0.5) * 15),
}))

// ─── Peptide data ──────────────────────────────────────────────────────────────
export const mockPeptides = [
  {
    id: 'p1',
    name: 'BPC-157',
    dose: 250,
    unit: 'mcg',
    frequency: 'Daily',
    times: ['08:00'],
    vialSize: 5000,
    reconstitutionWater: 2.0,
    active: true,
    color: '#8B5CF6',
    purpose: 'Gut health & recovery',
    stock: 12,
  },
  {
    id: 'p2',
    name: 'TB-500',
    dose: 2500,
    unit: 'mcg',
    frequency: '2x/week',
    times: ['09:00'],
    vialSize: 5000,
    reconstitutionWater: 2.0,
    active: true,
    color: '#22D3EE',
    purpose: 'Tissue repair & flexibility',
    stock: 8,
  },
]

export const mockPeptideLog = [
  { id: 'pl1', peptideId: 'p1', date: fmt(today),                time: '08:12', dose: 250, site: 'Abdomen',    notes: '' },
  { id: 'pl2', peptideId: 'p2', date: fmt(today),                time: '09:05', dose: 2500, site: 'Thigh',     notes: '' },
  { id: 'pl3', peptideId: 'p1', date: fmt(subDays(today, 1)),    time: '08:08', dose: 250, site: 'Abdomen',    notes: '' },
  { id: 'pl4', peptideId: 'p2', date: fmt(subDays(today, 3)),    time: '08:55', dose: 2500, site: 'Abdomen',   notes: '' },
  { id: 'pl5', peptideId: 'p1', date: fmt(subDays(today, 2)),    time: '07:58', dose: 250, site: 'Abdomen',    notes: '' },
  { id: 'pl6', peptideId: 'p1', date: fmt(subDays(today, 3)),    time: '08:20', dose: 250, site: 'Thigh',      notes: '' },
]

// ─── Consistency data (last 84 days = 12 weeks) ───────────────────────────────
export const mockConsistency = Array.from({ length: 84 }, (_, i) => {
  const d = subDays(today, 83 - i)
  // Roughly 5 days on, 2 days off pattern with some misses
  const dayOfWeek = d.getDay()
  const base = dayOfWeek !== 0 && dayOfWeek !== 6
  const worked = base && Math.random() > 0.15
  return {
    date: fmt(d),
    worked,
    nutrition: base && Math.random() > 0.1,
  }
})

// ─── Strength volume by week ───────────────────────────────────────────────────
export const mockVolumeByWeek = Array.from({ length: 12 }, (_, i) => ({
  week: `W${i + 1}`,
  push:  Math.round(16000 + i * 350 + (Math.random() - 0.5) * 2000),
  pull:  Math.round(18000 + i * 420 + (Math.random() - 0.5) * 2000),
  legs:  Math.round(24000 + i * 600 + (Math.random() - 0.5) * 3000),
}))
