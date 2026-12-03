---
sidebar_position: 3
---

# Build Cenit from source

Use this setup to change Cenit itself. The audited backend uses Rails 7.1. For local Ruby tooling, use the version in the checkout’s `.ruby-version`. The development Compose override builds the backend and UI from local checkouts.

## Start a development stack

From the backend checkout, clone the UI into a sibling directory if you do not already have it there:

```bash
git clone https://github.com/cenit-io/ui.git ../ui
scripts/compose-dev.sh up -d --wait --wait-timeout 300
scripts/compose-dev.sh ps
```

Set `CENIT_UI_CONTEXT` if the UI checkout is elsewhere. After startup, open [http://localhost:3002](http://localhost:3002).

## Enable UI live reload

Stop the development stack's nginx UI service first if it is using port 3002, then start the Vite service:

```bash
scripts/compose-dev.sh stop ui
scripts/compose-dev.sh --profile dev up -d mongo_server redis rabbitmq server ui_dev
```

Use compatible revisions of the backend and UI. For the worker setup used by isolated Ruby execution, see [isolated Ruby](../compute/isolated_ruby.md). For image-only evaluation, see the [Docker Compose quickstart](./installation.md).
