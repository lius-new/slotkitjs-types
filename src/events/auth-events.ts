/**
 * Authentication Event Types
 * 
 * Type definitions for authentication-related events.
 */

/**
 * Auth login event payload
 * Emitted when a user successfully logs in
 */
export interface AuthLoginEvent {
  userId: string
  username: string
  timestamp: number
  [key: string]: any
}

/**
 * Auth logout event payload
 * Emitted when a user logs out
 */
export interface AuthLogoutEvent {
  reason: 'user' | 'session-expired' | 'error'
  userId?: string
  timestamp: number
  [key: string]: any
}

/**
 * Auth token refresh event payload
 * Emitted when authentication token is refreshed
 */
export interface AuthTokenRefreshEvent {
  userId: string
  timestamp: number
  [key: string]: any
}

/**
 * Auth error event payload
 * Emitted when authentication error occurs
 */
export interface AuthErrorEvent {
  error: string
  code?: string
  timestamp: number
  [key: string]: any
}
