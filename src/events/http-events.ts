/**
 * HTTP Event Types
 * 
 * Type definitions for HTTP-related events.
 */

/**
 * HTTP request event payload
 * Emitted before an HTTP request is sent
 */
export interface HttpRequestEvent {
  method: string
  url: string
  headers?: Record<string, string>
  data?: any
  timestamp: number
  [key: string]: any
}

/**
 * HTTP response event payload
 * Emitted after an HTTP response is received
 */
export interface HttpResponseEvent {
  method: string
  url: string
  status: number
  statusText: string
  data?: any
  duration: number
  timestamp: number
  [key: string]: any
}

/**
 * HTTP error event payload
 * Emitted when an HTTP error occurs
 */
export interface HttpErrorEvent {
  method: string
  url: string
  error: string
  status?: number
  code?: string
  timestamp: number
  [key: string]: any
}
