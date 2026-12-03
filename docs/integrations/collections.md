---
sidebar_position: 2
---

# Collections

Group the resources that a working integration depends on in one collection. For a scheduled catalog import, include the data type, flow, parser, scheduler, connection, and resource path. Check whether authorization and tenant-specific settings require separate configuration when installing the collection.

## Verify a collection before sharing

1. Run the integration in the source tenant. Record the input and expected output.
2. Include the required resources and review their dependencies. Document the values the destination tenant needs to supply.
3. Install the collection in a test tenant and configure its own endpoint and credentials.
4. Repeat the same example run. Compare its result with the source tenant and resolve missing dependencies before sharing.

See [Shared Collections](./shared_collections.md) for distributing a versioned collection between tenants.
