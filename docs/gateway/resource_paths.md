---
sidebar_position: 3
---

# Resource Paths

A resource path defines an HTTP operation relative to a [connection](./connection.md). For a supplier catalog, configure a path such as `/api/catalog` with method `GET`. With connection URL `https://supplier.example`, the flow calls `https://supplier.example/api/catalog`. Substitute a reachable supplier endpoint before running the flow.

Use query parameters for operation-specific filters and headers for settings such as `Accept: application/json`. For an operation that sends data, the export flow renders its body with a [template](../transformations/templates.md).

Run a single test request and check the method, resolved path, returned status, and payload. Use that payload as a fixture for the [import flow](../workflows/import_flows.md) or the response transformation.
