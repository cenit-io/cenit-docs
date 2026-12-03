---
sidebar_position: 3
---

# Import Flows

## Core components

- Trigger: scheduler or event
- Connection + resource path
- Optional authorization override
- Parser transformation

## Execution outcome

- Source payloads are parsed into target data types.
- Records are persisted for downstream conversion/export stages.

## Design guidance

- Make import logic idempotent.
- Keep parser logic focused on ingestion normalization.
- Use system notifications and tasks for failure diagnosis.
