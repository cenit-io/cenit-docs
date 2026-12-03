---
sidebar_position: 6
---

# Authorization Concepts

## Core concepts

- Identity: who is calling the resource
- Scope: what the caller is allowed to do
- Token: proof of delegated access
- Provider policy: how tokens are issued and refreshed

## Cenit mapping

- Provider -> auth server contract
- Client -> application identity
- Authorization -> runtime access binding

## Operational guidance

- Use least privilege for scopes.
- Separate credentials by environment and tenant strategy.
- Audit flow-resource authorization assignments regularly.
