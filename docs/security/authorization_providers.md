---
sidebar_position: 5
---

# Authorization Providers

## Typical fields

- Authorization endpoint
- Token endpoint
- Response type
- Scope separator
- Refresh token strategy

## Design guidance

- Model one provider per auth server contract.
- Keep provider naming stable across environments.
- Validate refresh strategy against provider capabilities.

## Related pages

- [Authorization Clients](./authorization_clients.md)
- [Authorization Definition](./authorization_definition.md)
