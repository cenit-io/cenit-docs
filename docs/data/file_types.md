---
sidebar_position: 3
---

# File Types

## When to use file types

- Non-JSON payloads
- Attachments (images, PDFs, archives)
- File validation and lifecycle management workflows

## Core behavior

- Files are stored as records.
- Optional schema/validation rules can be applied.
- File records can be processed by workflows like any other data resource.

## Design guidance

- Keep file metadata and business metadata explicitly separated.
- Validate file type and size where ingestion is external-facing.
- Use monitors to track failed file-processing tasks.

## Related pages

- [Document Types](./document_types.md)
- [Workflow](../workflows/workflows.md)
