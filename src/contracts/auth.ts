/**
 * Authentication Service Contract
 * 
 * Defines the interface that authentication service plugins must implement.
 * This allows any plugin to provide or consume authentication without direct coupling.
 */

/**
 * User information
 */
export interface UserInfo {
  id: string
  username: string
  email?: string
  roles?: string[]
  [key: string]: any
}

/**
 * Login credentials
 */
export interface LoginCredentials {
  username: string
  password: string
  [key: string]: any
}

/**
 * Authentication Service Interface
 * 
 * Emitted Events:
 * - 'auth:login' - When user logs in
 * - 'auth:logout' - When user logs out
 * - 'auth:token-refresh' - When authentication token is refreshed
 */
export interface IAuthService {
  // State
  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean
  
  /**
   * Get current authentication token
   */
  getToken(): string | null
  
  /**
   * Get current user information
   */
  getUserInfo(): UserInfo | null
  
  /**
   * Check if current user has admin privileges
   */
  isAdmin(): boolean
  
  // Operations
  /**
   * Login with credentials
   * @param credentials - User credentials
   */
  login(credentials: LoginCredentials): Promise<void>
  
  /**
   * Logout current user
   */
  logout(): Promise<void>
  
  /**
   * Refresh authentication token
   */
  refreshToken(): Promise<void>
}
