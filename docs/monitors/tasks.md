---
sidebar_position: 4
---

# Tasks

Open **Monitors → Tasks** in the tenant that owns the flow. Each task records execution state, progress, and attempts. Find the task by its description, timestamp, or the task ID returned by [API v3](../gateway/api_v3.md#submit-a-flow).

| Status | What to check |
| --- | --- |
| `pending` | Check that the flow is active and the worker is consuming jobs. |
| `running`, `retrying` | Review recent progress and [system notifications](./system_notifications.md). |
| `completed` | Verify the destination record or the external result. |
| `failed`, `broken` | Read the recorded error and verify any external effects before retrying. |
| `paused`, `unscheduled` | Check lifecycle actions or the associated scheduler. |

For an outbound request whose result is uncertain, reconcile with the destination before running it again. Keep the original business identifier or idempotency key when retrying.
