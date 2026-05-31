import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function Modal({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed left-4 right-4 z-50 top-1/2 -translate-y-1/2 max-w-[400px] mx-auto bg-bg-surface rounded-3xl border border-bg-border shadow-card-lg overflow-hidden"
            initial={{ opacity: 0, scale: 0.92, y: '-48%' }}
            animate={{ opacity: 1, scale: 1, y: '-50%' }}
            exit={{ opacity: 0, scale: 0.92, y: '-48%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 400 }}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-bg-border">
              {title && <span className="text-base font-semibold text-txt-primary">{title}</span>}
              <button
                className="ml-auto p-1.5 rounded-xl text-txt-muted hover:text-txt-primary"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-5">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
