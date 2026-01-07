/**
 * Plugin Types
 * 
 * Type definitions for the plugin system.
 */

/**
 * Plugin state enumeration
 */
export enum PluginState {
  IDLE = 'idle',
  LOADING = 'loading',
  LOADED = 'loaded',
  ERROR = 'error'
}

/**
 * Plugin component type - Uses generic type instead of React.ComponentType
 */
export type PluginComponent = any

/**
 * Plugin interface definition - Framework agnostic version
 */
export interface Plugin {
  id: string
  name: string
  version: string
  component: PluginComponent
  slots?: string[]
  
  // Lifecycle hooks (optional, prepared for future extensions)
  onMount?: (context: PluginContext) => void | Promise<void>
  onUnmount?: (context: PluginContext) => void | Promise<void>
  onUpdate?: (oldVersion: string, newVersion: string) => void | Promise<void>
  onError?: (error: Error) => void
  onConfigChange?: (context: PluginContext, key: string, oldValue: any, newValue: any) => void | Promise<void>
  
  // State management (optional)
  state?: Record<string, any>
  saveState?: () => Record<string, any>
  restoreState?: (state: Record<string, any>) => void
}

/**
 * Plugin manifest interface
 */
export interface PluginManifest {
  // Basic information
  id: string
  name: string
  version: string
  description: string
  author: string
  license?: string
  homepage?: string
  repository?: string
  
  // Entry and activation
  entry: string
  slots?: string[]  // Made optional for non-UI plugins
  enabled?: boolean  // Made optional with default true
  activationEvents?: string[]  // Activation events (defined by application, e.g., 'onStartup', 'onEvent:custom')
  
  // Dependency declaration
  dependencies?: {
    plugins?: Array<{
      id: string
      version?: string // Semver range, e.g., "^1.0.0"
      optional?: boolean
    }>
    services?: Array<{
      interface: string | symbol
      optional?: boolean
    }>
  }
  
  // Contribution points (completely defined by application)
  contributes?: Record<string, any>
  
  // Capability declaration (defined by application)
  capabilities?: Record<string, any>
  
  // Metadata
  metadata?: {
    category?: string
    tags?: string[]
    icon?: string
    displayName?: string
    publisher?: string
    [key: string]: any
  }
}

/**
 * Plugin context interface - Provides access to system services
 */
export interface PluginContext {
  // Plugin identity
  pluginId: string
  manifest: PluginManifest
  
  // Service access
  services: {
    get<T>(interfaceName: string | symbol): T | null
    getAll<T>(interfaceName: string | symbol): T[]
    register(descriptor: any): void
    onAvailable(interfaceName: string | symbol, callback: (service: any) => void): () => void
  }
  
  // Event communication
  events: {
    emit<T>(eventType: string, payload: T, options?: { priority?: number; metadata?: Record<string, any> }): void
    emitAsync<T>(eventType: string, payload: T, options?: { priority?: number; metadata?: Record<string, any> }): Promise<void>
    on(eventType: string, callback: (event: any) => void | Promise<void>, options?: any): () => void
    once(eventType: string, callback: (event: any) => void | Promise<void>): () => void
  }
  
  // Plugin registry access (read-only)
  plugins: {
    get(pluginId: string): Plugin | undefined
    getAll(): Plugin[]
    getBySlot(slotName: string): Plugin[]
  }
  
  // Logger
  logger: {
    debug(message: string, data?: any): void
    info(message: string, data?: any): void
    warn(message: string, data?: any): void
    error(message: string, error?: Error): void
  }
}

/**
 * Plugin registry interface
 */
export interface PluginRegistry {
  register(plugin: Plugin): void
  unregister(pluginId: string): void
  getPlugin(pluginId: string): Plugin | undefined
  getPluginsForSlot(slotName: string): Plugin[]
  setPluginState(pluginId: string, state: PluginState, error?: Error): void
  getPluginState(pluginId: string): PluginState
  getPluginStateInfo(pluginId: string): PluginStateInfo | undefined
  getPluginsByState(state: PluginState): Plugin[]
  subscribe(listener: PluginRegistryListener): () => void
  unsubscribe(listener: PluginRegistryListener): void
}

/**
 * Plugin state information
 */
export interface PluginStateInfo {
  pluginId: string
  state: PluginState
  error?: Error
  loadedAt?: Date
}

/**
 * Plugin registry listener
 */
export type PluginRegistryListener = (event: {
  type: 'register' | 'unregister' | 'state-change'
  pluginId: string
  plugin?: Plugin
  state?: PluginState
  error?: Error
}) => void

/**
 * Plugin loader interface - Supports dynamic loading
 */
export interface PluginLoader {
  loadAllPlugins(): Promise<Plugin[]>
  loadPlugin(pluginInfo: any): Promise<Plugin | null>
  getLoadedPlugin(pluginId: string): Plugin | undefined
  getAllLoadedPlugins(): Plugin[]
  isPluginLoaded(pluginId: string): boolean
}
