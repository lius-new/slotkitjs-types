/**
 * Configuration Manager Types
 * 
 * Type definitions for the configuration management system.
 */

/**
 * Configuration level enumeration
 */
export enum ConfigLevel {
  /** Default configuration */
  Default = 'default',
  /** User configuration */
  User = 'user',
  /** Workspace configuration */
  Workspace = 'workspace',
  /** Plugin configuration */
  Plugin = 'plugin'
}

/**
 * Configuration schema (for validation)
 */
export interface ConfigSchema {
  type: 'string' | 'number' | 'boolean' | 'object' | 'array'
  default?: any
  required?: boolean
  enum?: any[]
  properties?: Record<string, ConfigSchema>
  items?: ConfigSchema
  validate?: (value: any) => boolean | string
}

/**
 * Configuration change event
 */
export interface ConfigChangeEvent {
  key: string
  oldValue: any
  newValue: any
  level: ConfigLevel
}

/**
 * Configuration manager interface
 */
export interface ConfigManager {
  // Register configuration schema
  registerSchema(key: string, schema: ConfigSchema): void
  
  // Get configuration
  get<T>(key: string, defaultValue?: T): T
  getAll(level?: ConfigLevel): Record<string, any>
  
  // Set configuration
  set(key: string, value: any, level?: ConfigLevel): Promise<void>
  update(updates: Record<string, any>, level?: ConfigLevel): Promise<void>
  
  // Delete configuration
  delete(key: string, level?: ConfigLevel): Promise<void>
  
  // Reset configuration
  reset(key?: string, level?: ConfigLevel): Promise<void>
  
  // Listen to configuration changes
  onChange(key: string, callback: (event: ConfigChangeEvent) => void): () => void
  onAnyChange(callback: (event: ConfigChangeEvent) => void): () => void
  
  // Validate configuration
  validate(key: string, value: any): boolean | string
  
  // Import/export configuration
  export(level?: ConfigLevel): Record<string, any>
  import(config: Record<string, any>, level?: ConfigLevel): Promise<void>
}
