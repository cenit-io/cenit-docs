---
sidebar_position: 5
---

# Export Flows

## Core components

- Trigger: usually data events
- Connection + resource path
- Optional authorization override
- Template transformation
- Optional response-processing transformation

## Execution outcome

- Outbound payloads are rendered and submitted to destination APIs.

## Design guidance

- Separate rendering logic from transport configuration.
- Handle response reconciliation when destination mutates payloads.
- Track failed exports in monitors and retry safely.
