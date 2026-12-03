---
description: Authenticate, query records, and submit workflow executions through Cenit API v3.
---

# API v3

Use API v3 to list and persist records, retrieve individual records, and call operations exposed by a resource. Use the backend URL, which is `http://localhost:3000` in the default Compose setup.

## Authenticate

Send `Authorization: Bearer <token>` with an access token issued for the intended tenant and operation. Set `CENIT_TOKEN` in your shell before running the examples. For the [local orders example](../basic_integration.md), `bash examples/orders-demo/run.sh token` issues a one-hour token scoped to reading the demo data type. Use a separate token with the appropriate scope for write or flow operations.

## Record endpoints

Use the namespace and data type API slugs. In the orders example they are `orders_demo` and `order`.

| Request | Operation |
| --- | --- |
| `GET /api/v3/{namespace}/{type}` | List accessible records. |
| `GET /api/v3/{namespace}/{type}/{id}` | Read one record. |
| `POST /api/v3/{namespace}/{type}` | Submit a record for creation. |
| `POST /api/v3/{namespace}/{type}/{id}` | Update an existing record. |
| `DELETE /api/v3/{namespace}/{type}/{id}` | Delete a record if permitted. |

```bash
CENIT_URL=http://localhost:3000
curl -fsS -G \
  -H "Authorization: Bearer ${CENIT_TOKEN:?Set CENIT_TOKEN first}" \
  --data-urlencode 'sku=MUG-BLUE' \
  "$CENIT_URL/api/v3/orders_demo/order"
```

The list response includes `items`, `count`, and `current_page`. For paginated requests the response includes `total_pages`. Pass page and limit as a JSON object in `X-Query-Options`. To submit JSON, set `Content-Type: application/json`. A validation failure can return HTTP 422. For resource types with asynchronous persistence, HTTP 202 returns an execution to track.

## Submit a flow

Call `POST /api/v3/setup/flow/{id}/digest` with a token allowed to run the flow. This example selects records by one order key. Use a flow configured for the intended selection and a test tenant.

```bash
curl -fsS -X POST \
  -H "Authorization: Bearer ${CENIT_TOKEN:?Set CENIT_TOKEN first}" \
  -H 'Content-Type: application/json' \
  --data '{"selector":{"order_key":"shopify:1042"}}' \
  "$CENIT_URL/api/v3/setup/flow/${CENIT_FLOW_ID:?Set CENIT_FLOW_ID first}/digest"
```

The API returns an execution receipt with an ID and status. Use the task ID from the receipt when it is present. Open [Monitors → Tasks](../monitors/tasks.md) to inspect completion, then verify the resulting record or external effect. If access is denied, check the active tenant, the token scope, and the user's permissions for the resource.
