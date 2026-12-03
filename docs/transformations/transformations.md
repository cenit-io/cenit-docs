---
sidebar_position: 1
---

# Transformations

Choose a transformation based on its input and the output the flow needs.

| Transformation | Input | Output |
| --- | --- | --- |
| [Parser](./parsers.md) | An input payload | Records in a destination data type |
| [Converter](./converters.md) | A Cenit record | A record in a different data type |
| [Template](./templates.md) | A Cenit record | A formatted payload for an external endpoint |
| [Updater](./updaters.md) | An existing Cenit record | Changes to that record |

Liquid, Handlebars, and XSLT are available for supported conversion or rendering variants, and Mapping Converter can map fields between types. Each variant has its own input contract.

## Development compatibility

The development branch removes the older in-process Ruby parser, updater, and template implementations, including ERB and Prawn templates. Review stored transformations before changing branches or images. Use [isolated Ruby](../compute/isolated_ruby.md) for a Ruby converter on a deployment configured to execute it. For script-free ingestion, use the data type's built-in parsing path when the payload matches its schema.
