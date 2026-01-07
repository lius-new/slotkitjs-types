/**
 * Pipeline System Types
 * 
 * Type definitions for the pipeline system.
 */

/**
 * Pipeline context (generic)
 */
export interface PipelineContext<TInput = any, TOutput = any> {
  /** Input */
  input: TInput
  /** Output */
  output?: TOutput
  /** Shared state between handlers */
  state: Map<string, any>
  /** Metadata */
  metadata: Record<string, any>
  /** Abort pipeline execution */
  abort: () => void
}

/**
 * Pipeline handler
 */
export type PipelineHandler<TInput = any, TOutput = any> = (
  context: PipelineContext<TInput, TOutput>,
  next: () => Promise<void>
) => Promise<void> | void

/**
 * Handler descriptor
 */
export interface HandlerDescriptor {
  /** Handler ID */
  id: string
  /** Handler function */
  handler: PipelineHandler
  /** Priority */
  priority?: number
  /** Whether enabled */
  enabled?: boolean
  /** Provider (plugin ID) */
  providedBy?: string
}

/**
 * Pipeline interface
 */
export interface Pipeline<TInput = any, TOutput = any> {
  // Register handler
  use(handler: PipelineHandler<TInput, TOutput>, options?: { priority?: number; id?: string }): void
  
  // Execute pipeline
  execute(input: TInput, metadata?: Record<string, any>): Promise<TOutput>
  
  // Manage handlers
  remove(id: string): void
  enable(id: string): void
  disable(id: string): void
  clear(): void
  
  // Get handler list
  getHandlers(): HandlerDescriptor[]
}

/**
 * Pipeline factory
 */
export interface PipelineFactory {
  create<TInput, TOutput>(name: string): Pipeline<TInput, TOutput>
  get<TInput, TOutput>(name: string): Pipeline<TInput, TOutput> | null
}
