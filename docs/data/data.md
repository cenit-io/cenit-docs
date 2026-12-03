---
sidebar_position: 1
---

# Data

## Current menu includes

- Document Types
- File Types

## Conceptual role

- Document Types represent structured business records.
- File Types represent binary/file-backed payloads.

These types are the contract used by workflows, transformations, and compute logic.

## Related pages

- [Document Types](./document_types.md)
- [File Types](./file_types.md)

## Design guidance

- Model stable business entities as document types.
- Keep source and destination models separated when schemas diverge.
- Use file types for payloads that are not naturally JSON records.
