---
sidebar_position: 3
description: Follow a sample integration that turns Shopify, Amazon, and EDI inputs into one Orders API.
---

# Normalize orders from three sources

A Shopify order event, an Amazon order response, and an EDI X12 850 purchase order can share one Cenit `Order` data type. This development example uses sample files and runs against the local API.

## How the integration works

| Stage | Cenit resource | Result |
| --- | --- | --- |
| Ingest | Source document types and EDI parsing | Shopify and Amazon JSON enter through API v3. Cenit parses the X12 purchase order into a wholesale record. |
| Normalize | Three Liquid converters and their flows | Each flow maps its input to an order key, source, source order ID, SKU, and quantity. |
| Query | API v3 for the common `Order` data type | One SKU filter finds the three matching orders. |

## Run the example

Use a Cenit source checkout that includes `examples/orders-demo`. The example requires Docker Compose, `curl`, and `jq`. From the Cenit backend checkout, start the stack with the published development images and run the loader in the same shell. An existing stack must release the default host ports first.

```bash
export COMPOSE_PROJECT_NAME=cenit-orders-demo
export CENIT_SERVER_IMAGE=ghcr.io/cenit-io/cenit:develop
export CENIT_UI_IMAGE=ghcr.io/cenit-io/ui:develop
docker compose up -d --wait --wait-timeout 300
bash examples/orders-demo/run.sh load
bash examples/orders-demo/run.sh verify
```

For `MUG-BLUE`, the verifier expects three orders and **29 units**: Shopify contributes 2, Amazon contributes 3, and the wholesale order contributes 24. View the output in **Data → Document Types → OrdersDemo / Order → Records**, and find the normalization runs under **Monitors → Tasks**.

Run `docker compose stop` from the same shell to stop the demo and keep its sample records.

The [API v3 reference](./gateway/api_v3.md) shows the query directly. The [workflow guide](./workflows/flows.md) shows how to design your own import, conversion, or export flow.
