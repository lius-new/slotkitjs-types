/**
 * Dependency Manager Types
 * 
 * Type definitions for the dependency management system.
 */

import type { PluginManifest } from './plugin'

/**
 * Dependency graph
 */
export interface DependencyGraph {
  /** Nodes (plugin manifests) */
  nodes: Map<string, PluginManifest>
  /** Edges (dependency relationships) */
  edges: Map<string, Set<string>> // pluginId -> dependencies
}

/**
 * Validation result
 */
export interface ValidationResult {
  /** Whether valid */
  valid: boolean
  /** Error list */
  errors: Array<{
    type: 'circular-dependency' | 'missing-dependency' | 'version-mismatch'
    pluginId: string
    details: string
  }>
}

/**
 * Dependency information (extended)
 */
export interface DependencyInfo {
  id: string
  version?: string
  optional?: boolean
}

/**
 * Dependency manager interface
 */
export interface DependencyManager {
  // Build dependency graph from manifests
  buildGraph(manifests: PluginManifest[]): DependencyGraph
  
  // Validate dependencies (detect cycles, missing dependencies)
  validate(graph: DependencyGraph): ValidationResult
  
  // Resolve load order using topological sort
  resolveLoadOrder(graph: DependencyGraph): string[]
  
  // Check if plugin can be loaded
  canLoad(pluginId: string, loadedPlugins: Set<string>): boolean
  
  // Get missing dependencies for a plugin
  getMissingDependencies(pluginId: string): string[]
  
  // Validate version compatibility
  validateVersions(graph: DependencyGraph): ValidationResult
}
