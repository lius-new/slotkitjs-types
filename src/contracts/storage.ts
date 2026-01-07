/**
 * Storage Service Contract
 * 
 * Defines the interface for storage service plugins.
 * Provides abstraction over different storage mechanisms (localStorage, IndexedDB, etc.)
 */

/**
 * Storage Service Interface
 */
export interface IStorageService {
  /**
   * Get value by key
   * @param key - Storage key
   * @returns The stored value or null if not found
   */
  get<T>(key: string): Promise<T | null>
  
  /**
   * Set value for key
   * @param key - Storage key
   * @param value - Value to store
   */
  set<T>(key: string, value: T): Promise<void>
  
  /**
   * Remove value by key
   * @param key - Storage key
   */
  remove(key: string): Promise<void>
  
  /**
   * Clear all stored values
   */
  clear(): Promise<void>
  
  /**
   * Get all storage keys
   * @returns Array of all keys
   */
  keys(): Promise<string[]>
}
