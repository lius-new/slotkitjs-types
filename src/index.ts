/**
 * @slotkitjs/types
 * 
 * TypeScript type definitions for the SlotKit plugin system.
 * 
 * This package provides type-only exports, allowing plugins to import
 * type definitions without creating runtime dependencies on implementation code.
 * 
 * @example
 * ```typescript
 * // Import service contracts
 * import type { IAuthService } from '@slotkitjs/types/contracts'
 * 
 * // Import event types
 * import type { AuthLoginEvent } from '@slotkitjs/types/events'
 * 
 * // Import core types
 * import type { PluginContext, ServiceContainer } from '@slotkitjs/types/core'
 * ```
 */

// Re-export all types
export * from './contracts'
export * from './events'
export * from './core'
