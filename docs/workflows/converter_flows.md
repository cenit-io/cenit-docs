---
sidebar_position: 4
---

# Converter Flows

Use a converter flow when records already exist in Cenit and consumers need a different schema. For example, map a source order's `line_items[0].quantity` to a normalized order's `quantity`.

1. Choose source and destination [document types](../data/document_types.md).
2. Create a compatible [converter](../transformations/converters.md) and test it with one representative source record.
3. Assign the converter to a [flow](./flows.md) and constrain the source selection to the record you want to test.
4. Run the flow and compare the destination record with the mapping you intended.
5. Attach a [data event](./data_events.md) when future changes should trigger the same mapping.

The [orders tutorial](../basic_integration.md) demonstrates three converters that share one destination type.
