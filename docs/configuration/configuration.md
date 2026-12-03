---
sidebar_position: 1
---

# Configuration

Use configuration records to set tenant-specific resource behavior and values. Available entries depend on permissions and the UI revision.

| Setting | Change it when |
| --- | --- |
| Namespace | Resources need a shared name and identity boundary within a tenant. |
| Data Type Config | A data type needs a specific API slug or a different default for tracing where supported. |
| File Store Config | The tenant needs a different file storage setup. |
| Flow Config | An integration needs settings such as retry behavior or request and response notifications. |
| Bindings and parameters | Installed resources need values that differ by tenant or environment. |

A slug change affects API paths. Verify a client call after changing it. When changing a flow setting, run a representative input and inspect the [task](../monitors/tasks.md) to confirm the new behavior.
