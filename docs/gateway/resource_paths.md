---
sidebar_position: 3
---

# Resource Paths

## What a resource path contains

- HTTP method
- Path template
- Query/header/body parameter definitions

## How resource paths are used

- Select a connection for base URL and shared transport settings.
- Select a resource path for operation details.
- Use both in flow execution for outbound requests.

## Design guidance

- Keep one resource path per API operation.
- Use clear naming tied to API intent (for example `list_contacts`, `create_order`).
- Validate expected request/response contracts against API specs.

## Related pages

- [Connections](./connection.md)
- [API Specs](./api_specs.md)
