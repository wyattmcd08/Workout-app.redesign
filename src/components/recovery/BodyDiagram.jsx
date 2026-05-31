import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getFatigueColor, getFatigueLabel } from '../../utils/fatigue'

// Map of muscle key → display label
const MUSCLE_LABELS = {
  chest: 'Chest',       shoulders: 'Shoulders',  triceps: 'Triceps',
  back: 'Back',         biceps: 'Biceps',         lats: 'Lats',
  traps: 'Traps',       forearms: 'Forearms',     abs: 'Abs',
  quads: 'Quads',       hamstrings: 'Hamstrings', glutes: 'Glutes',
  calves: 'Calves',     obliques: 'Obliques',     rearDelts: 'Rear Delts',
  lowerBack: 'Lower Back',
}

const BODY_OUTLINE = 'rgba(255,255,255,0.08)'
const BODY_FILL    = 'rgba(255,255,255,0.025)'

function MuscleShape({ muscleKey, fatigue, onClick, isSelected, ...props }) {
  const color = getFatigueColor(fatigue)
  return (
    <motion.g
      style={{ cursor: 'pointer' }}
      onClick={() => onClick(muscleKey)}
      whileTap={{ scale: 0.95 }}
    >
      {/* Glow */}
      {fatigue > 50 && (
        <motion.ellipse
          {...props}
          fill={color}
          opacity={0.12}
          rx={(props.rx || 8) + 4}
          ry={(props.ry || 8) + 4}
          animate={{ opacity: [0.08, 0.18, 0.08] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      <motion.ellipse
        {...props}
        fill={color}
        opacity={isSelected ? 1 : 0.75}
        stroke={isSelected ? '#FFFFFF' : color}
        strokeWidth={isSelected ? 1.5 : 0}
        animate={{ opacity: isSelected ? 1 : 0.75 }}
      />
    </motion.g>
  )
}

function RectMuscle({ muscleKey, fatigue, onClick, isSelected, x, y, w, h, rx = 3 }) {
  const color = getFatigueColor(fatigue)
  return (
    <motion.rect
      x={x} y={y} width={w} height={h} rx={rx}
      fill={color}
      opacity={isSelected ? 1 : 0.75}
      stroke={isSelected ? '#FFFFFF' : color}
      strokeWidth={isSelected ? 1.5 : 0}
      style={{ cursor: 'pointer' }}
      onClick={() => onClick(muscleKey)}
      whileTap={{ scale: 0.95 }}
    />
  )
}

function FrontView({ muscles, onSelect, selected }) {
  const m = muscles
  return (
    <svg viewBox="0 0 100 265" xmlns="http://www.w3.org/2000/svg" className="w-full">
      {/* ── Body outline shapes ── */}
      {/* Head */}
      <circle cx="50" cy="15" r="12" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      {/* Neck */}
      <rect x="44.5" y="27" width="11" height="9" rx="3" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      {/* Torso */}
      <rect x="23" y="36" width="54" height="75" rx="8" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      {/* Left upper arm */}
      <rect x="9"  y="39" width="14" height="32" rx="6" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      {/* Right upper arm */}
      <rect x="77" y="39" width="14" height="32" rx="6" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      {/* Left forearm */}
      <rect x="10" y="74" width="12" height="28" rx="5" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      {/* Right forearm */}
      <rect x="78" y="74" width="12" height="28" rx="5" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      {/* Pelvis */}
      <rect x="29" y="111" width="42" height="15" rx="5" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      {/* Left upper leg */}
      <rect x="29" y="126" width="18" height="54" rx="9" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      {/* Right upper leg */}
      <rect x="53" y="126" width="18" height="54" rx="9" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      {/* Left lower leg */}
      <rect x="30" y="182" width="16" height="50" rx="8" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      {/* Right lower leg */}
      <rect x="54" y="182" width="16" height="50" rx="8" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>

      {/* ── Muscle overlays ── */}
      {/* Shoulders (deltoids) */}
      <MuscleShape muscleKey="shoulders" fatigue={m.shoulders?.fatigue||0} onClick={onSelect} isSelected={selected==='shoulders'}
        cx="16" cy="46" rx="9" ry="8"/>
      <MuscleShape muscleKey="shoulders" fatigue={m.shoulders?.fatigue||0} onClick={onSelect} isSelected={selected==='shoulders'}
        cx="84" cy="46" rx="9" ry="8"/>

      {/* Chest */}
      <MuscleShape muscleKey="chest" fatigue={m.chest?.fatigue||0} onClick={onSelect} isSelected={selected==='chest'}
        cx="37" cy="61" rx="13" ry="11"/>
      <MuscleShape muscleKey="chest" fatigue={m.chest?.fatigue||0} onClick={onSelect} isSelected={selected==='chest'}
        cx="63" cy="61" rx="13" ry="11"/>

      {/* Biceps */}
      <MuscleShape muscleKey="biceps" fatigue={m.biceps?.fatigue||0} onClick={onSelect} isSelected={selected==='biceps'}
        cx="14" cy="52" rx="6" ry="10"/>
      <MuscleShape muscleKey="biceps" fatigue={m.biceps?.fatigue||0} onClick={onSelect} isSelected={selected==='biceps'}
        cx="86" cy="52" rx="6" ry="10"/>

      {/* Forearms */}
      <MuscleShape muscleKey="forearms" fatigue={m.forearms?.fatigue||0} onClick={onSelect} isSelected={selected==='forearms'}
        cx="15" cy="84" rx="5" ry="11"/>
      <MuscleShape muscleKey="forearms" fatigue={m.forearms?.fatigue||0} onClick={onSelect} isSelected={selected==='forearms'}
        cx="85" cy="84" rx="5" ry="11"/>

      {/* Abs (6-pack) */}
      {[0,1,2].map(row =>
        [0,1].map(col => (
          <RectMuscle key={`abs-${row}-${col}`}
            muscleKey="abs" fatigue={m.abs?.fatigue||0} onClick={onSelect} isSelected={selected==='abs'}
            x={42 + col*10} y={79 + row*11} w={8} h={8} rx={2.5}/>
        ))
      )}

      {/* Obliques */}
      <MuscleShape muscleKey="obliques" fatigue={m.obliques?.fatigue||0} onClick={onSelect} isSelected={selected==='obliques'}
        cx="30" cy="90" rx="6" ry="16"/>
      <MuscleShape muscleKey="obliques" fatigue={m.obliques?.fatigue||0} onClick={onSelect} isSelected={selected==='obliques'}
        cx="70" cy="90" rx="6" ry="16"/>

      {/* Quads */}
      <MuscleShape muscleKey="quads" fatigue={m.quads?.fatigue||0} onClick={onSelect} isSelected={selected==='quads'}
        cx="37" cy="155" rx="10" ry="24"/>
      <MuscleShape muscleKey="quads" fatigue={m.quads?.fatigue||0} onClick={onSelect} isSelected={selected==='quads'}
        cx="63" cy="155" rx="10" ry="24"/>

      {/* Calves */}
      <MuscleShape muscleKey="calves" fatigue={m.calves?.fatigue||0} onClick={onSelect} isSelected={selected==='calves'}
        cx="37" cy="212" rx="7" ry="18"/>
      <MuscleShape muscleKey="calves" fatigue={m.calves?.fatigue||0} onClick={onSelect} isSelected={selected==='calves'}
        cx="63" cy="212" rx="7" ry="18"/>

      {/* FRONT label */}
      <text x="50" y="258" textAnchor="middle" fontSize="7" fill="rgba(255,255,255,0.25)" fontWeight="600" letterSpacing="2">FRONT</text>
    </svg>
  )
}

function BackView({ muscles, onSelect, selected }) {
  const m = muscles
  return (
    <svg viewBox="0 0 100 265" xmlns="http://www.w3.org/2000/svg" className="w-full">
      {/* ── Body outline shapes ── */}
      <circle cx="50" cy="15" r="12" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      <rect x="44.5" y="27" width="11" height="9" rx="3" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      <rect x="23" y="36" width="54" height="75" rx="8" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      <rect x="9"  y="39" width="14" height="32" rx="6" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      <rect x="77" y="39" width="14" height="32" rx="6" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      <rect x="10" y="74" width="12" height="28" rx="5" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      <rect x="78" y="74" width="12" height="28" rx="5" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      <rect x="29" y="111" width="42" height="15" rx="5" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      <rect x="29" y="126" width="18" height="54" rx="9" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      <rect x="53" y="126" width="18" height="54" rx="9" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      <rect x="30" y="182" width="16" height="50" rx="8" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>
      <rect x="54" y="182" width="16" height="50" rx="8" fill={BODY_FILL} stroke={BODY_OUTLINE} strokeWidth="1"/>

      {/* ── Muscle overlays ── */}
      {/* Traps */}
      <MuscleShape muscleKey="traps" fatigue={m.traps?.fatigue||0} onClick={onSelect} isSelected={selected==='traps'}
        cx="50" cy="44" rx="22" ry="9"/>

      {/* Rear Delts */}
      <MuscleShape muscleKey="rearDelts" fatigue={m.rearDelts?.fatigue||0} onClick={onSelect} isSelected={selected==='rearDelts'}
        cx="16" cy="46" rx="9" ry="8"/>
      <MuscleShape muscleKey="rearDelts" fatigue={m.rearDelts?.fatigue||0} onClick={onSelect} isSelected={selected==='rearDelts'}
        cx="84" cy="46" rx="9" ry="8"/>

      {/* Lats */}
      <MuscleShape muscleKey="lats" fatigue={m.lats?.fatigue||0} onClick={onSelect} isSelected={selected==='lats'}
        cx="30" cy="76" rx="12" ry="22"/>
      <MuscleShape muscleKey="lats" fatigue={m.lats?.fatigue||0} onClick={onSelect} isSelected={selected==='lats'}
        cx="70" cy="76" rx="12" ry="22"/>

      {/* Triceps */}
      <MuscleShape muscleKey="triceps" fatigue={m.triceps?.fatigue||0} onClick={onSelect} isSelected={selected==='triceps'}
        cx="14" cy="52" rx="6" ry="10"/>
      <MuscleShape muscleKey="triceps" fatigue={m.triceps?.fatigue||0} onClick={onSelect} isSelected={selected==='triceps'}
        cx="86" cy="52" rx="6" ry="10"/>

      {/* Lower Back */}
      <RectMuscle muscleKey="lowerBack" fatigue={m.lowerBack?.fatigue||0} onClick={onSelect} isSelected={selected==='lowerBack'}
        x={37} y={96} w={26} h={18} rx={5}/>

      {/* Glutes */}
      <MuscleShape muscleKey="glutes" fatigue={m.glutes?.fatigue||0} onClick={onSelect} isSelected={selected==='glutes'}
        cx="37" cy="131" rx="11" ry="13"/>
      <MuscleShape muscleKey="glutes" fatigue={m.glutes?.fatigue||0} onClick={onSelect} isSelected={selected==='glutes'}
        cx="63" cy="131" rx="11" ry="13"/>

      {/* Hamstrings */}
      <MuscleShape muscleKey="hamstrings" fatigue={m.hamstrings?.fatigue||0} onClick={onSelect} isSelected={selected==='hamstrings'}
        cx="37" cy="155" rx="10" ry="22"/>
      <MuscleShape muscleKey="hamstrings" fatigue={m.hamstrings?.fatigue||0} onClick={onSelect} isSelected={selected==='hamstrings'}
        cx="63" cy="155" rx="10" ry="22"/>

      {/* Calves (back) */}
      <MuscleShape muscleKey="calves" fatigue={m.calves?.fatigue||0} onClick={onSelect} isSelected={selected==='calves'}
        cx="37" cy="212" rx="7" ry="18"/>
      <MuscleShape muscleKey="calves" fatigue={m.calves?.fatigue||0} onClick={onSelect} isSelected={selected==='calves'}
        cx="63" cy="212" rx="7" ry="18"/>

      {/* BACK label */}
      <text x="50" y="258" textAnchor="middle" fontSize="7" fill="rgba(255,255,255,0.25)" fontWeight="600" letterSpacing="2">BACK</text>
    </svg>
  )
}

export default function BodyDiagram({ muscles = {} }) {
  const [selected, setSelected] = useState(null)

  const handleSelect = (key) => setSelected((prev) => prev === key ? null : key)

  const sel = selected && muscles[selected]

  return (
    <div className="space-y-4">
      {/* Views */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-bg-card rounded-2xl p-3 border border-bg-border">
          <FrontView muscles={muscles} onSelect={handleSelect} selected={selected} />
        </div>
        <div className="bg-bg-card rounded-2xl p-3 border border-bg-border">
          <BackView muscles={muscles} onSelect={handleSelect} selected={selected} />
        </div>
      </div>

      {/* Selected muscle detail */}
      <AnimatePresence>
        {selected && sel && (
          <motion.div
            className="rounded-2xl p-4 border"
            style={{
              background: `${getFatigueColor(sel.fatigue)}15`,
              borderColor: `${getFatigueColor(sel.fatigue)}30`,
            }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-base font-bold text-txt-primary">
                  {MUSCLE_LABELS[selected] || selected}
                </div>
                <div className="text-xs text-txt-secondary mt-0.5">
                  Last worked: {sel.lastWorked || '—'}
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-black num-display"
                     style={{ color: getFatigueColor(sel.fatigue) }}>
                  {sel.fatigue}%
                </div>
                <div className="text-xs font-medium" style={{ color: getFatigueColor(sel.fatigue) }}>
                  {getFatigueLabel(sel.fatigue)}
                </div>
              </div>
            </div>
            <div className="mt-3 h-2 rounded-full bg-bg-elevated overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: getFatigueColor(sel.fatigue) }}
                initial={{ width: 0 }}
                animate={{ width: `${sel.fatigue}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <div className="text-2xs text-txt-muted mt-2">
              Est. recovery: ~{Math.round((sel.fatigue / 100) * (sel.recoveryHours || 48))}h remaining
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="flex items-center gap-3 flex-wrap">
        {[
          { label: 'Fresh',     color: '#10B981', range: '0–20%'  },
          { label: 'Ready',     color: '#22D3EE', range: '20–40%' },
          { label: 'Moderate',  color: '#F59E0B', range: '40–60%' },
          { label: 'Fatigued',  color: '#F97316', range: '60–80%' },
          { label: 'Exhausted', color: '#EF4444', range: '80–100%'},
        ].map(({ label, color, range }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
            <span className="text-2xs text-txt-muted">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
