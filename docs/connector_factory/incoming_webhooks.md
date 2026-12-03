---
sidebar_position: 5
---

# Incoming Webhooks

## Core webhook concerns

- Action endpoint path and parameters
- Resource type identification
- Save vs import strategy
- Security validation and payload integrity

## Recommended design

- Prefer explicit resource-type parameters in webhook URL when source system supports it.
- Use import mode when event payloads are partial and require follow-up fetches.
- Keep webhook handlers idempotent.
