import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import styles from './Overlay.module.css'

interface OverlayProps {
  children: ReactNode
}

export default function Overlay({ children }: OverlayProps) {
  return (
    <motion.div
      className={styles.overlay}
      initial={{ opacity: 0, scale: 0.95, y: -10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
