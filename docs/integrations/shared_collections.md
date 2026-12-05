---
sidebar_position: 3
---

# Shared Collections

A shared collection lets another tenant install published integration resources. Treat each version as a package with an expected input and output.

In the source tenant, verify the [collection](./collections.md) and share it with the intended visibility. Include the purpose, prerequisites, and required parameters in its description. In the destination tenant, open **Integrations → Shared Collections**, locate the intended version, and supply the tenant's parameter values when prompted.

After installation, confirm the expected flow, data type, and connection exist in the destination. Run one fixture before enabling events or schedules. If installation runs asynchronously, track its task before testing the flow.
