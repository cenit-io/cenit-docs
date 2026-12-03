---
sidebar_position: 2
---

# Connections

A connection holds an external service's base URL and any shared request settings. Reuse one connection across operations that use the same host and credentials.

## Configure a supplier connection

1. In **Gateway → Connections**, create a connection for your tenant. Give it a namespace and name that identify the supplier.
2. Set the base URL from the supplier's contract. For example, use `https://supplier.example` as the host for a catalog integration.
3. Add shared headers or parameters and attach the required authorization where supported. Keep credentials in the corresponding authorization resource.
4. Use the connection with the supplier [resource path](./resource_paths.md) in a test flow and verify the resolved URL and HTTP response.

Use a separate connection for the same supplier's sandbox if it has a different host or credentials. A connection role can select the connections a flow can use.
