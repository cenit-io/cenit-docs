---
sidebar_position: 1
---

# Security

## Current menu includes

- Authorization Clients
- Authorization Providers
- Authorizations
- Access Grant
- OAuth 2.0 Scopes

## Security model

- Providers define auth server behavior and token endpoints.
- Clients define app credentials and provider association.
- Authorizations define runtime access configuration used by flows.
- Access grants and scopes define delegated-access boundaries.

## Related pages

- [Authorization Concepts](./authorization_concepts.md)
- [Authorization with OAuth 2.0](./authorization.md)
- [Authorization Definition](./authorization_definition.md)
- [Authorization Clients](./authorization_clients.md)
- [Authorization Providers](./authorization_providers.md)

## Design guidance

- Keep credentials scoped to the minimum required resources.
- Prefer explicit provider/client separation for maintainability.
- Align scope definitions with integration least-privilege requirements.
