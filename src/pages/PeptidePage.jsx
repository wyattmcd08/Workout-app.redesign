import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FlaskConical, Calculator, Clock, Plus, Check, Syringe, Info } from 'lucide-react'
import useAppStore from '../store/useAppStore'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import { calcPeptideIU } from '../utils/calculations'

const INJECTION_SITES = ['Abdomen', 'Thigh', 'Deltoid', 'Glute']

function PeptideCard({ peptide, onLog }) {
  const [calcOpen, setCalcOpen] = useState(false)
  const iu = calcPeptideIU({
    vialSize: peptide.vialSize,
    reconstitutionWater: peptide.reconstitutionWater,
    dose: peptide.dose,
  })

  return (
    <>
      <Card className="p-4 overflow-hidden relative" style={{ borderColor: `${peptide.color}20` }}>
        {/* Color bar */}
        <div className="absolute top-0 left-0 w-1 h-full rounded-l-3xl" style={{ background: peptide.color }} />
        <div className="pl-2">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl flex items-center justify-center"
                   style={{ background: `${peptide.color}15` }}>
                <FlaskConical size={17} style={{ color: peptide.color }} />
              </div>
              <div>
                <div className="text-base font-bold text-txt-primary">{peptide.name}</div>
                <div className="text-xs text-txt-muted">{peptide.purpose}</div>
              </div>
            </div>
            <div className={`text-2xs px-2 py-0.5 rounded-lg font-semibold
              ${peptide.active ? 'bg-accent-emerald/10 text-accent-emerald' : 'bg-bg-elevated text-txt-muted'}`}>
              {peptide.active ? 'Active' : 'Inactive'}
            </div>
          </div>

          {/* Dose details */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[
              { label: 'Dose',      value: `${peptide.dose >= 1000 ? `${peptide.dose/1000}mg` : `${peptide.dose}mcg`}` },
              { label: 'Frequency', value: peptide.frequency },
              { label: 'Draw',      value: `${iu} IU` },
            ].map(({ label, value }) => (
              <div key={label} className="text-center bg-bg-elevated rounded-xl py-2 px-1">
                <div className="text-xs font-bold text-txt-primary">{value}</div>
                <div className="text-2xs text-txt-muted">{label}</div>
              </div>
            ))}
          </div>

          {/* Vial info */}
          <div className="flex items-center justify-between text-xs text-txt-muted mb-3">
            <span>
              Vial: {peptide.vialSize >= 1000 ? `${peptide.vialSize/1000}mg` : `${peptide.vialSize}mcg`} + {peptide.reconstitutionWater}mL BAC water
            </span>
            <span className="text-accent-amber font-medium">{peptide.stock} vials left</span>
          </div>

          <div className="flex gap-2">
            <Button variant="primary" size="sm" fullWidth
              onClick={onLog} icon={<Syringe size={13}/>}>
              Log Injection
            </Button>
            <Button variant="secondary" size="sm"
              onClick={() => setCalcOpen(true)} icon={<Calculator size={13}/>}>
              Calc
            </Button>
          </div>
        </div>
      </Card>

      {/* Dose calculator modal */}
      <Modal open={calcOpen} onClose={() => setCalcOpen(false)} title={`${peptide.name} Calculator`}>
        <div className="space-y-4">
          <div className="rounded-2xl bg-bg-elevated border border-bg-border p-4">
            <p className="text-xs text-txt-muted mb-3">Reconstitution Details</p>
            <div className="space-y-2">
              {[
                { label: 'Vial Size',       value: `${peptide.vialSize >= 1000 ? `${peptide.vialSize/1000}mg` : `${peptide.vialSize}mcg`}` },
                { label: 'BAC Water Added', value: `${peptide.reconstitutionWater} mL` },
                { label: 'Concentration',   value: `${Math.round(peptide.vialSize / peptide.reconstitutionWater)} mcg/mL` },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-sm text-txt-muted">{label}</span>
                  <span className="text-sm font-semibold text-txt-primary">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-accent-violet/10 border border-accent-violet/20 p-4">
            <p className="text-xs text-txt-muted mb-3">For {peptide.dose >= 1000 ? `${peptide.dose/1000}mg` : `${peptide.dose}mcg`} dose</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-txt-secondary">Draw to</span>
              <span className="text-2xl font-black grad-text-violet num-display">{iu} IU</span>
            </div>
            <p className="text-xs text-txt-muted mt-2">
              On a 100-IU insulin syringe (1 mL = 100 IU)
            </p>
          </div>

          <div className="flex items-start gap-2 rounded-2xl bg-bg-elevated p-3">
            <Info size={14} className="text-accent-amber flex-none mt-0.5" />
            <p className="text-xs text-txt-muted">
              Always use bacteriostatic water for reconstitution. Refrigerate after mixing. Discard if cloudy or particulate.
            </p>
          </div>
        </div>
      </Modal>
    </>
  )
}

function LogInjectionModal({ open, onClose, peptide }) {
  const { addPeptideLog } = useAppStore()
  const [site, setSite] = useState('Abdomen')
  const [time, setTime] = useState(new Date().toTimeString().slice(0,5))
  const [notes, setNotes] = useState('')

  const handleSubmit = () => {
    if (!peptide) return
    addPeptideLog({
      peptideId: peptide.id,
      date: new Date().toISOString().split('T')[0],
      time,
      dose: peptide.dose,
      site,
      notes,
    })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title={`Log ${peptide?.name || 'Injection'}`}>
      <div className="space-y-4">
        <div>
          <label className="text-xs text-txt-muted mb-1.5 block">Injection Site</label>
          <div className="grid grid-cols-2 gap-2">
            {INJECTION_SITES.map((s) => (
              <button key={s}
                className={`py-2.5 rounded-2xl text-sm font-semibold transition-colors
                  ${site === s ? 'bg-accent-violet text-white' : 'bg-bg-elevated text-txt-muted border border-bg-border'}`}
                onClick={() => setSite(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-xs text-txt-muted mb-1.5 block">Time</label>
          <input type="time" value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full bg-bg-elevated border border-bg-border rounded-2xl px-4 py-3
                       text-sm text-txt-primary focus:border-accent-violet focus:outline-none"/>
        </div>

        {peptide && (
          <div className="rounded-2xl bg-bg-elevated p-3 border border-bg-border">
            <div className="flex items-center justify-between">
              <span className="text-xs text-txt-muted">Dose</span>
              <span className="text-sm font-bold text-txt-primary">
                {peptide.dose >= 1000 ? `${peptide.dose/1000}mg` : `${peptide.dose}mcg`} ({calcPeptideIU({
                  vialSize: peptide.vialSize,
                  reconstitutionWater: peptide.reconstitutionWater,
                  dose: peptide.dose,
                })} IU)
              </span>
            </div>
          </div>
        )}

        <div>
          <label className="text-xs text-txt-muted mb-1.5 block">Notes (optional)</label>
          <input type="text" placeholder="e.g. felt fine" value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-bg-elevated border border-bg-border rounded-2xl px-4 py-3
                       text-sm text-txt-primary focus:border-accent-violet focus:outline-none placeholder-txt-disabled"/>
        </div>

        <Button variant="primary" size="md" fullWidth onClick={handleSubmit}
                icon={<Check size={16}/>}>
          Log Injection
        </Button>
      </div>
    </Modal>
  )
}

export default function PeptidePage() {
  const { peptides, peptideLog } = useAppStore()
  const [logModal, setLogModal] = useState({ open: false, peptide: null })

  const recentLogs = peptideLog.slice(0, 10)

  return (
    <div className="page">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-black text-txt-primary">Peptides</h1>
        <Button variant="secondary" size="sm" icon={<Plus size={14}/>}>
          Add Compound
        </Button>
      </div>

      {/* Active compounds */}
      <div className="space-y-3 mb-6">
        <p className="text-xs text-txt-muted uppercase tracking-wider font-medium">Active Compounds</p>
        {peptides.filter((p) => p.active).map((p) => (
          <PeptideCard
            key={p.id}
            peptide={p}
            onLog={() => setLogModal({ open: true, peptide: p })}
          />
        ))}
      </div>

      {/* Injection log */}
      <div>
        <p className="text-xs text-txt-muted uppercase tracking-wider font-medium mb-3">Injection Log</p>
        {recentLogs.length === 0 ? (
          <Card className="p-8 text-center">
            <Syringe size={32} className="text-txt-disabled mx-auto mb-3" />
            <p className="text-sm text-txt-secondary">No injections logged yet</p>
          </Card>
        ) : (
          <div className="space-y-2">
            {recentLogs.map((log) => {
              const peptide = peptides.find((p) => p.id === log.peptideId)
              return (
                <Card key={log.id} className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-none"
                         style={{ background: `${peptide?.color || '#8B5CF6'}15` }}>
                      <Syringe size={15} style={{ color: peptide?.color || '#8B5CF6' }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-txt-primary">{peptide?.name || 'Unknown'}</div>
                      <div className="text-xs text-txt-muted">
                        {log.date} at {log.time} · {log.site}
                      </div>
                    </div>
                    <div className="text-right flex-none">
                      <div className="text-sm font-bold" style={{ color: peptide?.color || '#8B5CF6' }}>
                        {log.dose >= 1000 ? `${log.dose/1000}mg` : `${log.dose}mcg`}
                      </div>
                    </div>
                  </div>
                  {log.notes && (
                    <p className="text-xs text-txt-muted mt-2 ml-12">{log.notes}</p>
                  )}
                </Card>
              )
            })}
          </div>
        )}
      </div>

      {/* Log modal */}
      <LogInjectionModal
        open={logModal.open}
        onClose={() => setLogModal({ open: false, peptide: null })}
        peptide={logModal.peptide}
      />
    </div>
  )
}
