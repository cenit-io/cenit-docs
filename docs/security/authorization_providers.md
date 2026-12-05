---
sidebar_position: 5
---

# Authorization Providers

A provider defines the external authorization contract. Use the endpoint and token settings issued by the service that owns the API.

| Field | What to enter |
| --- | --- |
| Authorization endpoint | The service URL that handles authorization requests. |
| Token endpoint and method | The URL and HTTP method the service expects for token exchange. |
| Response type | The response type required by the service's grant. |
| Scope separator | The separator the service uses when it accepts a list of scopes. |
| Refresh strategy | The behavior that matches how the provider issues and refreshes tokens. |

Create an [authorization client](./authorization_clients.md) once the provider settings match the external service's documentation.
