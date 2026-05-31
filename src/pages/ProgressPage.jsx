import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, Camera, Plus, Scale, Ruler, ChevronDown, ChevronUp, Check } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, ReferenceLine
} from 'recharts'
import { format, subDays } from 'date-fns'
import useAppStore from '../store/useAppStore'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-bg-elevated border border-bg-border rounded-2xl px-3 py-2 shadow-card">
      <p className="text-xs text-txt-muted">{payload[0]?.payload?.date}</p>
      <p className="text-sm font-bold text-txt-primary">{payload[0]?.value} lbs</p>
    </div>
  )
}

function WeightChart({ data }) {
  const displayed = data.slice(-30)
  const avg = +(displayed.reduce((a, d) => a + d.weight, 0) / (displayed.length || 1)).toFixed(1)
  const min = Math.min(...displayed.map((d) => d.weight))
  const max = Math.max(...displayed.map((d) => d.weight))
  const range = max - min
  const domain = [Math.floor(min - range * 0.2), Math.ceil(max + range * 0.2)]

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-txt-muted uppercase tracking-wider font-medium">Weight Trend</p>
          <p className="text-2xl font-black text-txt-primary num-display mt-0.5">
            {displayed.at(-1)?.weight}
            <span className="text-sm font-medium text-txt-muted ml-1">lbs</span>
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs text-txt-muted">30-day avg</div>
          <div className="text-sm font-bold text-accent-violet num-display">{avg}</div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={displayed}>
          <defs>
            <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid />
          <XAxis dataKey="date"
            tick={{ fill: '#475569', fontSize: 9 }}
            axisLine={false} tickLine={false}
            tickFormatter={(d) => d.slice(5)}
            interval={Math.floor(displayed.length / 5)}
          />
          <YAxis domain={domain} tick={{ fill: '#475569', fontSize: 9 }} axisLine={false} tickLine={false}
                 tickFormatter={(v) => `${v}`} width={28}/>
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={avg} stroke="#8B5CF6" strokeDasharray="4 3" strokeWidth={1}
                         label={{ value: `avg ${avg}`, position: 'insideTopRight', fill: '#8B5CF6', fontSize: 9 }} />
          <Line type="monotone" dataKey="weight" stroke="#22D3EE" strokeWidth={2}
                dot={false} activeDot={{ r: 5, fill: '#22D3EE', strokeWidth: 0 }} />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}

function AddWeightModal({ open, onClose }) {
  const { addWeightEntry } = useAppStore()
  const [w, setW] = useState('')
  const handle = () => { if (!w) return; addWeightEntry(+w); setW(''); onClose() }

  return (
    <Modal open={open} onClose={onClose} title="Log Weight">
      <div className="space-y-4">
        <div>
          <label className="text-xs text-txt-muted mb-1.5 block">Today's Weight (lbs)</label>
          <input type="number" placeholder="185.0" value={w}
            onChange={(e) => setW(e.target.value)}
            className="w-full bg-bg-elevated border border-bg-border rounded-2xl px-4 py-3
                       text-lg font-bold text-center text-txt-primary
                       focus:border-accent-violet focus:outline-none placeholder-txt-disabled"/>
        </div>
        <Button variant="primary" size="md" fullWidth onClick={handle}>Log Weight</Button>
      </div>
    </Modal>
  )
}

function MeasurementsCard({ measurements }) {
  const [open, setOpen] = useState(false)
  const latest = measurements.at(-1)
  const prev   = measurements.at(-2)

  const fields = [
    { key: 'chest',  label: 'Chest',  unit: 'in' },
    { key: 'waist',  label: 'Waist',  unit: 'in' },
    { key: 'bicep',  label: 'Bicep',  unit: 'in' },
    { key: 'thigh',  label: 'Thigh',  unit: 'in' },
    { key: 'hips',   label: 'Hips',   unit: 'in' },
  ]

  return (
    <Card className="overflow-hidden">
      <motion.button className="w-full p-4 flex items-center justify-between"
        onClick={() => setOpen(!open)} whileTap={{ scale: 0.98 }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-accent-cyan/10 flex items-center justify-center">
            <Ruler size={17} className="text-accent-cyan" />
          </div>
          <div className="text-left">
            <div className="text-sm font-bold text-txt-primary">Measurements</div>
            <div className="text-xs text-txt-muted">{latest?.date || 'No data'}</div>
          </div>
        </div>
        {open ? <ChevronUp size={15} className="text-txt-muted" /> : <ChevronDown size={15} className="text-txt-muted" />}
      </motion.button>

      <AnimatePresence>
        {open && latest && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
            className="overflow-hidden border-t border-bg-border">
            <div className="p-4 space-y-2">
              {fields.map(({ key, label, unit }) => {
                const delta = prev ? +(latest[key] - prev[key]).toFixed(1) : 0
                return (
                  <div key={key} className="flex items-center justify-between">
                    <span className="text-sm text-txt-secondary">{label}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-txt-primary num-display">
                        {latest[key]}{unit}
                      </span>
                      {delta !== 0 && (
                        <span className={`text-xs font-semibold ${delta > 0 ? 'text-accent-emerald' : 'text-accent-rose'}`}>
                          {delta > 0 ? '+' : ''}{delta}
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}

function ConsistencyGrid({ data }) {
  const weeks = []
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7))
  }

  return (
    <Card className="p-4">
      <p className="text-xs text-txt-muted uppercase tracking-wider font-medium mb-3">Training Consistency</p>
      <div className="flex gap-1 overflow-x-auto pb-1">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day, di) => (
              <div
                key={di}
                className="w-4 h-4 rounded-[3px] flex-none transition-colors"
                style={{
                  background: day.worked
                    ? `rgba(139,92,246,${0.3 + (di / 7) * 0.7})`
                    : 'rgba(255,255,255,0.04)',
                }}
                title={day.date}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-[2px] bg-bg-elevated/30"/>
          <span className="text-2xs text-txt-muted">None</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-[2px] bg-accent-violet"/>
          <span className="text-2xs text-txt-muted">Trained</span>
        </div>
        <span className="text-2xs text-txt-muted">
          {data.filter(d => d.worked).length}/{data.length} days
        </span>
      </div>
    </Card>
  )
}

export default function ProgressPage() {
  const { weightLog, measurements, progressPhotos, consistency } = useAppStore()
  const [addWeightOpen, setAddWeightOpen] = useState(false)

  const recentWeight = weightLog.slice(-2)
  const weightChange = recentWeight.length === 2
    ? +(recentWeight[1].weight - recentWeight[0].weight).toFixed(1)
    : 0

  const trainedDays = consistency.filter(d => d.worked).length
  const totalDays   = consistency.length

  return (
    <div className="page">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-black text-txt-primary">Progress</h1>
        <Button variant="primary" size="sm"
          icon={<Plus size={14}/>}
          onClick={() => setAddWeightOpen(true)}>
          Log Weight
        </Button>
      </div>

      {/* Stats summary */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          {
            label: 'Current',
            value: `${weightLog.at(-1)?.weight || '—'}`,
            unit: 'lbs',
            color: '#22D3EE',
          },
          {
            label: '7-Day Δ',
            value: `${weightChange > 0 ? '+' : ''}${weightChange}`,
            unit: 'lbs',
            color: weightChange > 0 ? '#10B981' : weightChange < 0 ? '#F43F5E' : '#94A3B8',
          },
          {
            label: 'Consistency',
            value: `${Math.round((trainedDays / totalDays) * 100)}`,
            unit: '%',
            color: '#8B5CF6',
          },
        ].map(({ label, value, unit, color }) => (
          <Card key={label} className="p-3 text-center">
            <div className="text-xl font-black num-display" style={{ color }}>{value}</div>
            <div className="text-2xs text-txt-muted font-medium">{unit}</div>
            <div className="text-2xs text-txt-disabled mt-0.5">{label}</div>
          </Card>
        ))}
      </div>

      {/* Weight chart */}
      <div className="mb-4">
        <WeightChart data={weightLog} />
      </div>

      {/* Measurements */}
      <div className="mb-4">
        <MeasurementsCard measurements={measurements} />
      </div>

      {/* Consistency grid */}
      <div className="mb-4">
        <ConsistencyGrid data={consistency} />
      </div>

      {/* Progress photos */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs text-txt-muted uppercase tracking-wider font-medium">Progress Photos</p>
          <button className="text-xs text-accent-violet flex items-center gap-1">
            <Camera size={12}/> Add Photo
          </button>
        </div>

        {progressPhotos.length === 0 ? (
          <Card className="p-8 text-center">
            <Camera size={32} className="text-txt-disabled mx-auto mb-3" />
            <p className="text-sm text-txt-secondary font-medium">No photos yet</p>
            <p className="text-xs text-txt-muted mt-1">Track your physique over time</p>
            <Button variant="secondary" size="sm" className="mt-4 mx-auto"
                    icon={<Plus size={13}/>}>
              Add First Photo
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {progressPhotos.map((photo) => (
              <div key={photo.id} className="aspect-[3/4] rounded-2xl bg-bg-card border border-bg-border
                                             flex items-center justify-center overflow-hidden">
                <img src={photo.url} alt={photo.pose} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>

      <AddWeightModal open={addWeightOpen} onClose={() => setAddWeightOpen(false)} />
    </div>
  )
}
