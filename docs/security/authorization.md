---
sidebar_position: 2
---

# Authorization with OAuth 2.0

Use this workflow when Cenit calls a service that issues OAuth 2.0 tokens. Register the application with that service and use its published grant type, redirect rules, and scopes.

1. Create an [authorization provider](./authorization_providers.md) with the service's authorization and token endpoints.
2. Create an [authorization client](./authorization_clients.md) for the registered application using that provider.
3. Create an [authorization definition](./authorization_definition.md) that uses the client and the scopes required by the flow.
4. Attach the authorization to the connection or flow that makes the request. Complete the provider's authorization step where required.
5. Test one intended operation using the target tenant. Check the provider response and the Cenit task before enabling a trigger.

If the request fails, distinguish a provider rejecting the token from Cenit rejecting the incoming call that submitted the flow. [Troubleshoot an integration](../monitors/troubleshoot.md)
