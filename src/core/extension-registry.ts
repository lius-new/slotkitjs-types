/**
 * Extension Registry Types
 * 
 * Type definitions for the extension point system.
 */

/**
 * Extension point definition
 */
export interface ExtensionPoint<T = any> {
  /** Extension point ID */
  id: string
  /** Extension point name */
  name: string
  /** Description */
  description?: string
  /** JSON Schema for validating contributions */
  schema?: any
  /** Whether multiple contributions are allowed */
  multiple?: boolean
  /** Type placeholder (for type inference) */
  _type?: T
}

/**
 * Contribution descriptor
 */
export interface Contribution<T = any> {
  /** Extension point ID */
  extensionPointId: string
  /** Contributor ID (plugin ID) */
  contributorId: string
  /** Contribution value */
  value: T
  /** Priority */
  priority?: number
  /** Whether enabled */
  enabled?: boolean
}

/**
 * Extension registry interface
 */
export interface ExtensionRegistry {
  // Register extension point
  registerExtensionPoint<T>(point: ExtensionPoint<T>): void
  
  // Contribute to extension point
  contribute<T>(extensionPointId: string, contribution: Omit<Contribution<T>, 'extensionPointId'>): void
  
  // Get contributions
  getContributions<T>(extensionPointId: string): Contribution<T>[]
  getContribution<T>(extensionPointId: string, contributorId: string): Contribution<T> | null
  
  // Check extension point
  hasExtensionPoint(id: string): boolean
  getExtensionPoints(): ExtensionPoint[]
  
  // Remove contribution
  removeContribution(extensionPointId: string, contributorId: string): void
  removeAllContributions(contributorId: string): void
}
