---
sidebar_position: 2
---

# Authorization with OAuth 2.0

## Runtime model

- Provider defines OAuth endpoints and token behavior.
- Client defines credential identity.
- Authorization binds runtime access settings used by flows.

## Typical sequence

1. Define provider.
2. Define client linked to provider.
3. Define authorization linked to client.
4. Reference authorization from flow or connection runtime.

## Related pages

- [Authorization Definition](./authorization_definition.md)
- [Authorization Clients](./authorization_clients.md)
- [Authorization Providers](./authorization_providers.md)
