import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { formatDistanceToNow } from 'date-fns'
import type { Email } from '../types'
import styles from './EmailCard.module.css'

interface EmailCardProps {
  email: Email
  onMarkAsRead: () => void
  onToggleStar: () => void
}

export default function EmailCard({ email, onMarkAsRead, onToggleStar }: EmailCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const handleClick = () => {
    setIsExpanded(!isExpanded)
    if (!email.isRead) {
      onMarkAsRead()
    }
  }

  const priorityColors = {
    high: 'var(--priority-high)',
    medium: 'var(--priority-medium)',
    low: 'var(--priority-low)',
  }

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <motion.div
      className={`${styles.card} ${!email.isRead ? styles.unread : ''}`}
      onClick={handleClick}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className={styles.priorityIndicator} style={{ backgroundColor: priorityColors[email.priority] }} />

      <div className={styles.content}>
        <div className={styles.topRow}>
          <div className={styles.avatar}>{getInitials(email.from.name)}</div>
          <div className={styles.meta}>
            <div className={styles.sender}>{email.from.name}</div>
            <div className={styles.time}>{formatDistanceToNow(email.receivedAt, { addSuffix: true })}</div>
          </div>
          <button
            className={`${styles.starBtn} ${email.isStarred ? styles.starred : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              onToggleStar()
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={email.isStarred ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>
        </div>

        <div className={styles.subject}>{email.subject}</div>

        <AnimatePresence>
          {isExpanded && email.summary ? (
            <motion.div
              className={styles.summary}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className={styles.summaryLabel}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>
                AI Summary
              </div>
              <p>{email.summary}</p>
            </motion.div>
          ) : (
            <motion.p className={styles.preview}>{email.preview}</motion.p>
          )}
        </AnimatePresence>

        {email.labels.length > 0 && (
          <div className={styles.labels}>
            {email.labels.map((label) => (
              <span key={label} className={styles.label}>
                {label}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
