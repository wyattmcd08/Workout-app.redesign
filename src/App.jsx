import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import BottomNav from './components/navigation/BottomNav'
import HomePage from './pages/HomePage'
import WorkoutPage from './pages/WorkoutPage'
import OverloadPage from './pages/OverloadPage'
import RecoveryPage from './pages/RecoveryPage'
import NutritionPage from './pages/NutritionPage'
import ProgressPage from './pages/ProgressPage'
import PeptidePage from './pages/PeptidePage'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0,  transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.15, ease: 'easeIn' } },
}

function PageWrapper({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <div className="bg-bg-base min-h-screen min-h-[100dvh] overflow-hidden">
      {/* Centre column – max 430px (iPhone Pro Max width) */}
      <div className="max-w-[430px] mx-auto relative bg-bg-base min-h-[100dvh]">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/"          element={<PageWrapper><HomePage /></PageWrapper>} />
            <Route path="/workout"   element={<PageWrapper><WorkoutPage /></PageWrapper>} />
            <Route path="/overload"  element={<PageWrapper><OverloadPage /></PageWrapper>} />
            <Route path="/recovery"  element={<PageWrapper><RecoveryPage /></PageWrapper>} />
            <Route path="/nutrition" element={<PageWrapper><NutritionPage /></PageWrapper>} />
            <Route path="/progress"  element={<PageWrapper><ProgressPage /></PageWrapper>} />
            <Route path="/peptide"   element={<PageWrapper><PeptidePage /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
        <BottomNav />
      </div>
    </div>
  )
}
