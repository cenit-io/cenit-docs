---
sidebar_position: 1
---

# Data

Choose a data type based on what a consumer needs from the stored record.

| If the consumer needs to | Use |
| --- | --- |
| Query fields such as order ID, SKU, or quantity | A [document type](./document_types.md) with a JSON Schema. |
| Retrieve a file or retain its original bytes | A [file type](./file_types.md) for the stored payload. |
| Retain an incoming file and query its contents | A file type for the input and a document type for extracted records. |

Give each source its own type when its payload has a distinct format or contract. Map into a shared destination type when downstream users need one shape for querying. [Orders tutorial](../basic_integration.md)
