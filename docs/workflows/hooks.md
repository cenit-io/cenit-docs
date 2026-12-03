---
description: Receive an external HTTP callback and verify the record created by its hook channel.
---

# Receive an HTTP callback

Use a Cenit hook when another system should push a payload into a data type. Choose the destination [document type](../data/document_types.md) first. A hook channel connects its URL slug to that type.

## Configure a test channel

In **Workflow → Hooks**, create a hook in the intended tenant. Add a channel with a slug such as `order-updates` and select its data type. Save the hook and keep its token with the sender's credentials. The hook token is specific to the hook. API v3 tokens serve a different purpose.

## Send and verify a sample

Use this example if the channel's type accepts a string `sku` and an integer `quantity`. Set `CENIT_HOOK_TOKEN` from the hook configuration. Replace the host if your backend uses a different address.

```bash
curl -fsS \
  -H "Authorization: Bearer ${CENIT_HOOK_TOKEN:?Set CENIT_HOOK_TOKEN first}" \
  -H 'Content-Type: application/json' \
  --data '{"sku":"MUG-BLUE","quantity":2}' \
  http://localhost:3000/hook/order-updates
```

HTTP `202` means Cenit accepted the payload for processing. Open **Records** for the channel's data type and verify the new record. If it is missing, check **Monitors → Tasks** and **System Notifications** for a channel or validation error. The endpoint accepts request bodies up to 100 KiB.

After verifying storage, attach a [data event](./data_events.md) if the saved record should trigger another flow.
