import { motion, AnimatePresence } from 'framer-motion'
import EmailCard from './EmailCard'
import type { Email } from '../types'
import styles from './EmailList.module.css'

interface EmailListProps {
  emails: Email[]
  onMarkAsRead: (id: string) => void
  onToggleStar: (id: string) => void
}

export default function EmailList({ emails, onMarkAsRead, onToggleStar }: EmailListProps) {
  if (emails.length === 0) {
    return (
      <div className={styles.empty}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M22 12h-6l-2 3h-4l-2-3H2" />
          <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
        </svg>
        <p>No emails to show</p>
      </div>
    )
  }

  return (
    <div className={styles.list}>
      <AnimatePresence mode="popLayout">
        {emails.map((email, index) => (
          <motion.div
            key={email.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
          >
            <EmailCard
              email={email}
              onMarkAsRead={() => onMarkAsRead(email.id)}
              onToggleStar={() => onToggleStar(email.id)}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
