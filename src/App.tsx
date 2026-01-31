import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { appWindow } from '@tauri-apps/api/window'
import Overlay from './components/Overlay'
import EmailList from './components/EmailList'
import Header from './components/Header'
import type { Email } from './types'

// Mock data for development
const mockEmails: Email[] = [
  {
    id: '1',
    from: { name: 'Sarah Chen', email: 'sarah@company.com' },
    subject: 'Q4 Planning Meeting - Action Items',
    preview: 'Hi team, following up on our planning meeting...',
    summary: 'Sarah shared Q4 action items: finalize budget by Friday, schedule team reviews next week, and prepare client presentation.',
    receivedAt: new Date(Date.now() - 1000 * 60 * 15),
    isRead: false,
    isStarred: true,
    labels: ['work'],
    priority: 'high',
  },
  {
    id: '2',
    from: { name: 'GitHub', email: 'notifications@github.com' },
    subject: '[glimpse] PR #42 merged: Add overlay animations',
    preview: 'Your pull request has been merged...',
    summary: 'PR #42 adding overlay animations was merged into main branch.',
    receivedAt: new Date(Date.now() - 1000 * 60 * 45),
    isRead: false,
    isStarred: false,
    labels: ['github'],
    priority: 'medium',
  },
  {
    id: '3',
    from: { name: 'Alex Rivera', email: 'alex@startup.io' },
    subject: 'Re: Partnership opportunity',
    preview: 'Thanks for getting back to me! I think we could...',
    summary: 'Alex is interested in partnership, proposes a call next Tuesday to discuss integration possibilities.',
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    isRead: true,
    isStarred: false,
    labels: ['business'],
    priority: 'medium',
  },
  {
    id: '4',
    from: { name: 'Stripe', email: 'notifications@stripe.com' },
    subject: 'Payment received: $2,500.00',
    preview: 'You received a payment of $2,500.00...',
    summary: 'Payment of $2,500.00 received from Acme Corp for invoice #1234.',
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
    isRead: true,
    isStarred: false,
    labels: ['finance'],
    priority: 'low',
  },
  {
    id: '5',
    from: { name: 'Newsletter', email: 'digest@technews.com' },
    subject: 'Your weekly tech digest',
    preview: 'This week in tech: AI developments, new frameworks...',
    summary: 'Weekly digest covering: AI model updates, new React 19 features, and startup funding news.',
    receivedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
    isRead: true,
    isStarred: false,
    labels: ['newsletter'],
    priority: 'low',
  },
]

function App() {
  const [emails, setEmails] = useState<Email[]>(mockEmails)
  const [filter, setFilter] = useState<'all' | 'unread' | 'starred'>('all')
  const [isMinimized, setIsMinimized] = useState(false)

  const filteredEmails = emails.filter((email) => {
    if (filter === 'unread') return !email.isRead
    if (filter === 'starred') return email.isStarred
    return true
  })

  const unreadCount = emails.filter((e) => !e.isRead).length

  const handleClose = async () => {
    await appWindow.hide()
  }

  const handleMinimize = () => {
    setIsMinimized(!isMinimized)
  }

  const markAsRead = (id: string) => {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, isRead: true } : e))
    )
  }

  const toggleStar = (id: string) => {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, isStarred: !e.isStarred } : e))
    )
  }

  return (
    <Overlay>
      <Header
        unreadCount={unreadCount}
        filter={filter}
        onFilterChange={setFilter}
        onClose={handleClose}
        onMinimize={handleMinimize}
        isMinimized={isMinimized}
      />
      <AnimatePresence>
        {!isMinimized && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <EmailList
              emails={filteredEmails}
              onMarkAsRead={markAsRead}
              onToggleStar={toggleStar}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </Overlay>
  )
}

export default App
