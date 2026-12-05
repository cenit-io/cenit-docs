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

Use `limit=0` to return a count with an empty `items` array. Set `order` to a
field name, or prefix it with `-` for descending order. To get a record ID
from a synchronous write, send
`X-Template-Options: {"viewport":"{id name}"}`.

## Import records asynchronously

Use a Bearer token from an application in the target tenant. Grant `digest` on
Data Type, `create` on the target records, and `read` on the Data Type and its
records to poll results.

```bash
curl -fsS -i -X POST \
  -H "Authorization: Bearer $CENIT_TOKEN" \
  -H 'Content-Type: application/json' \
  -H 'Idempotency-Key: contacts-import-2026-12-03-01' \
  --data '{"records":[{"name":"Ana"},{},{"name":"Luis"}]}' \
  "$CENIT_URL/api/v3/setup/data_type/$CONTACT_DATA_TYPE_ID/digest/ingest"
```

Use a **JSON Data Type** as the destination for both JSON and XML submissions.
This example uses a Contacts JSON Data Type with a required `name`. A JSON request
accepts up to 500 record objects. To import one XML document, send
`Content-Type: application/xml` and `--data-binary @contact.xml` with a new
idempotency key. For this type, the document is
`<Contacts><name>Ana</name></Contacts>`. The document must match the Data Type
schema and omit any DTD. Both formats have a 5 MiB request limit.

A `202` acknowledges the request. Use the relative URL from the `Location`
header as `RESULT_PATH` and poll it with the same application's token.

```bash
curl -fsS -H "Authorization: Bearer $CENIT_TOKEN" "$CENIT_URL$RESULT_PATH"
```

While the status is `pending` or `running`, poll again after a delay.
`completed` means all records succeeded. `completed_with_errors` includes
per-record validation errors. `failed` means the job stopped, with any confirmed
results still available. `needs_review` means a worker interruption left a
record's write outcome uncertain. Inspect that record before resubmitting it.

Results use zero-based input positions and include the ID for each successful
record. For the example above, fix the record at position 1 and submit that
record with a new key. After a timeout, repeat the original request with exactly
the same body, content type, and key to retrieve its receipt. Reusing the key
for different content returns `409`. Receipts and keys expire 30 days after
completion.

## Upload and download a file

Use the ID of a File Data Type in the route. Your application needs digest access
on File Data Type and create or read permission on the file records.

```bash
curl -fsS -H "Authorization: Bearer $CENIT_TOKEN" \
  -F 'file=@sample.csv;type=text/csv' \
  "$CENIT_URL/api/v3/setup/data_type/$FILE_TYPE_ID/digest/upload"
```

The upload also accepts raw bytes with `--data-binary @sample.csv`. Send the
media type in `Content-Type` and a filename in
`X-Digest-Options: {"filename":"sample.csv"}`.

Use the returned file ID to download the bytes. The response includes the stored
media type and the attachment filename.

```bash
curl -fsS -G -H "Authorization: Bearer $CENIT_TOKEN" \
  --data-urlencode "id=$FILE_ID" -o downloaded.csv \
  "$CENIT_URL/api/v3/setup/data_type/$FILE_TYPE_ID/digest/download"
```

## Manage an integration token

Give each integration a dedicated, scoped OAuth grant in its tenant. In the UI,
open the grant's **Tokens** action to issue, rotate, or revoke a token. An
administrator can also issue a token by API using a credential with digest and
update permissions on that grant.

```bash
curl -fsS -X POST -H "Authorization: Bearer $CENIT_ADMIN_TOKEN" \
  -H 'Content-Type: application/json' --data '{"note":"Order importer"}' \
  "$CENIT_URL/api/v3/cenit/oauth_access_grant/$GRANT_ID/digest/token"
```

Store the returned `access_token` immediately. It is shown once. The default
lifetime is 30 days. Set `token_span` to a positive number of seconds, up to 365 days, to select
another lifetime. Use `GET .../digest/tokens` to list IDs and expiration dates.
For immediate replacement, include `rotates_id` in the issuance request.
Cenit revokes the old token before returning the replacement. Queued and running
ingestions check the token that submitted them and can stop if it is revoked.

For a planned cutover, issue a separate token without `rotates_id`. Install it
and verify that it can perform the integration's operations. Let ingestions
submitted with the previous token reach a terminal state, then revoke it with
`DELETE .../digest/token?id=TOKEN_ID`. Use a separate administrator credential
to manage the integration's tokens.

## Transfer collections and retry tasks

- Export a readable collection with `GET /api/v3/setup/collection/{id}/digest/export`.
  Submit the exported JSON to `POST /api/v3/setup/collection/import` in the
  destination tenant. Inspect the review before applying the package with
  `POST /api/v3/setup/pull_import/{task_id}/digest/pull`.
- For a catalog package, call
  `POST /api/v3/setup/cross_shared_collection/{id}/digest/pull` with
  `{"pull_parameters":{}}` or the required installation parameters. Review the
  task, then apply it with `POST /api/v3/setup/shared_collection_pull/{task_id}/digest/pull`.
- To retry a task that supports retries, use
  `POST /api/v3/setup/task/{id}/digest/retry` and follow the returned execution
  receipt. A `409` indicates that Cenit cannot retry the task in its current
  state. For ingestion, recover by confirmed record outcome.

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
