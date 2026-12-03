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

### List responses

The response from the [orders tutorial](../basic_integration.md) includes the following fields. The example shows a single element from `items`.

```json
{
  "count": 3,
  "current_page": 1,
  "items": [
    {
      "order_key": "shopify:1042",
      "source": "shopify",
      "source_order_id": "1042",
      "sku": "MUG-BLUE",
      "quantity": 2
    }
  ]
}
```

A paginated response also includes `total_pages`. Read subsequent pages when the result spans more than one page.

### Request headers

| Header | Value and purpose |
| --- | --- |
| `Authorization` | `Bearer <token>` for a tenant and operation. |
| `Content-Type` | `application/json` when sending a JSON body. |
| `X-Query-Selector` | Optional JSON object to filter list results, such as `{"sku":"MUG-BLUE"}`. |
| `X-Query-Options` | Optional JSON object with pagination settings, such as `{"page":1,"limit":10}`. |

For a concrete list request with options, run:

```bash
curl -fsS \
  -H "Authorization: Bearer ${CENIT_TOKEN:?Set CENIT_TOKEN first}" \
  -H 'X-Query-Selector: {"sku":"MUG-BLUE"}' \
  -H 'X-Query-Options: {"page":1,"limit":10}' \
  "$CENIT_URL/api/v3/orders_demo/order"
```

## Submit a flow

Call `POST /api/v3/setup/flow/{id}/digest` with a token allowed to run the flow. This example selects records by one order key. Use a flow configured for the intended selection and a test tenant.

```bash
curl -fsS -X POST \
  -H "Authorization: Bearer ${CENIT_TOKEN:?Set CENIT_TOKEN first}" \
  -H 'Content-Type: application/json' \
  --data '{"selector":{"order_key":"shopify:1042"}}' \
  "$CENIT_URL/api/v3/setup/flow/${CENIT_FLOW_ID:?Set CENIT_FLOW_ID first}/digest"
```

The API returns an execution receipt with an ID and status. If the receipt includes a task ID, use it in [Monitors → Tasks](../monitors/tasks.md) to inspect completion. Verify the resulting record or external effect before reporting success.

## Status codes

Read the response body along with the status. Cenit can return additional error fields that identify the requested action or model.

| HTTP status | Meaning | What to check |
| --- | --- | --- |
| `200` | A synchronous request returned successfully. | Check the returned records or the execution receipt. |
| `202` | A resource accepted asynchronous persistence. | Track the returned execution before depending on the record. |
| `401` | Authorization rejected the credential, for example an invalid or expired Bearer token. | Obtain a valid token for the same tenant. |
| `403` | The user or token lacks permission for the request. | Check `error` for `forbidden` or `insufficient_scope`. Confirm the tenant, role, and granted operation. |
| `404` | Cenit could not resolve the requested model or item. | Verify the API slugs and record ID in the active tenant. |
| `422` | A submitted record failed validation. | Inspect the returned errors and compare the payload with the data type schema. |
