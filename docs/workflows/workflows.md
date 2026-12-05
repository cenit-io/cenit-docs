---
sidebar_position: 1
description: Choose how to model, transform, trigger, and verify a Cenit integration.
---

# Build an integration

Decide what each run should produce before creating a flow. For example, one catalog fetch should store the latest supplier records, or one completed order should send one shipment request.

## Choose the flow by its output

| Goal | Flow | Verify |
| --- | --- | --- |
| Store records from an external API | [Import flow](./import_flows.md) | The target type contains records from the HTTP response. |
| Map a saved record into another schema | [Converter flow](./converter_flows.md) | The target fields match the expected values for one source record. |
| Send an external request built from a record | [Export flow](./export_flows.md) | The destination receives the intended payload. |
| Send an email when data matches a rule | [Notification flow](./notification_flows.md) | The test mailbox receives the intended message. |

## Define the input and trigger

Create or select the [document type](../data/document_types.md) that represents each stored record. Capture one realistic input and write down the expected output. Configure the [transformation](../transformations/transformations.md), then test it against that input.

Use a [hook](./hooks.md) to receive a payload an external service pushes to Cenit. Use a [data event](./data_events.md) when a record creation or change should start work. Use a [scheduler](./schedulers.md) when Cenit should fetch or synchronize on a time rule. Test the flow manually on a small selection before enabling unattended runs. [Configure a flow](./flows.md)

## Check the result

Use [Monitors → Tasks](../monitors/tasks.md) to find the run. Compare the stored record or destination response with the expected output. Include an input that should fail or produce no action so you can verify how the configuration handles it. [Troubleshoot an integration](../monitors/troubleshoot.md)
