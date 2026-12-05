---
sidebar_position: 3
---

# System Notifications

Notifications record events such as runtime warnings and integration failures. Open the affected tenant and match the notification time and message to the flow and [task](./tasks.md). Read any relevant attachment to understand which stage failed.

For an external request failure, compare the recorded status and response with the expected behavior of the destination. If the destination processed the request before the error surfaced, reconcile its state before retrying. [Verify a retry](./troubleshoot.md#verify-a-retry)
