---
sidebar_position: 7
---

# Schedulers

## Scheduler model

- Activation state
- Start time
- Repeat pattern
- Optional end time

## Typical use cases

- Periodic imports
- Batch synchronization windows
- Time-bound automation campaigns

## Design guidance

- Use UTC-aware time planning for cross-region workloads.
- Validate recurrence rules against expected execution volume.
- Disable schedulers explicitly when pausing integrations.
