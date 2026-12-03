---
sidebar_position: 3
---

# Converters

A converter reads a record from a source data type and maps it to a destination data type. The destination schema defines fields and validation. See [converter flows](../workflows/converter_flows.md) to automate the mapping.

## Liquid conversion example

Set an input type that contains a numeric `quantity` field and a destination type that accepts `units`. Enter this code in a Liquid converter:

```liquid
{ "units": {{ source.quantity }} }
```

A source record with quantity `2` produces a record with units `2`. Test the mapping with a valid record and with data that violates the destination schema before attaching it to an event.

Other variants include Mapping, Handlebars, and XSLT converters. For Ruby on the development branch, see [isolated Ruby](../compute/isolated_ruby.md).
