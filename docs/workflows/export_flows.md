---
sidebar_position: 5
---

# Export Flows

Use an export flow to send a payload constructed from Cenit records. For example, send an order that is ready to fulfill to an external shipment endpoint.

1. Build a [template](../transformations/templates.md) and render it for one source record. Check that the payload matches the receiver's field names and types.
2. Set the [connection and resource path](../gateway/gateway.md), including the correct method, content type, and authorization.
3. Select one source record and run the flow against a test destination. Compare the recorded HTTP response with the effect seen at the receiver.
4. Attach a [data event](./data_events.md) or a [scheduler](./schedulers.md) once you have verified the request. If the flow processes a response, verify that output as a separate step.

Keep a business identifier from the source record in the payload. If a request times out, it can help you reconcile the result at the destination before attempting a retry. [Verify a retry](../monitors/troubleshoot.md#verify-a-retry)
