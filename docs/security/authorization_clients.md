---
sidebar_position: 4
---

# Authorization Clients

An authorization client identifies your application at a provider. Copy the client ID and, when required, the client secret from the application registration in the external service. Select the matching [provider](./authorization_providers.md).

Keep sandbox and production registrations separate when the provider gives them different credentials or redirect URLs. After creating the client, use it in an [authorization definition](./authorization_definition.md) and verify one permitted operation against the intended environment.
