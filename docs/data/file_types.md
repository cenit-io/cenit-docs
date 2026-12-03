---
sidebar_position: 3
---

# File Types

A file type stores file payloads as records. Use it when an integration needs the original CSV, PDF, image, or archive. Choose a [document type](./document_types.md) when consumers need to filter business fields inside that file.

For example, store a supplier CSV as a file and associate it with the import that reads it. Store the extracted products in a separate document type with fields such as SKU and quantity.

## Verify a file type

In **Data → File Types**, open the type and its records. Upload a representative file using the actions available in your deployment. Check the recorded name and content type and retrieve the file to confirm its contents. If an attached flow consumes it, compare the task and output with the expected records.

Use [Storage](../monitors/storage.md) to investigate a missing attachment or inaccessible file after ingestion.
