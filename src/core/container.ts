/**
 * Service Container Types
 * 
 * Type definitions for the dependency injection container.
 */

/**
 * Service scope enumeration
 */
export enum ServiceScope {
  /** Global singleton - created once for the entire application lifecycle */
  Singleton = 'singleton',
  /** Transient - new instance created for each request */
  Transient = 'transient',
  /** Scoped - singleton within a specific scope */
  Scoped = 'scoped'
}

/**
 * Service descriptor
 */
export interface ServiceDescriptor<T = any> {
  /** Unique service identifier */
  id: string
  /** Service interface identifier (can be string or Symbol) */
  interface: string | symbol
  /** Service scope */
  scope: ServiceScope
  /** Factory function */
  factory?: (container: ServiceContainer) => T
  /** Implementation class */
  implementation?: new (...args: any[]) => T
  /** Instance (for direct instance registration) */
  instance?: T
  /** Dependencies */
  dependencies?: Array<string | symbol>
  /** Metadata */
  metadata?: {
    version?: string
    providedBy?: string
    tags?: string[]
    [key: string]: any
  }
}

/**
 * Service container interface
 */
export interface ServiceContainer {
  // Register services
  register<T>(descriptor: ServiceDescriptor<T>): void
  registerSingleton<T>(id: string | symbol, implementation: new (...args: any[]) => T): void
  registerTransient<T>(id: string | symbol, implementation: new (...args: any[]) => T): void
  registerFactory<T>(id: string | symbol, factory: (container: ServiceContainer) => T, scope?: ServiceScope): void
  registerInstance<T>(id: string | symbol, instance: T): void
  
  // Resolve services
  resolve<T>(id: string | symbol): T
  tryResolve<T>(id: string | symbol): T | null
  resolveAll<T>(id: string | symbol): T[]
  
  // Check services
  has(id: string | symbol): boolean
  isRegistered(id: string | symbol): boolean
  
  // Create child container (for scoping)
  createScope(): ServiceContainer
  
  // Service replacement (for testing)
  replace<T>(id: string | symbol, implementation: T): void
  
  // Get service metadata
  getMetadata(id: string | symbol): ServiceDescriptor | undefined
  
  // Cleanup
  dispose(): void
}
