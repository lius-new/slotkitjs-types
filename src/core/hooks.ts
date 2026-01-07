/**
 * Hook System Types
 * 
 * Type definitions for the hook system.
 */

/**
 * Hook type enumeration
 */
export enum HookType {
  /** Execute operation, no return value */
  Action = 'action',
  /** Transform data, return modified value */
  Filter = 'filter'
}

/**
 * Action hook callback
 */
export type ActionHook = (...args: any[]) => void | Promise<void>

/**
 * Filter hook callback
 */
export type FilterHook<T = any> = (value: T, ...args: any[]) => T | Promise<T>

/**
 * Hook descriptor
 */
export interface HookDescriptor {
  /** Hook ID */
  id: string
  /** Hook name */
  name: string
  /** Hook type */
  type: HookType
  /** Callback function */
  callback: ActionHook | FilterHook
  /** Priority */
  priority?: number
  /** Provider (plugin ID) */
  providedBy?: string
}

/**
 * Hook system interface
 */
export interface HookSystem {
  // Register hooks
  addAction(name: string, callback: ActionHook, priority?: number): () => void
  addFilter<T>(name: string, callback: FilterHook<T>, priority?: number): () => void
  
  // Execute hooks
  doAction(name: string, ...args: any[]): Promise<void>
  applyFilters<T>(name: string, value: T, ...args: any[]): Promise<T>
  
  // Remove hooks
  removeHook(name: string, hookId: string): void
  removeAllHooks(name: string): void
  
  // Check hooks
  hasHook(name: string): boolean
  getHooks(name: string): HookDescriptor[]
}
