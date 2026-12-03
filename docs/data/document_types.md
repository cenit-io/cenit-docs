---
sidebar_position: 2
---

# Document types

Document types define structured records using JSON Schema. Workflows and transformations use the schema as a contract, and API v3 exposes records through the type's API slug.

## Define a document type

In **Data → Document Types**, create a type with a namespace, a name, and a schema. For an order summary, a minimal schema could be:

```json
{
  "type": "object",
  "required": ["sku", "quantity"],
  "properties": {
    "sku": { "type": "string" },
    "quantity": { "type": "integer", "minimum": 1 }
  }
}
```

Save the type and open **Records** to verify that a sample such as `{"sku":"MUG-BLUE","quantity":2}` passes validation. Use a stable source identifier when your synchronization process needs to identify the same business record on repeated delivery. Check the API slugs exposed by the saved namespace and type before forming an API URL.

See [API v3](../gateway/api_v3.md) for record operations and [converters](../transformations/converters.md) for mapping between schemas.
