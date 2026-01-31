export interface Email {
  id: string
  from: {
    name: string
    email: string
  }
  subject: string
  preview: string
  summary?: string
  receivedAt: Date
  isRead: boolean
  isStarred: boolean
  labels: string[]
  priority: 'high' | 'medium' | 'low'
}

export interface EmailAccount {
  id: string
  email: string
  provider: 'gmail' | 'outlook' | 'yahoo' | 'imap'
  name: string
  color: string
}
