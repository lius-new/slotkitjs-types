/**
 * Event Bus Types
 * 
 * Type definitions for the event communication system.
 */

/**
 * Event definition
 */
export interface EventDefinition<T = any> {
  /** Event type */
  type: string
  /** Event payload */
  payload: T
  /** Source plugin ID */
  source: string
  /** Timestamp */
  timestamp: number
  /** Priority */
  priority?: number
  /** Metadata */
  metadata?: Record<string, any>
}

/**
 * Subscription options
 */
export interface SubscriptionOptions {
  /** Priority (higher number = higher priority) */
  priority?: number
  /** Whether to trigger only once */
  once?: boolean
  /** Event filter */
  filter?: (event: EventDefinition) => boolean
  /** Whether to handle asynchronously */
  async?: boolean
  /** Debounce delay (milliseconds) */
  debounce?: number
  /** Throttle delay (milliseconds) */
  throttle?: number
}

/**
 * Event subscription
 */
export interface EventSubscription {
  /** Subscription ID */
  id: string
  /** Event type */
  eventType: string
  /** Callback function */
  callback: (event: EventDefinition) => void | Promise<void>
  /** Subscription options */
  options: SubscriptionOptions
  /** Plugin ID */
  pluginId: string
}

/**
 * Event bus interface
 */
export interface EventBus {
  // Set current plugin ID (for tracking subscription source)
  setCurrentPluginId?(pluginId: string): void
  
  // Emit event (synchronous)
  emit<T>(eventType: string, payload: T, options?: { priority?: number; metadata?: Record<string, any> }): void
  
  // Emit event (asynchronous)
  emitAsync<T>(eventType: string, payload: T, options?: { priority?: number; metadata?: Record<string, any> }): Promise<void>
  
  // Subscribe to event
  on<T>(eventType: string, callback: (event: EventDefinition<T>) => void | Promise<void>, options?: SubscriptionOptions): () => void
  
  // Subscribe to event (one-time)
  once<T>(eventType: string, callback: (event: EventDefinition<T>) => void | Promise<void>): () => void
  
  // Unsubscribe
  off(subscriptionId: string): void
  
  // Unsubscribe all listeners for a plugin
  offAll(pluginId: string): void
  
  // Wait for event (returns Promise)
  waitFor<T>(eventType: string, timeout?: number): Promise<EventDefinition<T>>
  
  // Get active subscriptions
  getSubscriptions(eventType?: string): EventSubscription[]
  
  // Clear all subscriptions
  clear(): void
}
