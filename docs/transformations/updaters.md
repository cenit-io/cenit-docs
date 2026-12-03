---
sidebar_position: 5
---

# Updaters

Updater configurations describe changes to existing records. Older installs can contain Ruby updaters. The development branch removes that implementation, so review dependent flows and collections before upgrading.

When an integration already knows the record ID, it can update that record with [API v3](../gateway/api_v3.md#record-endpoints). Verify the fields returned by a subsequent read. Check [Data Events](../workflows/data_events.md) before updating fields that can trigger another flow.
