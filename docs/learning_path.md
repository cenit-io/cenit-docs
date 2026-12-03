---
sidebar_position: 2
description: Choose a Cenit integration pattern based on the input, trigger, and result.
---

# Integration use cases

Choose the row that matches how your integration starts and what it needs to produce.

| Goal | Start with | Confirm the result |
| --- | --- | --- |
| Normalize orders from different platforms | Separate source types, one destination type, and a converter flow per source. [Orders tutorial](./basic_integration.md) | One SKU filter returns all three source orders. |
| Pull a supplier catalog on a schedule | An import flow with a connection, a resource path, and a scheduler. [Import flows](./workflows/import_flows.md), [schedulers](./workflows/schedulers.md) | A scheduled run persists the catalog records you expect. |
| Receive a supplier callback | A hook channel bound to a source type. [Receive an HTTP callback](./workflows/hooks.md) | A sample POST is accepted and the record appears in the channel's data type. |
| Send a customer record when it reaches a specific state | A data event and an export flow. [Data events](./workflows/data_events.md), [export flows](./workflows/export_flows.md) | A matching record reaches the destination and a nonmatching edit produces no request. |
| Send a message when a record needs attention | A notification flow with a data event, transformation, and email channel. [Notification flows](./workflows/notification_flows.md) | A test mailbox receives the intended subject and body. |
| Share a working integration with another tenant | A collection with the resources the flow depends on. [Collections](./integrations/collections.md), [shared collections](./integrations/shared_collections.md) | The destination tenant runs the flow using its own credentials. |

If you are choosing between a scheduled import and an event-driven export, start with the [platform model](./platform_model.md) and identify which system owns the state change.
