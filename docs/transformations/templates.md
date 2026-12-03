---
sidebar_position: 4
---

# Templates

A template renders a record as text for an [export flow](../workflows/export_flows.md) or another consumer. Configure the destination content type separately in the resource path.

A Liquid template exposes fields of its source record at the top level. For a record with `sku` set to `MUG-BLUE` and `quantity` set to `2`, this template renders the string `MUG-BLUE: 2`.

```liquid
{{ sku }}: {{ quantity }}
```

Liquid, Handlebars, and XSLT templates have distinct input conventions. Validate the rendered bytes with a representative record and include a sample with missing optional fields. When rendering JSON, ensure values are escaped with the serializer or filter supported by the selected template engine.

See [development compatibility](./transformations.md#development-compatibility) before upgrading flows that use Ruby, ERB, or Prawn templates.
