'use client'

import { MotionConfig } from 'framer-motion'

// Visitors who ask for reduced motion get fades only: movement jumps straight to its end state
export default function MotionPreferences({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
