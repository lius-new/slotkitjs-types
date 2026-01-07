/**
 * Data Event Types
 * 
 * Type definitions for data operation events.
 */

/**
 * Data create event payload
 * Emitted when data is created
 */
export interface DataCreateEvent<T = any> {
  type: string
  data: T
  timestamp: number
  [key: string]: any
}

/**
 * Data read event payload
 * Emitted when data is read
 */
export interface DataReadEvent<T = any> {
  type: string
  id: string
  data?: T
  timestamp: number
  [key: string]: any
}

/**
 * Data update event payload
 * Emitted when data is updated
 */
export interface DataUpdateEvent<T = any> {
  type: string
  id: string
  oldData?: T
  newData: T
  timestamp: number
  [key: string]: any
}

/**
 * Data delete event payload
 * Emitted when data is deleted
 */
export interface DataDeleteEvent {
  type: string
  id: string
  timestamp: number
  [key: string]: any
}

/**
 * Data sync event payload
 * Emitted when data is synchronized
 */
export interface DataSyncEvent {
  type: string
  count: number
  timestamp: number
  [key: string]: any
}
