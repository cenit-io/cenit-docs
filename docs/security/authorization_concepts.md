---
sidebar_position: 6
---

# Authorization Concepts

A provider defines how an external service issues tokens. A client identifies the registered application at that provider. An authorization ties the client and scopes to an integration that calls the service. Keep these resources distinct so the same provider definition can serve multiple applications with different credentials and access.

A token lets a caller perform the operations granted by its scope, subject to the account's own permissions. For example, issue a read token for a consumer that queries orders. Give a flow submission client access to its own operation separately. [Cenit API v3 authentication](../gateway/api_v3.md#authenticate)
