---
description: Understand how Cenit separates integration configuration, records, and execution.
---

import OrdersPipeline from '@site/src/components/OrdersPipeline';

# How Cenit runs an integration

A tenant is the working boundary for an integration. Its configuration defines the schemas, trigger rules, transformations, and external connections that its flows use. When you investigate a run, open the tenant that owns the flow and its records.

## From input to result

<OrdersPipeline />

In the orders tutorial, each incoming format has its own schema. That lets one source change without forcing every downstream consumer to adopt its new field names. The Liquid flows map the different source fields into one `Order` type. API v3 clients query that destination type by its API slug. [Orders tutorial](./basic_integration.md)

| Resource | Decision it expresses |
| --- | --- |
| Document type | Which fields and validation rules a stored record uses. |
| Flow | Which input to select, which transformation to run, and whether to call an external endpoint. |
| Data event or scheduler | When Cenit runs the flow. |
| Connection and resource path | Which external host and operation to call. |
| Authorization | Which credentials or access rules apply. |
| Task | How to inspect the execution state and attempts. |

## From submission to completion

The UI and API configure or submit the work. For asynchronous flows, the worker consumes queued work through RabbitMQ and updates its task state. In the local Compose stack, MongoDB holds durable application data and Redis supports runtime coordination, including delayed work.

Use the receipt for an API-triggered flow to find the run in **Monitors → Tasks**. Completion tells you the run finished. A read of the destination record or a check in the external system tells you whether it produced the outcome you expected. [Troubleshoot an integration](./monitors/troubleshoot.md)
