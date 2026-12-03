---
sidebar_position: 3
---

# Authorization Definition

An authorization supplies access for a configured integration. For OAuth 2.0, choose the [client](./authorization_clients.md) and scopes needed by the external operation. The client connects the authorization to its provider and identity.

Bind the authorization to the connection or flow where it applies. Test an operation the external service should allow and inspect its result. For example, test a read-only catalog authorization with the catalog fetch before attaching it to a scheduled import. [Connect external services](../gateway/gateway.md)
