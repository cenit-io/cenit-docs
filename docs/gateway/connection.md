---
sidebar_position: 2
---

# Connections

## What a connection contains

- Base URL
- Shared headers/parameters
- Optional authorization linkage

## How connections are used

- A connection provides the base endpoint context.
- A Resource Path provides operation-specific method/path details.
- Flow runtime combines both for final request dispatch.

## Design guidance

- Keep connections reusable across related resource paths.
- Avoid hardcoding operation-specific path logic in connection settings.
- Use connection roles where multiple connections are valid in one namespace.

## Related pages

- [Gateway](./gateway.md)
- [Resource Paths](./resource_paths.md)
- [Security](../security/security.md)
