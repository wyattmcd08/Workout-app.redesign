import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function Sheet({ open, onClose, title, children, height = '85vh' }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          {/* Sheet */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 z-50 max-w-[430px] mx-auto rounded-t-[28px] bg-bg-surface border border-bg-border border-b-0 overflow-hidden"
            style={{ maxHeight: height, paddingBottom: 'env(safe-area-inset-bottom)' }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 350 }}
          >
            {/* Handle + header */}
            <div className="flex items-center justify-between px-5 pt-3 pb-4">
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-bg-border" />
              {title && <span className="text-base font-semibold text-txt-primary mt-2">{title}</span>}
              <button
                className="ml-auto mt-2 p-1.5 rounded-xl text-txt-muted hover:text-txt-primary transition-colors"
                onClick={onClose}
              >
                <X size={18} />
              </button>
            </div>
            {/* Scrollable content */}
            <div className="overflow-y-auto" style={{ maxHeight: `calc(${height} - 72px)` }}>
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
