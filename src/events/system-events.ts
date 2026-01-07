/**
 * System Event Types
 * 
 * Type definitions for system-level events.
 */

/**
 * System ready event payload
 * Emitted when the system is fully initialized
 */
export interface SystemReadyEvent {
  timestamp: number
  [key: string]: any
}

/**
 * System shutdown event payload
 * Emitted when the system is shutting down
 */
export interface SystemShutdownEvent {
  reason?: string
  timestamp: number
  [key: string]: any
}

/**
 * System error event payload
 * Emitted when a system-level error occurs
 */
export interface SystemErrorEvent {
  error: string
  code?: string
  stack?: string
  timestamp: number
  [key: string]: any
}
