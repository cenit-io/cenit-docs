---
sidebar_position: 7
---

# Schedulers

A scheduler is the time-based trigger for unattended runs. Use a cyclic expression for an interval such as every 15 minutes. Use an appointed expression when work must start on a selected day and time.

## Run a catalog import every 15 minutes

1. Confirm one manual [import](./import_flows.md) produces the expected catalog record.
2. Create a scheduler with an interval of 15 minutes and choose a time window that fits the supplier's rate limits.
3. Select the scheduler as the flow's event. Confirm the flow and scheduler are active.
4. Check [Tasks](../monitors/tasks.md) after the next scheduled time and verify the new records or updates.

Plan appointed runs in the time zone configured for your deployment. If you deactivate a scheduler, check Tasks separately for any execution that was already in progress.
