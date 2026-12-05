---
description: Diagnose unhealthy services, denied requests, stalled tasks, and missing integration output.
---

# Troubleshoot an integration

Start with the tenant, the flow name, the time of the attempt, and any returned task ID. Use those details to match the request to its execution and result.

| Symptom | First check | Evidence to collect |
| --- | --- | --- |
| The UI or API is unreachable | Check the Compose services and published ports. [Check startup failures](../installation/installation.md#check-startup-failures) | Service health and logs for the first unhealthy dependency. |
| The API returns 401 or 403 | Check the token, its tenant and scope, and the user's permissions. [API status codes](../gateway/api_v3.md#status-codes) | HTTP status, error code, requested operation, and tenant. |
| A run stays `pending` | Check whether the worker is consuming jobs and whether the intended trigger and flow are active. [Task states](./tasks.md) | Task ID, attempt count, and worker or broker health. |
| A run reports `failed` or `broken` | Open the task and look for a matching system notification. [System notifications](./system_notifications.md) | Error message, affected record ID, and relevant response details. |
| A run completes but output is missing | Compare its source selection, target data type, and destination with the expected values. [Flow configuration](../workflows/flows.md) | Matching source IDs and the expected destination record or external ID. |

## Verify a retry

For an outbound request with an uncertain result, look up its original business identifier in the destination before retrying. If the destination supports an idempotency key, reuse the key for the same operation. After retrying, check both the task state and the destination result. Record the IDs and timestamps so another operator can trace the same run.
