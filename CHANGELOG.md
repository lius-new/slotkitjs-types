# Changelog

All notable changes to the @slotkitjs/types package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2024-12-06

### Added

- Initial release of @slotkitjs/types package
- Service contract interfaces:
  - `IAuthService` - Authentication service contract
  - `IHttpClient` - HTTP client service contract
  - `IStorageService` - Storage service contract
  - `INotificationService` - Notification service contract
- Event type definitions:
  - Authentication events (`AuthLoginEvent`, `AuthLogoutEvent`, etc.)
  - HTTP events (`HttpRequestEvent`, `HttpResponseEvent`, `HttpErrorEvent`)
  - System events (`SystemReadyEvent`, `SystemShutdownEvent`, `SystemErrorEvent`)
  - Plugin events (`PluginWillActivateEvent`, `PluginDidActivateEvent`, etc.)
  - Data events (`DataCreateEvent`, `DataReadEvent`, `DataUpdateEvent`, etc.)
- Core system type definitions:
  - `ServiceContainer` - Dependency injection container types
  - `EventBus` - Event communication system types
  - `ExtensionRegistry` - Extension point system types
  - `HookSystem` - Hook system types
  - `Pipeline` - Pipeline system types
  - `ConfigManager` - Configuration management types
  - `DependencyManager` - Dependency management types
  - `ResourceRegistry` - Resource registry types
  - `Plugin` and `PluginContext` - Plugin system types
- Comprehensive documentation and examples
- TypeScript declaration files with source maps
- Multiple entry points for tree-shaking optimization

### Package Structure

```
@slotkitjs/types/
├── contracts/     # Service contract interfaces
├── events/        # Event type definitions
└── core/          # Core system types
```

### Usage

```typescript
// Import service contracts
import type { IAuthService } from '@slotkitjs/types/contracts'

// Import event types
import type { AuthLoginEvent } from '@slotkitjs/types/events'

// Import core types
import type { PluginContext } from '@slotkitjs/types/core'
```
