---
sidebar_position: 1
description: Start the published Cenit API and UI images locally, sign in, and verify the stack.
---

# Run Cenit with Docker Compose

The [Cenit backend repository](https://github.com/cenit-io/cenit) provides a Compose stack for local evaluation. It runs the Cenit API and UI alongside MongoDB 7, Redis 7, and RabbitMQ. You need Git, Docker with Compose v2, and `curl` for the smoke check.

## Start and verify the stack

Run these commands in a terminal:

```bash
git clone https://github.com/cenit-io/cenit.git
cd cenit
docker compose up -d --wait --wait-timeout 300
scripts/smoke/compose_stack.sh
```

| Service | Local URL |
| --- | --- |
| Cenit UI | [http://localhost:3002](http://localhost:3002) |
| Backend and API | [http://localhost:3000](http://localhost:3000) |
| RabbitMQ management | [http://localhost:15672](http://localhost:15672) |

On a fresh evaluation database, sign in as `support@cenit.io` with password `password`. Run this stack on a trusted local machine. Its Compose defaults also publish the database and broker ports and use evaluation credentials.

## Images and updates

The stack uses the published `ghcr.io/cenit-io/cenit:latest` and `ghcr.io/cenit-io/ui:latest` images by default. Set `CENIT_SERVER_IMAGE` and `CENIT_UI_IMAGE` to select compatible tags. Use matching published `develop` images for a development evaluation, or pin the two image tags for a reproducible setup.

## Check startup failures

```bash
docker compose ps -a
docker compose logs --tail=150 server mongo_server redis rabbitmq ui
```

If a local port is occupied, stop the conflicting service or change the host ports in your local Compose configuration. Start with the backend logs if the UI stays unavailable while the backend health check is still pending. If MongoDB reports `exec format error`, inspect the local image and its entrypoint for your Docker host before retrying. The API and UI wait for MongoDB to become healthy.

Run `docker compose stop` to stop the stack and keep its local data. See [contributor setup](./alternative.md) if you need to build the UI and backend from source.
