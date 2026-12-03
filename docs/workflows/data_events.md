---
sidebar_position: 6
---

# Data Events

## Event model

- Data type scope
- Lifecycle trigger conditions
- Optional evaluator logic for advanced conditions

## Typical use cases

- Trigger conversion when source records are created or updated.
- Trigger export when target records become ready.

## Design guidance

- Keep trigger conditions explicit.
- Use evaluator algorithms only for genuinely complex conditions.
- Avoid overly broad events that create noisy execution churn.
