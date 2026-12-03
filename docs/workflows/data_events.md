---
sidebar_position: 6
---

# Data Events

A data event observes creation or changes on one data type. When the record matches the trigger, Cenit submits active flows that reference the event. The event can use field conditions or an evaluator algorithm.

## Trigger work when a record becomes ready

Suppose an export should start when an order changes to `ready`. Configure the event on the order data type and match the change to that status. Set the flow to use **Event source** when it should process the record that caused the event.

Test a matching change on one record and check the submitted task. Then change an unrelated field and confirm that the flow does not run again. Use a transition condition when the operation should run only when the order becomes ready.

For an algorithm evaluator, use one parameter for the current record or two for the current and previous records. Check the evaluation errors in [system notifications](../monitors/system_notifications.md).
