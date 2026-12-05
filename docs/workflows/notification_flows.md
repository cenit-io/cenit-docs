---
sidebar_position: 8
---

# Notification Flows

Use a notification flow when a change in a record should produce a message. For example, send an email to a support mailbox when an order needs manual review.

1. Set up a [data event](./data_events.md) on the order type and verify the matching change.
2. Select a template or converter that produces the configured email message type. Check the recipient, sender, subject, and body with a representative order.
3. Bind the [email channel](../gateway/email_channels.md) and use a test mailbox for the first run.
4. Make the sample order match the same event and confirm delivery. Read the task and any associated system notifications if the message does not arrive.
