---
sidebar_position: 1
description: Find the right starting point for building, running, or calling a Cenit integration.
---

# Get started with Cenit

Cenit is an open-source integration platform. An integration in Cenit typically defines a schema, maps incoming data to that schema, and runs a flow to store or send the result. The API can expose the resulting records to other systems.

If you build integrations and are new to Cenit, start with the [orders tutorial](./basic_integration.md). It follows three input formats through one data model, then queries the result through the API.

| Your goal | Start here |
| --- | --- |
| Start a local instance and sign in | [Run Cenit with Docker Compose](./installation/installation.md) |
| Choose a data type, mapping, and trigger | [Build an integration](./workflows/workflows.md) |
| Decide how to handle polling, events, or outbound delivery | [Integration use cases](./learning_path.md) |
| Diagnose a run that failed or produced no result | [Troubleshoot an integration](./monitors/troubleshoot.md) |
| Find API paths, headers, or response codes | [API v3 reference](./gateway/api_v3.md) |
| Understand how the tenant, API, and worker fit together | [How Cenit runs an integration](./platform_model.md) |

## Which version does this guide cover?

The Docker Compose quickstart uses the published images. Guides marked **Development** name the source or image required for their examples. Menu entries depend on the UI build, enabled applications, and tenant permissions.

For an existing hosted instance, ask its operator for the sign-in URL and the tenant you should use. [Sign in to an existing instance](./registration.md)
