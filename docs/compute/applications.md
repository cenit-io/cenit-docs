---
sidebar_position: 4
---

# Applications

A Cenit application groups HTTP actions and their shared configuration. Each action declares a method, a path, and the algorithm that handles a matching request.

For example, an application can define a `GET` action with path `/orders/:order_id`. The matching order ID becomes a named path parameter. The action passes the request path and parameters to the algorithm. Look up the record within the application's tenant and return only the fields the caller needs.

## Verify an action

Set the application's authentication method and test with a permitted caller. Send one request for an existing ID and another for a missing ID. Check the result and the status from the application in both cases. Keep access checks scoped to the resources the action needs. [Algorithms](./algorithms.md)
