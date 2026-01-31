import { motion } from 'framer-motion'
import styles from './Header.module.css'

interface HeaderProps {
  unreadCount: number
  filter: 'all' | 'unread' | 'starred'
  onFilterChange: (filter: 'all' | 'unread' | 'starred') => void
  onClose: () => void
  onMinimize: () => void
  isMinimized: boolean
}

export default function Header({
  unreadCount,
  filter,
  onFilterChange,
  onClose,
  onMinimize,
  isMinimized,
}: HeaderProps) {
  return (
    <div className={`${styles.header} drag-region`}>
      <div className={styles.titleSection}>
        <h1 className={styles.title}>Glimpse</h1>
        {unreadCount > 0 && (
          <motion.span
            className={styles.badge}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            key={unreadCount}
          >
            {unreadCount}
          </motion.span>
        )}
      </div>

      <div className={`${styles.filters} no-drag`}>
        <button
          className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
          onClick={() => onFilterChange('all')}
        >
          All
        </button>
        <button
          className={`${styles.filterBtn} ${filter === 'unread' ? styles.active : ''}`}
          onClick={() => onFilterChange('unread')}
        >
          Unread
        </button>
        <button
          className={`${styles.filterBtn} ${filter === 'starred' ? styles.active : ''}`}
          onClick={() => onFilterChange('starred')}
        >
          Starred
        </button>
      </div>

      <div className={`${styles.controls} no-drag`}>
        <button className={styles.controlBtn} onClick={onMinimize} title={isMinimized ? 'Expand' : 'Minimize'}>
          {isMinimized ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="18 15 12 9 6 15" />
            </svg>
          )}
        </button>
        <button className={styles.controlBtn} onClick={onClose} title="Hide (Cmd+Shift+G to show)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  )
}
