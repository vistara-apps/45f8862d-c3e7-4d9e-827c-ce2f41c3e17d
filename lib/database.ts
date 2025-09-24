import { User, JournalEntry, MoodType } from './types'
import { LocalStorage } from './storage'
import { v4 as uuidv4 } from 'uuid'

export class Database {
  // User methods
  static async createUser(farcasterId?: string, walletAddress?: string): Promise<User> {
    const user: User = {
      userId: uuidv4(),
      farcasterId,
      walletAddress,
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    LocalStorage.saveUser(user)
    return user
  }

  static async getUser(userId: string): Promise<User | null> {
    return LocalStorage.getUser(userId)
  }

  static async getCurrentUser(): Promise<User | null> {
    return LocalStorage.getCurrentUser()
  }

  static async setCurrentUser(userId: string): Promise<void> {
    LocalStorage.setCurrentUser(userId)
  }

  static async updateUser(userId: string, updates: Partial<User>): Promise<User | null> {
    const user = await this.getUser(userId)
    if (!user) return null

    const updatedUser = { ...user, ...updates, updatedAt: new Date() }
    LocalStorage.saveUser(updatedUser)
    return updatedUser
  }

  // Journal entry methods
  static async createEntry(
    userId: string,
    moodInput: MoodType,
    generatedText: string,
    generatedDoodleUrl?: string
  ): Promise<JournalEntry> {
    const entry: JournalEntry = {
      entryId: uuidv4(),
      userId,
      moodInput,
      generatedText,
      generatedDoodleUrl,
      timestamp: new Date(),
      isMinted: false,
    }

    LocalStorage.saveEntry(entry)
    return entry
  }

  static async getEntries(userId?: string): Promise<JournalEntry[]> {
    return LocalStorage.getEntries(userId)
  }

  static async getEntry(entryId: string): Promise<JournalEntry | null> {
    return LocalStorage.getEntry(entryId)
  }

  static async updateEntry(
    entryId: string,
    updates: Partial<JournalEntry>
  ): Promise<JournalEntry | null> {
    const entry = await this.getEntry(entryId)
    if (!entry) return null

    LocalStorage.updateEntry(entryId, updates)
    return { ...entry, ...updates }
  }

  static async markAsMinted(
    entryId: string,
    contractAddress: string,
    tokenId: string,
    transactionHash: string
  ): Promise<JournalEntry | null> {
    return this.updateEntry(entryId, {
      isMinted: true,
      nftContractAddress: contractAddress,
      tokenId,
      transactionHash,
    })
  }

  // Analytics methods
  static async getUserStats(userId: string): Promise<{
    totalEntries: number
    mintedEntries: number
    recentMoods: MoodType[]
    lastEntryDate: Date | null
  }> {
    const entries = await this.getEntries(userId)

    return {
      totalEntries: entries.length,
      mintedEntries: entries.filter(e => e.isMinted).length,
      recentMoods: entries
        .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
        .slice(0, 10)
        .map(e => e.moodInput),
      lastEntryDate: entries.length > 0
        ? entries.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())[0].timestamp
        : null,
    }
  }

  static async getMoodDistribution(userId: string): Promise<Record<MoodType, number>> {
    const entries = await this.getEntries(userId)
    const distribution: Record<MoodType, number> = {
      joyful: 0, excited: 0, peaceful: 0, grateful: 0, hopeful: 0, content: 0,
      neutral: 0, anxious: 0, sad: 0, angry: 0, frustrated: 0, overwhelmed: 0,
      lonely: 0, tired: 0, confused: 0,
    }

    entries.forEach(entry => {
      distribution[entry.moodInput]++
    })

    return distribution
  }

  // Utility methods
  static async exportUserData(userId: string): Promise<{
    user: User | null
    entries: JournalEntry[]
  }> {
    const [user, entries] = await Promise.all([
      this.getUser(userId),
      this.getEntries(userId),
    ])

    return { user, entries }
  }

  static async clearUserData(userId: string): Promise<void> {
    // In a real implementation, this would delete from database
    // For local storage, we can't selectively delete, so this is a no-op
    console.warn('Clear user data not implemented for local storage')
  }
}

