---
sidebar_position: 2
---

# Flows

A flow selects input, runs its assigned transformation, and may call an external endpoint. Give it a namespace, a name, a transformation, and the event or selection criteria appropriate to its input.

| Flow | Choose it when |
| --- | --- |
| [Import](./import_flows.md) | An HTTP response should become records in Cenit. |
| [Conversion](./converter_flows.md) | Records should be mapped from one data type to another. |
| [Export](./export_flows.md) | Records should be rendered and sent to an external API. |

## Validate before automating

1. Select a small set of records or a test endpoint. Confirm the data type and the selection mode, such as event source, filter, or evaluator.
2. For HTTP operations, review the [connection](../gateway/connection.md), [resource path](../gateway/resource_paths.md), and authorization. A connection role can select the connections to use.
3. Enable the flow and run it once, then check the [task](../monitors/tasks.md) and the actual output.
4. Attach a [data event](./data_events.md) or [scheduler](./schedulers.md) once the manual run produces the expected outcome.

Use [API v3](../gateway/api_v3.md#submit-a-flow) to submit a flow programmatically.
