// Calorie / macro calculations

export function calculateTDEE({ weight, heightCm, age = 25, sex = 'male', activityLevel }) {
  // Mifflin-St Jeor BMR
  const bmr = sex === 'male'
    ? 10 * weight * 0.453592 + 6.25 * heightCm - 5 * age + 5
    : 10 * weight * 0.453592 + 6.25 * heightCm - 5 * age - 161

  const multipliers = {
    sedentary:   1.2,
    light:       1.375,
    moderate:    1.55,
    active:      1.725,
    veryActive:  1.9,
  }
  return Math.round(bmr * (multipliers[activityLevel] || 1.55))
}

export function calculateTargets(tdee, goal) {
  switch (goal) {
    case 'cut':   return { calories: Math.round(tdee - 500), label: 'Cut',      weeklyChange: -1.0 }
    case 'bulk':  return { calories: Math.round(tdee + 300), label: 'Lean Bulk',weeklyChange: +0.5 }
    default:      return { calories: tdee,                   label: 'Maintain', weeklyChange: 0 }
  }
}

export function calculateMacros(calories, goal) {
  // Protein: 1g/lb bodyweight estimate, fat: 25% cal, carbs: rest
  const protein = Math.round(calories * 0.30 / 4)
  const fat     = Math.round(calories * 0.25 / 9)
  const carbs   = Math.round((calories - protein * 4 - fat * 9) / 4)
  return { protein, fat, carbs }
}

export function pct(value, max) {
  if (!max) return 0
  return Math.min(100, Math.round((value / max) * 100))
}

// Wilks score (powerlifting relative strength)
export function wilksScore(bw_kg, lifted_kg, sex = 'male') {
  const a = sex === 'male'
    ? [-216.0475144, 16.2606339, -0.002388645, -0.00113732, 7.01863e-6, -1.291e-8]
    : [594.31747775582, -27.23842536447, 0.82112226871, -0.00930733913, 4.731582e-5, -9.054e-8]
  const denom = a[0] + a[1]*bw_kg + a[2]*bw_kg**2 + a[3]*bw_kg**3 + a[4]*bw_kg**4 + a[5]*bw_kg**5
  return Math.round((500 / denom) * lifted_kg)
}

// Epley estimated 1RM from reps
export function estimated1RM(weight, reps) {
  if (reps === 1) return weight
  return Math.round(weight * (1 + reps / 30))
}

// Dose helpers for peptides
export function calcPeptideDose({ vialSize, reconstitutionWater, dose }) {
  if (!vialSize || !reconstitutionWater || !dose) return 0
  const concentration = vialSize / reconstitutionWater // mcg per mL
  return +((dose / concentration) * 1000).toFixed(2) // result in units (μL × 10 for insulin syringe markings)
}

export function calcPeptideIU({ vialSize, reconstitutionWater, dose }) {
  if (!vialSize || !reconstitutionWater || !dose) return 0
  const concentration = vialSize / reconstitutionWater // mcg per mL
  const ml = dose / concentration
  return +(ml * 100).toFixed(1) // convert mL to IU (insulin syringe where 100 IU = 1 mL)
}

export function formatDuration(minutes) {
  if (minutes < 60) return `${minutes}m`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m ? `${h}h ${m}m` : `${h}h`
}

export function formatVolume(lbs) {
  if (lbs >= 1000) return `${(lbs / 1000).toFixed(1)}k lbs`
  return `${lbs} lbs`
}

export function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}
