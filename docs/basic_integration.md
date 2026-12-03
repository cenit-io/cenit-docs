---
sidebar_position: 3
description: Load Shopify, Amazon, and EDI samples, then query orders normalized by Cenit.
---

import OrdersPipeline from '@site/src/components/OrdersPipeline';

# Normalize orders from three sources

A fulfillment team needs one answer to a question shared by three systems. How many units of the blue mug did customers order? In this tutorial you load a Shopify order, an Amazon order, and an EDI X12 850 purchase order. Cenit converts them into a shared order format so you can answer that question with one API call.

## How the integration works

<OrdersPipeline />

Each source uses a separate document type because its incoming fields differ. Three Liquid converters map those fields to the same destination type. Each output record keeps a source-specific order ID, a source label, a SKU, and a quantity. The example gives each order one line item.

## Run the example

### 1. Start a local instance

You need Docker with Compose v2, Git, Bash, `curl`, and `jq`. The tutorial uses sample files and local development images. It needs no Shopify, Amazon, or EDI service account.

Use a free set of local ports. If you already have Cenit running on the default ports, stop that stack before starting this separate demo. See [startup diagnostics](./installation/installation.md#check-startup-failures) if a service stays unhealthy.

From a directory where you keep source checkouts, run:

```bash
git clone --branch develop https://github.com/cenit-io/cenit.git cenit-orders-demo
cd cenit-orders-demo
git checkout --detach bb9792eb850d6e9c06eccb37020f39ad6743f0cc

export COMPOSE_PROJECT_NAME=cenit-orders-demo
export CENIT_SERVER_IMAGE=ghcr.io/cenit-io/cenit:develop
export CENIT_UI_IMAGE=ghcr.io/cenit-io/ui:develop
docker compose up -d --wait --wait-timeout 300
```

The checkout pins the loader and fixtures. The `develop` image tags move as the project publishes updates. If you use custom images or ports, keep the same Compose environment throughout the tutorial.

### 2. Load the samples

```bash
bash examples/orders-demo/run.sh load
```

The loader submits Shopify and Amazon JSON through API v3. It parses the wholesale X12 payload into a document record, then runs one converter flow per source. Look for three completed normalization runs. A repeat load checks the existing normalized records before reprocessing them.

### 3. Verify the normalized orders

```bash
bash examples/orders-demo/run.sh verify
```

The verifier queries the orders API for `MUG-BLUE`. It prints the matching records and checks their IDs and quantities. Its output includes `"order_count": 3` and `"units_to_fulfill": 29`.

| Source | Order ID | Units |
| --- | --- | ---: |
| Amazon | `111-0000100-0000143` | 3 |
| Wholesale EDI | `PO-2084` | 24 |
| Shopify | `1042` | 2 |

To see the records in the UI, sign in at [http://localhost:3002](http://localhost:3002) as `support@cenit.io` with password `password` on a fresh database. Under **Data → Document Types**, open **Records** for **OrdersDemo / Order**. Go to **Monitors → Tasks** to inspect a normalization run. If the API result differs, check the tasks before loading again. [Troubleshoot an integration](./monitors/troubleshoot.md)

### 4. Read the API response

The demo issues a one-hour read token for the orders data type. Run the query in the same shell and Compose project:

```bash
CENIT_TOKEN="$(bash examples/orders-demo/run.sh token)"
curl -fsS -G \
  -H "Authorization: Bearer $CENIT_TOKEN" \
  --data-urlencode 'sku=MUG-BLUE' \
  http://localhost:3000/api/v3/orders_demo/order
unset CENIT_TOKEN
```

See the [API v3 reference](./gateway/api_v3.md) for filtering, pagination, and response fields.

## Stop the demo

Run `docker compose stop` from the same shell. Compose stops the services and retains the sample records and configuration in its volumes.

## Inspect the source fixtures

Compare the paths and field names in the three source records with the common API response. The fixture files and mappings are in the [pinned orders example](https://github.com/cenit-io/cenit/tree/bb9792eb850d6e9c06eccb37020f39ad6743f0cc/examples/orders-demo).
