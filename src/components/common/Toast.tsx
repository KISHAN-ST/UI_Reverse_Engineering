import { AnimatePresence, motion } from 'framer-motion'
import { useUiStore } from '../../store/useUiStore'
import './common.css'

export function Toast() {
  const toast = useUiStore((s) => s.toast)
  return (
    <div aria-live="polite" role="status">
      <AnimatePresence>
        {toast ? (
          <motion.div
            key={toast}
            className="toast"
            initial={{ opacity: 0, y: 16, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 16, x: '-50%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
