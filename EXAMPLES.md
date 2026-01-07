# @slotkitjs/types - Usage Examples

This document provides examples of how to use the type definitions from `@slotkitjs/types`.

## Table of Contents

- [Service Contracts](#service-contracts)
- [Event Types](#event-types)
- [Core System Types](#core-system-types)
- [Plugin Development](#plugin-development)

## Service Contracts

### Using Authentication Service

```typescript
import type { IAuthService, UserInfo, LoginCredentials } from '@slotkitjs/types/contracts'

// In your plugin
class MyPlugin {
  private authService: IAuthService | null = null

  onMount(context: PluginContext) {
    // Get auth service from container
    this.authService = context.services.get<IAuthService>('IAuthService')
    
    if (this.authService) {
      const isAuth = this.authService.isAuthenticated()
      console.log('User authenticated:', isAuth)
    }
  }
  
  async handleLogin(credentials: LoginCredentials) {
    if (this.authService) {
      await this.authService.login(credentials)
    }
  }
}
```

### Using HTTP Client Service

```typescript
import type { IHttpClient, RequestOptions } from '@slotkitjs/types/contracts'

class ApiPlugin {
  private http: IHttpClient | null = null

  onMount(context: PluginContext) {
    this.http = context.services.get<IHttpClient>('IHttpClient')
  }
  
  async fetchData() {
    if (!this.http) return null
    
    const options: RequestOptions = {
      headers: { 'Content-Type': 'application/json' }
    }
    
    return await this.http.get<{ data: any }>('/api/data', options)
  }
}
```

## Event Types

### Listening to Authentication Events

```typescript
import type { AuthLoginEvent, AuthLogoutEvent } from '@slotkitjs/types/events'
import type { PluginContext } from '@slotkitjs/types/core'

class NotificationPlugin {
  onMount(context: PluginContext) {
    // Listen for login events
    context.events.on<AuthLoginEvent>('auth:login', (event) => {
      console.log(`User ${event.payload.username} logged in at ${event.payload.timestamp}`)
    })
    
    // Listen for logout events
    context.events.on<AuthLogoutEvent>('auth:logout', (event) => {
      console.log(`User logged out. Reason: ${event.payload.reason}`)
    })
  }
}
```

### Emitting Custom Events

```typescript
import type { DataCreateEvent } from '@slotkitjs/types/events'

class DataPlugin {
  createItem(context: PluginContext, item: any) {
    // Create the item
    const created = { ...item, id: generateId() }
    
    // Emit event
    context.events.emit<DataCreateEvent>('data:create', {
      type: 'item',
      data: created,
      timestamp: Date.now()
    })
    
    return created
  }
}
```

## Core System Types

### Working with Service Container

```typescript
import type { ServiceContainer, ServiceDescriptor, ServiceScope } from '@slotkitjs/types/core'

// Register a service
const descriptor: ServiceDescriptor = {
  id: 'my-service',
  interface: 'IMyService',
  scope: ServiceScope.Singleton,
  instance: new MyService()
}

container.register(descriptor)

// Resolve a service
const service = container.resolve<IMyService>('IMyService')
```

### Using Extension Registry

```typescript
import type { ExtensionRegistry, ExtensionPoint, Contribution } from '@slotkitjs/types/core'

// Define an extension point
const commandsExtension: ExtensionPoint = {
  id: 'commands',
  name: 'Commands',
  description: 'Application command extension point',
  multiple: true
}

registry.registerExtensionPoint(commandsExtension)

// Contribute to the extension point
const contribution: Omit<Contribution, 'extensionPointId'> = {
  contributorId: 'my-plugin',
  value: {
    id: 'my-command',
    handler: () => console.log('Command executed!')
  }
}

registry.contribute('commands', contribution)
```

### Working with Hooks

```typescript
import type { HookSystem, ActionHook, FilterHook } from '@slotkitjs/types/core'

// Add an action hook
const actionHook: ActionHook = async (data) => {
  console.log('Processing:', data)
}

const unsubscribe = hookSystem.addAction('before-save', actionHook, 10)

// Add a filter hook
const filterHook: FilterHook<string> = (value) => {
  return value.toUpperCase()
}

hookSystem.addFilter('format-text', filterHook, 5)
```

## Plugin Development

### Complete Plugin Example

```typescript
import type {
  Plugin,
  PluginContext,
  PluginManifest
} from '@slotkitjs/types/core'

import type {
  IAuthService,
  IHttpClient
} from '@slotkitjs/types/contracts'

import type {
  AuthLoginEvent,
  HttpErrorEvent
} from '@slotkitjs/types/events'

// Define plugin manifest
const manifest: PluginManifest = {
  id: 'my-awesome-plugin',
  name: 'My Awesome Plugin',
  version: '1.0.0',
  description: 'An example plugin',
  author: 'Your Name',
  entry: './dist/index.js',
  dependencies: {
    services: [
      { interface: 'IAuthService', optional: false },
      { interface: 'IHttpClient', optional: false }
    ]
  },
  contributes: {
    commands: [
      { id: 'my-plugin.hello', title: 'Say Hello' }
    ]
  }
}

// Implement plugin
const myPlugin: Plugin = {
  id: manifest.id,
  name: manifest.name,
  version: manifest.version,
  component: MyPluginComponent,
  
  async onMount(context: PluginContext) {
    // Access services
    const auth = context.services.get<IAuthService>('IAuthService')
    const http = context.services.get<IHttpClient>('IHttpClient')
    
    // Subscribe to events
    context.events.on<AuthLoginEvent>('auth:login', (event) => {
      context.logger.info('User logged in:', event.payload.username)
    })
    
    context.events.on<HttpErrorEvent>('http:error', (event) => {
      context.logger.error('HTTP error:', event.payload.error)
    })
    
    context.logger.info('Plugin mounted successfully')
  },
  
  async onUnmount(context: PluginContext) {
    context.logger.info('Plugin unmounted')
  }
}

export default myPlugin
```

### Type-Safe Service Implementation

```typescript
import type { IAuthService, UserInfo, LoginCredentials } from '@slotkitjs/types/contracts'

// Implement the service contract
class AuthService implements IAuthService {
  private user: UserInfo | null = null
  private token: string | null = null
  
  isAuthenticated(): boolean {
    return this.token !== null
  }
  
  getToken(): string | null {
    return this.token
  }
  
  getUserInfo(): UserInfo | null {
    return this.user
  }
  
  isAdmin(): boolean {
    return this.user?.roles?.includes('admin') ?? false
  }
  
  async login(credentials: LoginCredentials): Promise<void> {
    // Implementation
    this.token = 'generated-token'
    this.user = {
      id: '1',
      username: credentials.username
    }
  }
  
  async logout(): Promise<void> {
    this.token = null
    this.user = null
  }
  
  async refreshToken(): Promise<void> {
    // Implementation
  }
}
```

## Benefits of Using Type Definitions

1. **Type Safety**: Full TypeScript type checking across plugin boundaries
2. **No Runtime Dependencies**: Import types without bundling implementation code
3. **Better IDE Support**: Autocomplete and inline documentation
4. **Decoupling**: Plugins depend only on interfaces, not implementations
5. **Versioning**: Type definitions can be versioned independently

## Best Practices

1. Always import types using the `type` keyword:
   ```typescript
   import type { IAuthService } from '@slotkitjs/types/contracts'
   ```

2. Use specific entry points for better tree-shaking:
   ```typescript
   // Good
   import type { IAuthService } from '@slotkitjs/types/contracts'
   
   // Less optimal
   import type { IAuthService } from '@slotkitjs/types'
   ```

3. Implement service contracts fully:
   ```typescript
   class MyService implements IMyService {
     // Implement all required methods
   }
   ```

4. Use event types for type-safe event handling:
   ```typescript
   context.events.on<AuthLoginEvent>('auth:login', (event) => {
     // event.payload is properly typed
   })
   ```
