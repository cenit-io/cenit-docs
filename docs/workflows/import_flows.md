---
sidebar_position: 3
---

# Import Flows

Use an import flow when an external HTTP response should become records in Cenit. A supplier feed is a typical example. The connection chooses the host, the resource path chooses the operation, and the parser determines how the response becomes records.

## Import a supplier catalog

1. Define a destination document type that accepts the fields you need, such as `sku`, `name`, and `available_quantity`.
2. Set up a [connection](../gateway/connection.md) and a [resource path](../gateway/resource_paths.md) for the supplier's catalog endpoint. Configure authorization if it requires it.
3. Attach a compatible [parser](../transformations/parsers.md) and use a test response to check how it handles the body and validates the destination record.
4. Run once against a test endpoint. Open **Records** for the destination type and compare one item with the supplier's response.
5. Attach a [scheduler](./schedulers.md) if the supplier expects periodic polling.

Repeat the same test response before enabling the schedule. The result tells you whether your identifier and persistence rules update existing catalog rows or create extra rows.
