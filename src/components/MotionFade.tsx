import { motion } from 'framer-motion'
import type { ComponentProps } from 'react'

export const MotionFade = ({ children, ...props }: ComponentProps<typeof motion.div>) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    {...props}
  >
    {children}
  </motion.div>
)
