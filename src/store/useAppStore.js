import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import {
  mockWeightLog,
  mockMeasurements,
  mockSplits,
  mockExercises,
  mockWorkoutHistory,
  mockMuscleRecovery,
  mockNutritionProfile,
  mockTodayNutrition,
  mockNutritionHistory,
  mockPeptides,
  mockPeptideLog,
  mockConsistency,
  mockPRs,
  mockVolumeByWeek,
} from './mockData'

const useAppStore = create(
  persist(
    (set, get) => ({
      // ── User ────────────────────────────────────────────────
      user: { name: 'Wyatt', bodyWeight: 185, unit: 'lbs' },
      streak: { current: 14, longest: 21, lastWorkout: mockWorkoutHistory[1]?.date },

      // ── Workout ─────────────────────────────────────────────
      splits:          mockSplits,
      exercises:       mockExercises,
      workoutHistory:  mockWorkoutHistory,
      activeWorkout:   null,
      restTimer:       { active: false, seconds: 0, duration: 90 },

      // ── PRs ─────────────────────────────────────────────────
      personalRecords: mockPRs,
      volumeByWeek:    mockVolumeByWeek,

      // ── Recovery ────────────────────────────────────────────
      muscleRecovery: mockMuscleRecovery,

      // ── Nutrition ───────────────────────────────────────────
      nutritionProfile:  mockNutritionProfile,
      todayNutrition:    mockTodayNutrition,
      nutritionHistory:  mockNutritionHistory,

      // ── Progress ────────────────────────────────────────────
      weightLog:      mockWeightLog,
      measurements:   mockMeasurements,
      progressPhotos: [],
      consistency:    mockConsistency,

      // ── Peptides ────────────────────────────────────────────
      peptides:    mockPeptides,
      peptideLog:  mockPeptideLog,

      // ── UI state ────────────────────────────────────────────
      activeTab: 'home',

      // ── Actions ─────────────────────────────────────────────
      setActiveTab: (tab) => set({ activeTab: tab }),

      addFoodEntry: (meal, food) =>
        set((s) => ({
          todayNutrition: {
            ...s.todayNutrition,
            calories: s.todayNutrition.calories + food.cal,
            protein:  s.todayNutrition.protein  + food.p,
            carbs:    s.todayNutrition.carbs    + food.c,
            fat:      s.todayNutrition.fat      + food.f,
            meals: {
              ...s.todayNutrition.meals,
              [meal]: [...s.todayNutrition.meals[meal], { ...food, id: `f${Date.now()}` }],
            },
          },
        })),

      removeFoodEntry: (meal, foodId) =>
        set((s) => {
          const item = s.todayNutrition.meals[meal].find((f) => f.id === foodId)
          if (!item) return s
          return {
            todayNutrition: {
              ...s.todayNutrition,
              calories: s.todayNutrition.calories - item.cal,
              protein:  s.todayNutrition.protein  - item.p,
              carbs:    s.todayNutrition.carbs    - item.c,
              fat:      s.todayNutrition.fat      - item.f,
              meals: {
                ...s.todayNutrition.meals,
                [meal]: s.todayNutrition.meals[meal].filter((f) => f.id !== foodId),
              },
            },
          }
        }),

      updateNutritionProfile: (profile) =>
        set((s) => ({ nutritionProfile: { ...s.nutritionProfile, ...profile } })),

      addWeightEntry: (weight) =>
        set((s) => ({
          weightLog: [
            ...s.weightLog,
            { id: `w${Date.now()}`, date: new Date().toISOString().split('T')[0], weight, unit: s.user.unit },
          ],
          user: { ...s.user, bodyWeight: weight },
        })),

      startWorkout: (splitId) => {
        const split = get().splits.find((s) => s.id === splitId)
        if (!split) return
        set({
          activeWorkout: {
            id: `wh${Date.now()}`,
            splitId,
            splitName: split.name,
            startTime: Date.now(),
            exercises: split.exercises.map((name, i) => ({
              id: `we${i}`,
              name,
              sets: [{ id: `s0`, reps: '', weight: '', done: false }],
              note: '',
              expanded: i === 0,
            })),
          },
        })
      },

      finishWorkout: () => {
        const aw = get().activeWorkout
        if (!aw) return
        const duration = Math.round((Date.now() - aw.startTime) / 60000)
        const volume = aw.exercises.reduce((acc, ex) =>
          acc + ex.sets.reduce((a, s) => a + (s.done ? (parseFloat(s.weight) || 0) * (parseInt(s.reps) || 0) : 0), 0), 0)
        set((s) => ({
          activeWorkout: null,
          workoutHistory: [
            { id: aw.id, date: new Date().toISOString().split('T')[0], split: aw.splitName, duration, volume, exercises: aw.exercises, status: 'completed' },
            ...s.workoutHistory,
          ],
          streak: { ...s.streak, current: s.streak.current + 1, lastWorkout: new Date().toISOString().split('T')[0] },
        }))
      },

      discardWorkout: () => set({ activeWorkout: null }),

      updateExerciseSet: (exIdx, setIdx, field, value) =>
        set((s) => {
          if (!s.activeWorkout) return s
          const exercises = s.activeWorkout.exercises.map((ex, i) => {
            if (i !== exIdx) return ex
            const sets = ex.sets.map((st, j) => j === setIdx ? { ...st, [field]: value } : st)
            return { ...ex, sets }
          })
          return { activeWorkout: { ...s.activeWorkout, exercises } }
        }),

      addSet: (exIdx) =>
        set((s) => {
          if (!s.activeWorkout) return s
          const exercises = s.activeWorkout.exercises.map((ex, i) => {
            if (i !== exIdx) return ex
            const last = ex.sets[ex.sets.length - 1]
            return {
              ...ex,
              sets: [...ex.sets, { id: `s${Date.now()}`, reps: last?.reps || '', weight: last?.weight || '', done: false }],
            }
          })
          return { activeWorkout: { ...s.activeWorkout, exercises } }
        }),

      toggleSetDone: (exIdx, setIdx) =>
        set((s) => {
          if (!s.activeWorkout) return s
          const exercises = s.activeWorkout.exercises.map((ex, i) => {
            if (i !== exIdx) return ex
            const sets = ex.sets.map((st, j) => j === setIdx ? { ...st, done: !st.done } : st)
            return { ...ex, sets }
          })
          return { activeWorkout: { ...s.activeWorkout, exercises } }
        }),

      toggleExerciseExpanded: (exIdx) =>
        set((s) => {
          if (!s.activeWorkout) return s
          const exercises = s.activeWorkout.exercises.map((ex, i) =>
            i === exIdx ? { ...ex, expanded: !ex.expanded } : ex)
          return { activeWorkout: { ...s.activeWorkout, exercises } }
        }),

      startRestTimer: (duration = 90) =>
        set({ restTimer: { active: true, seconds: duration, duration } }),

      tickRestTimer: () =>
        set((s) => {
          if (!s.restTimer.active) return s
          if (s.restTimer.seconds <= 1) return { restTimer: { ...s.restTimer, active: false, seconds: 0 } }
          return { restTimer: { ...s.restTimer, seconds: s.restTimer.seconds - 1 } }
        }),

      stopRestTimer: () =>
        set((s) => ({ restTimer: { ...s.restTimer, active: false, seconds: 0 } })),

      addPeptideLog: (entry) =>
        set((s) => ({
          peptideLog: [{ ...entry, id: `pl${Date.now()}` }, ...s.peptideLog],
        })),

      updateMuscleRecovery: (muscles) =>
        set((s) => ({ muscleRecovery: { ...s.muscleRecovery, ...muscles } })),

      addSplit: (split) =>
        set((s) => ({ splits: [...s.splits, { ...split, id: `s${Date.now()}` }] })),

      updatePR: (key, pr) =>
        set((s) => ({
          personalRecords: {
            ...s.personalRecords,
            [key]: { ...s.personalRecords[key], ...pr },
          },
        })),
    }),
    {
      name: 'dialed-dawg-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        user:              s.user,
        streak:            s.streak,
        weightLog:         s.weightLog,
        measurements:      s.measurements,
        nutritionProfile:  s.nutritionProfile,
        todayNutrition:    s.todayNutrition,
        workoutHistory:    s.workoutHistory,
        muscleRecovery:    s.muscleRecovery,
        personalRecords:   s.personalRecords,
        peptides:          s.peptides,
        peptideLog:        s.peptideLog,
        splits:            s.splits,
      }),
    }
  )
)

export default useAppStore
