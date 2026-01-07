/**
 * Plugin Event Types
 * 
 * Type definitions for plugin lifecycle events.
 */

/**
 * Plugin will activate event payload
 * Emitted before a plugin is activated
 */
export interface PluginWillActivateEvent {
  pluginId: string
  timestamp: number
  [key: string]: any
}

/**
 * Plugin did activate event payload
 * Emitted after a plugin is activated
 */
export interface PluginDidActivateEvent {
  pluginId: string
  timestamp: number
  [key: string]: any
}

/**
 * Plugin will deactivate event payload
 * Emitted before a plugin is deactivated
 */
export interface PluginWillDeactivateEvent {
  pluginId: string
  timestamp: number
  [key: string]: any
}

/**
 * Plugin did deactivate event payload
 * Emitted after a plugin is deactivated
 */
export interface PluginDidDeactivateEvent {
  pluginId: string
  timestamp: number
  [key: string]: any
}

/**
 * Plugin error event payload
 * Emitted when a plugin error occurs
 */
export interface PluginErrorEvent {
  pluginId: string
  error: string
  stack?: string
  timestamp: number
  [key: string]: any
}

/**
 * Plugin config change event payload
 * Emitted when plugin configuration changes
 */
export interface PluginConfigChangeEvent {
  pluginId: string
  key: string
  oldValue: any
  newValue: any
  timestamp: number
  [key: string]: any
}
