---
sidebar_position: 4
---

# Converter Flows

## Core components

- Trigger: usually data events
- Converter transformation
- Source and target data types

## Execution outcome

- Target-shape records are created in Cenit for downstream export or processing.

## Design guidance

- Keep mapping rules explicit and testable.
- Avoid embedding transport concerns in converter logic.
- Ensure target model supports downstream API contract needs.
