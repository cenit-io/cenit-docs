---
sidebar_position: 1
---

# Workflow

## Current menu includes

- Flows
- Notification Flows
- Data Events
- Schedulers
- Hooks

## What workflow controls

- Execution orchestration for import, conversion, and export.
- Triggering strategy (event-driven or time-based).
- Operational execution boundaries for business processes.

## Execution model

- Flows define the processing pipeline.
- Data Events react to record lifecycle changes.
- Schedulers trigger execution based on time rules.
- Notification Flows handle communication-oriented scenarios.
- Hooks provide integration trigger points and callback handling.

## Start here

- [Flows](./flows.md)
- [Import Flows](./import_flows.md)
- [Converter Flows](./converter_flows.md)
- [Export Flows](./export_flows.md)
- [Data Events](./data_events.md)
- [Schedulers](./schedulers.md)
- [Notification Flows](./notification_flows.md)

## Design guidance

- Prefer explicit trigger design over ad-hoc manual runs.
- Keep flow purpose narrow and composable.
- Use monitors to validate execution behavior in production.
