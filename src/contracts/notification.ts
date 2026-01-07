/**
 * Notification Service Contract
 * 
 * Defines the interface for notification service plugins.
 * Provides user notifications across the application.
 */

/**
 * Notification options
 */
export interface NotificationOptions {
  /** Duration in milliseconds (0 for persistent) */
  duration?: number
  /** Whether notification can be dismissed */
  dismissible?: boolean
  /** Action buttons */
  actions?: Array<{
    label: string
    onClick: () => void
  }>
  /** Additional metadata */
  [key: string]: any
}

/**
 * Notification Service Interface
 */
export interface INotificationService {
  /**
   * Show success notification
   * @param message - Notification message
   * @param options - Notification options
   */
  success(message: string, options?: NotificationOptions): void
  
  /**
   * Show error notification
   * @param message - Notification message
   * @param options - Notification options
   */
  error(message: string, options?: NotificationOptions): void
  
  /**
   * Show warning notification
   * @param message - Notification message
   * @param options - Notification options
   */
  warning(message: string, options?: NotificationOptions): void
  
  /**
   * Show info notification
   * @param message - Notification message
   * @param options - Notification options
   */
  info(message: string, options?: NotificationOptions): void
}
