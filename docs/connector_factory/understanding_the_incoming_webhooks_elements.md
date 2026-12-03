---
sidebar_position: 6
---

# Understanding Incoming Webhook Elements

## Core elements

- Application base URL and action routes
- `action_hook` algorithm
- `action_check_hook` validation algorithm
- URL parameters such as `resource_type` and `action_type`

## Processing model

1. Source platform sends webhook request.
2. Application action resolves route parameters.
3. Validation logic checks request expectations.
4. Processing logic saves or imports resource data.

## Key implementation decision

- `save`: use when full record data arrives in event payload.
- `import`: use when only record identifiers or partial data arrive.
