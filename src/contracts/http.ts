/**
 * HTTP Client Service Contract
 * 
 * Defines the interface for HTTP client service plugins.
 * Provides centralized HTTP configuration and authentication handling.
 */

/**
 * HTTP request options
 */
export interface RequestOptions {
  headers?: Record<string, string>
  params?: Record<string, any>
  timeout?: number
  withCredentials?: boolean
  [key: string]: any
}

/**
 * HTTP Client Service Interface
 * 
 * Emitted Events:
 * - 'http:request' - Before HTTP request is sent
 * - 'http:response' - After HTTP response is received
 * - 'http:error' - When HTTP error occurs
 */
export interface IHttpClient {
  /**
   * Send GET request
   * @param url - Request URL
   * @param options - Request options
   */
  get<T>(url: string, options?: RequestOptions): Promise<T>
  
  /**
   * Send POST request
   * @param url - Request URL
   * @param data - Request body
   * @param options - Request options
   */
  post<T>(url: string, data: any, options?: RequestOptions): Promise<T>
  
  /**
   * Send PUT request
   * @param url - Request URL
   * @param data - Request body
   * @param options - Request options
   */
  put<T>(url: string, data: any, options?: RequestOptions): Promise<T>
  
  /**
   * Send DELETE request
   * @param url - Request URL
   * @param options - Request options
   */
  delete<T>(url: string, options?: RequestOptions): Promise<T>
  
  /**
   * Set base URL for all requests
   * @param url - Base URL
   */
  setBaseURL(url: string): void
  
  /**
   * Set authentication token for all requests
   * @param token - Authentication token
   */
  setAuthToken(token: string): void
}
