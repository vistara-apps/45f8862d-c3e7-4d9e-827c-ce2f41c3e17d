import { User, JournalEntry } from './types'

const STORAGE_KEYS = {
  USERS: 'moodcanvas_users',
  ENTRIES: 'moodcanvas_entries',
  CURRENT_USER: 'moodcanvas_current_user',
} as const

export class LocalStorage {
  // User operations
  static getUsers(): User[] {
    if (typeof window === 'undefined') return []
    const users = localStorage.getItem(STORAGE_KEYS.USERS)
    return users ? JSON.parse(users) : []
  }

  static saveUser(user: User): void {
    if (typeof window === 'undefined') return
    const users = this.getUsers()
    const existingIndex = users.findIndex(u => u.userId === user.userId)

    if (existingIndex >= 0) {
      users[existingIndex] = { ...user, updatedAt: new Date() }
    } else {
      users.push(user)
    }

    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users))
  }

  static getUser(userId: string): User | null {
    const users = this.getUsers()
    return users.find(u => u.userId === userId) || null
  }

  static getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null
    const userId = localStorage.getItem(STORAGE_KEYS.CURRENT_USER)
    return userId ? this.getUser(userId) : null
  }

  static setCurrentUser(userId: string): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, userId)
  }

  // Journal entry operations
  static getEntries(userId?: string): JournalEntry[] {
    if (typeof window === 'undefined') return []
    const entries = localStorage.getItem(STORAGE_KEYS.ENTRIES)
    const allEntries: JournalEntry[] = entries ? JSON.parse(entries) : []

    // Parse dates back to Date objects
    const parsedEntries = allEntries.map(entry => ({
      ...entry,
      timestamp: new Date(entry.timestamp),
    }))

    return userId ? parsedEntries.filter(e => e.userId === userId) : parsedEntries
  }

  static saveEntry(entry: JournalEntry): void {
    if (typeof window === 'undefined') return
    const entries = this.getEntries()
    const existingIndex = entries.findIndex(e => e.entryId === entry.entryId)

    if (existingIndex >= 0) {
      entries[existingIndex] = entry
    } else {
      entries.push(entry)
    }

    localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries))
  }

  static getEntry(entryId: string): JournalEntry | null {
    const entries = this.getEntries()
    return entries.find(e => e.entryId === entryId) || null
  }

  static updateEntry(entryId: string, updates: Partial<JournalEntry>): void {
    if (typeof window === 'undefined') return
    const entries = this.getEntries()
    const index = entries.findIndex(e => e.entryId === entryId)

    if (index >= 0) {
      entries[index] = { ...entries[index], ...updates }
      localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries))
    }
  }

  // Utility methods
  static clearAll(): void {
    if (typeof window === 'undefined') return
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key)
    })
  }

  static exportData(): { users: User[], entries: JournalEntry[] } {
    return {
      users: this.getUsers(),
      entries: this.getEntries(),
    }
  }

  static importData(data: { users: User[], entries: JournalEntry[] }): void {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(data.users))
    localStorage.setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(data.entries))
  }
}

