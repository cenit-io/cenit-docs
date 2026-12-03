---
sidebar_position: 4
---

# Authorization Clients

## Typical fields

- Identifier (client id)
- Secret (client secret)
- Provider reference

## Design guidance

- Keep one client per integration application boundary.
- Rotate secrets with environment-specific controls.
- Avoid sharing clients across unrelated domains.

## Related pages

- [Authorization Providers](./authorization_providers.md)
- [Authorization Definition](./authorization_definition.md)
