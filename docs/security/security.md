---
sidebar_position: 1
---

# Security

Cenit participates in two different authorization paths. Identify who calls whom before creating credentials.

| Request direction | Where to start |
| --- | --- |
| An application calls Cenit API v3 | Give the caller a token with access to the tenant and intended operation. [API v3 authentication](../gateway/api_v3.md#authenticate) |
| A Cenit flow calls an external OAuth API | Configure the provider, client, and authorization for the external service. [Authorization with OAuth 2.0](./authorization.md) |

For inbound API requests, the user's permissions and the access token's scope both matter. For outbound requests, the external provider decides which operations its token can perform. [Authorization concepts](./authorization_concepts.md)
