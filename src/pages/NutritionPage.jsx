import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, Calculator, ChevronDown, ChevronUp, Apple,
         Coffee, Sun, Moon, Cookie, Info } from 'lucide-react'
import { ResponsiveContainer, RadialBarChart, RadialBar, PieChart, Pie, Cell,
         LineChart, Line, XAxis, Tooltip, BarChart, Bar } from 'recharts'
import useAppStore from '../store/useAppStore'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import { MacroBar } from '../components/ui/MacroBar'
import { pct, calculateTDEE, calculateTargets, calculateMacros } from '../utils/calculations'

const MEAL_CONFIG = [
  { key: 'breakfast', label: 'Breakfast', Icon: Coffee,  color: '#F59E0B' },
  { key: 'lunch',     label: 'Lunch',     Icon: Sun,     color: '#10B981' },
  { key: 'dinner',    label: 'Dinner',    Icon: Moon,    color: '#8B5CF6' },
  { key: 'snacks',    label: 'Snacks',    Icon: Cookie,  color: '#22D3EE' },
]

const QUICK_ADD = [
  { name: 'Protein Shake',        cal: 150, p: 25, c: 5,  f: 3  },
  { name: 'Chicken Breast 6oz',   cal: 280, p: 52, c: 0,  f: 6  },
  { name: 'Oatmeal 1 cup dry',    cal: 300, p: 10, c: 54, f: 6  },
  { name: 'Rice 1.5 cups cooked', cal: 307, p: 6,  c: 67, f: 1  },
  { name: 'Eggs x3',              cal: 210, p: 18, c: 1,  f: 15 },
  { name: 'Greek Yogurt 7oz',     cal: 130, p: 20, c: 8,  f: 0  },
  { name: 'Banana',               cal: 105, p: 1,  c: 27, f: 0  },
  { name: 'Ground Beef 8oz 90/10',cal: 380, p: 48, c: 0,  f: 20 },
  { name: 'White Potatoes 6oz',   cal: 130, p: 3,  c: 30, f: 0  },
  { name: 'Almonds 1oz',          cal: 165, p: 6,  c: 6,  f: 14 },
]

function MacroDonut({ protein, carbs, fat, targets }) {
  const total = protein * 4 + carbs * 4 + fat * 9
  const data = [
    { name: 'Protein', value: protein * 4, color: '#8B5CF6' },
    { name: 'Carbs',   value: carbs * 4,   color: '#22D3EE' },
    { name: 'Fat',     value: fat * 9,     color: '#F59E0B' },
  ]

  return (
    <div className="flex items-center gap-4">
      <div className="relative w-[100px] h-[100px] flex-none">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={32} outerRadius={46}
              dataKey="value" startAngle={90} endAngle={-270} strokeWidth={0}>
              {data.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xs font-black text-txt-primary num-display">{total}</span>
          <span className="text-2xs text-txt-muted">kcal</span>
        </div>
      </div>

      <div className="flex-1 space-y-2">
        {[
          { label: 'Protein', value: protein, max: targets.protein, color: '#8B5CF6' },
          { label: 'Carbs',   value: carbs,   max: targets.carbs,   color: '#22D3EE' },
          { label: 'Fat',     value: fat,      max: targets.fat,     color: '#F59E0B' },
        ].map(({ label, value, max, color }) => (
          <div key={label}>
            <div className="flex justify-between mb-0.5">
              <span className="text-xs text-txt-muted">{label}</span>
              <span className="text-xs font-semibold num-display" style={{ color }}>
                {value}g<span className="text-txt-disabled">/{max}g</span>
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-bg-elevated overflow-hidden">
              <motion.div className="h-full rounded-full" style={{ background: color }}
                initial={{ width: 0 }} animate={{ width: `${Math.min(100, (value/max)*100)}%` }}
                transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MealSection({ config, items, onAdd, onRemove }) {
  const [expanded, setExpanded] = useState(true)
  const [addOpen, setAddOpen] = useState(false)
  const [custom, setCustom] = useState({ name: '', cal: '', p: '', c: '', f: '' })
  const [tab, setTab] = useState('quick')

  const mealCals = items.reduce((a, f) => a + f.cal, 0)

  const handleQuickAdd = (food) => {
    onAdd({ ...food })
    setAddOpen(false)
  }

  const handleCustomAdd = () => {
    if (!custom.name || !custom.cal) return
    onAdd({
      name: custom.name,
      cal: +custom.cal,
      p:   +custom.p || 0,
      c:   +custom.c || 0,
      f:   +custom.f || 0,
    })
    setCustom({ name: '', cal: '', p: '', c: '', f: '' })
    setAddOpen(false)
  }

  return (
    <Card className="overflow-hidden">
      <motion.button className="w-full p-4 flex items-center justify-between"
        onClick={() => setExpanded(!expanded)} whileTap={{ scale: 0.98 }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
               style={{ background: `${config.color}15` }}>
            <config.Icon size={16} style={{ color: config.color }} />
          </div>
          <div className="text-left">
            <div className="text-sm font-bold text-txt-primary">{config.label}</div>
            <div className="text-xs text-txt-muted">
              {items.length} items · {mealCals} kcal
            </div>
          </div>
        </div>
        {expanded ? <ChevronUp size={15} className="text-txt-muted" /> : <ChevronDown size={15} className="text-txt-muted" />}
      </motion.button>

      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
            className="overflow-hidden border-t border-bg-border">
            <div className="p-3 space-y-1">
              {items.length === 0 && (
                <p className="text-xs text-txt-muted text-center py-3">No items yet</p>
              )}
              {items.map((food) => (
                <motion.div key={food.id}
                  className="flex items-center justify-between py-2 px-3 rounded-xl bg-bg-elevated"
                  initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}>
                  <div className="flex-1 min-w-0 pr-2">
                    <div className="text-xs font-semibold text-txt-primary truncate">{food.name}</div>
                    <div className="text-2xs text-txt-muted mt-0.5">
                      {food.cal} cal · P:{food.p}g · C:{food.c}g · F:{food.f}g
                    </div>
                  </div>
                  <button onClick={() => onRemove(food.id)} className="text-txt-disabled hover:text-accent-rose p-1">
                    <Trash2 size={13} />
                  </button>
                </motion.div>
              ))}

              <motion.button
                className="w-full mt-1 py-2.5 rounded-xl border border-dashed border-bg-border
                           text-xs text-txt-muted flex items-center justify-center gap-1.5
                           hover:border-accent-violet hover:text-accent-violet transition-colors"
                onClick={() => setAddOpen(true)} whileTap={{ scale: 0.97 }}>
                <Plus size={13} /> Add Food
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add food modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title={`Add to ${config.label}`}>
        <div className="flex bg-bg-elevated rounded-2xl p-1 mb-4">
          {['quick', 'custom'].map((t) => (
            <button key={t}
              className={`flex-1 py-1.5 rounded-xl text-xs font-semibold capitalize transition-colors
                ${tab === t ? 'bg-accent-violet text-white' : 'text-txt-muted'}`}
              onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>

        {tab === 'quick' && (
          <div className="space-y-1 max-h-72 overflow-y-auto">
            {QUICK_ADD.map((food) => (
              <motion.button key={food.name}
                className="w-full p-3 rounded-xl bg-bg-elevated text-left hover:bg-bg-card transition-colors"
                whileTap={{ scale: 0.97 }}
                onClick={() => handleQuickAdd(food)}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-txt-primary">{food.name}</span>
                  <span className="text-xs font-semibold text-accent-violet">{food.cal} cal</span>
                </div>
                <div className="text-2xs text-txt-muted mt-0.5">
                  P:{food.p}g · C:{food.c}g · F:{food.f}g
                </div>
              </motion.button>
            ))}
          </div>
        )}

        {tab === 'custom' && (
          <div className="space-y-3">
            {[
              { key: 'name', label: 'Food Name', type: 'text', placeholder: 'e.g. Chicken breast' },
              { key: 'cal',  label: 'Calories',  type: 'number', placeholder: '0' },
              { key: 'p',    label: 'Protein (g)', type: 'number', placeholder: '0' },
              { key: 'c',    label: 'Carbs (g)',   type: 'number', placeholder: '0' },
              { key: 'f',    label: 'Fat (g)',      type: 'number', placeholder: '0' },
            ].map(({ key, label, type, placeholder }) => (
              <div key={key}>
                <label className="text-xs text-txt-muted mb-1 block">{label}</label>
                <input
                  type={type} placeholder={placeholder} value={custom[key]}
                  onChange={(e) => setCustom((p) => ({ ...p, [key]: e.target.value }))}
                  className="w-full bg-bg-elevated border border-bg-border rounded-2xl px-4 py-3
                             text-sm text-txt-primary placeholder-txt-disabled
                             focus:border-accent-violet focus:outline-none"
                />
              </div>
            ))}
            <Button variant="primary" size="md" fullWidth onClick={handleCustomAdd}>Add Item</Button>
          </div>
        )}
      </Modal>
    </Card>
  )
}

function CalorieCalculatorModal({ open, onClose, onApply }) {
  const [form, setForm] = useState({
    weight: '', heightFt: '', heightIn: '', age: '25',
    sex: 'male', activity: 'moderate', goal: 'bulk'
  })
  const [result, setResult] = useState(null)

  const calculate = () => {
    const heightCm = (+form.heightFt * 12 + +form.heightIn) * 2.54
    const tdee = calculateTDEE({
      weight: +form.weight,
      heightCm,
      age: +form.age,
      sex: form.sex,
      activityLevel: form.activity,
    })
    const target = calculateTargets(tdee, form.goal)
    setResult({ tdee, target })
  }

  return (
    <Modal open={open} onClose={onClose} title="Calorie Calculator">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-txt-muted mb-1 block">Weight (lbs)</label>
            <input type="number" placeholder="185" value={form.weight}
              onChange={(e) => setForm(p => ({...p, weight: e.target.value}))}
              className="w-full bg-bg-elevated border border-bg-border rounded-2xl px-3 py-2.5
                         text-sm text-txt-primary focus:border-accent-violet focus:outline-none placeholder-txt-disabled"/>
          </div>
          <div>
            <label className="text-xs text-txt-muted mb-1 block">Age</label>
            <input type="number" placeholder="25" value={form.age}
              onChange={(e) => setForm(p => ({...p, age: e.target.value}))}
              className="w-full bg-bg-elevated border border-bg-border rounded-2xl px-3 py-2.5
                         text-sm text-txt-primary focus:border-accent-violet focus:outline-none placeholder-txt-disabled"/>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-txt-muted mb-1 block">Height (ft)</label>
            <input type="number" placeholder="6" value={form.heightFt}
              onChange={(e) => setForm(p => ({...p, heightFt: e.target.value}))}
              className="w-full bg-bg-elevated border border-bg-border rounded-2xl px-3 py-2.5
                         text-sm text-txt-primary focus:border-accent-violet focus:outline-none placeholder-txt-disabled"/>
          </div>
          <div>
            <label className="text-xs text-txt-muted mb-1 block">Height (in)</label>
            <input type="number" placeholder="1" value={form.heightIn}
              onChange={(e) => setForm(p => ({...p, heightIn: e.target.value}))}
              className="w-full bg-bg-elevated border border-bg-border rounded-2xl px-3 py-2.5
                         text-sm text-txt-primary focus:border-accent-violet focus:outline-none placeholder-txt-disabled"/>
          </div>
        </div>

        <div>
          <label className="text-xs text-txt-muted mb-1.5 block">Activity Level</label>
          <div className="grid grid-cols-2 gap-1.5">
            {[['sedentary','Sedentary'],['light','Light'],['moderate','Moderate'],['active','Active'],['veryActive','Very Active']].map(([v,l]) => (
              <button key={v}
                className={`py-2 rounded-xl text-xs font-medium transition-colors
                  ${form.activity === v ? 'bg-accent-violet text-white' : 'bg-bg-elevated text-txt-muted border border-bg-border'}`}
                onClick={() => setForm(p => ({...p, activity: v}))}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs text-txt-muted mb-1.5 block">Goal</label>
          <div className="grid grid-cols-3 gap-1.5">
            {[['cut','Cut'],['maintain','Maintain'],['bulk','Bulk']].map(([v,l]) => (
              <button key={v}
                className={`py-2 rounded-xl text-xs font-semibold transition-colors
                  ${form.goal === v ? 'bg-accent-violet text-white' : 'bg-bg-elevated text-txt-muted border border-bg-border'}`}
                onClick={() => setForm(p => ({...p, goal: v}))}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <Button variant="primary" size="md" fullWidth onClick={calculate}
                icon={<Calculator size={16}/>}>
          Calculate
        </Button>

        {result && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-bg-elevated border border-bg-border p-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Maintenance',    cal: result.tdee,              color: '#94A3B8' },
                { label: result.target.label, cal: result.target.calories, color: '#8B5CF6' },
                { label: 'Cut (-500)',     cal: result.tdee - 500,        color: '#22D3EE' },
                { label: 'Aggressive Cut', cal: result.tdee - 750,        color: '#F43F5E' },
              ].map(({ label, cal, color }) => (
                <div key={label} className="text-center p-2 rounded-xl bg-bg-card">
                  <div className="text-lg font-black num-display" style={{ color }}>{cal}</div>
                  <div className="text-2xs text-txt-muted">{label}</div>
                </div>
              ))}
            </div>
            <Button variant="secondary" size="sm" fullWidth
              onClick={() => { onApply(result.target.calories); onClose() }}>
              Apply {result.target.calories} cal target
            </Button>
          </motion.div>
        )}
      </div>
    </Modal>
  )
}

export default function NutritionPage() {
  const { nutritionProfile, todayNutrition, nutritionHistory,
          addFoodEntry, removeFoodEntry, updateNutritionProfile } = useAppStore()

  const [calcOpen, setCalcOpen]   = useState(false)
  const [weeklyOpen, setWeeklyOpen] = useState(false)

  const calRemaining = Math.max(0, nutritionProfile.calories - todayNutrition.calories)
  const calPct = Math.min(100, Math.round((todayNutrition.calories / nutritionProfile.calories) * 100))

  return (
    <div className="page">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-3xl font-black text-txt-primary">Nutrition</h1>
        <Button variant="secondary" size="sm"
          icon={<Calculator size={14}/>}
          onClick={() => setCalcOpen(true)}>
          Calculator
        </Button>
      </div>

      {/* Calorie summary card */}
      <Card className="p-5 mb-4" glow="violet">
        <div className="text-xs text-txt-muted uppercase tracking-wider font-medium mb-2">Daily Summary</div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-5xl font-black num-display grad-text-violet">{calRemaining}</div>
            <div className="text-sm text-txt-muted">remaining</div>
          </div>
          <div className="space-y-1 text-right">
            <div>
              <span className="text-sm font-semibold text-txt-primary num-display">{todayNutrition.calories}</span>
              <span className="text-xs text-txt-muted"> eaten</span>
            </div>
            <div>
              <span className="text-sm font-semibold text-txt-primary num-display">{nutritionProfile.calories}</span>
              <span className="text-xs text-txt-muted"> goal</span>
            </div>
          </div>
        </div>

        {/* Macro donut + bars */}
        <MacroDonut
          protein={todayNutrition.protein}
          carbs={todayNutrition.carbs}
          fat={todayNutrition.fat}
          targets={nutritionProfile}
        />
      </Card>

      {/* Weekly calorie chart */}
      <Card className="p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-txt-muted uppercase tracking-wider font-medium">7-Day Average</span>
          <span className="text-xs font-semibold text-accent-violet num-display">
            {Math.round(nutritionHistory.reduce((a,d) => a+d.calories, 0) / nutritionHistory.length)} avg
          </span>
        </div>
        <ResponsiveContainer width="100%" height={90}>
          <BarChart data={nutritionHistory} barSize={22}>
            <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false}/>
            <Tooltip formatter={(v) => [`${v} cal`, '']}
              contentStyle={{ background: '#1E1E2A', border: 'none', borderRadius: 12, color: '#F1F5F9', fontSize: 12 }}/>
            <Bar dataKey="calories" fill="#8B5CF6" radius={[4,4,0,0]}>
              {nutritionHistory.map((entry, i) => (
                <Cell key={i} fill={i === 6 ? '#8B5CF6' : '#8B5CF620'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Meal sections */}
      <div className="space-y-2">
        <p className="text-xs text-txt-muted uppercase tracking-wider font-medium mb-2">Meals</p>
        {MEAL_CONFIG.map((cfg) => (
          <MealSection
            key={cfg.key}
            config={cfg}
            items={todayNutrition.meals[cfg.key]}
            onAdd={(food) => addFoodEntry(cfg.key, food)}
            onRemove={(id) => removeFoodEntry(cfg.key, id)}
          />
        ))}
      </div>

      {/* Calorie calculator */}
      <CalorieCalculatorModal
        open={calcOpen}
        onClose={() => setCalcOpen(false)}
        onApply={(cal) => {
          const macros = calculateMacros(cal, nutritionProfile.goal)
          updateNutritionProfile({ calories: cal, ...macros })
        }}
      />
    </div>
  )
}
