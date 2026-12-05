---
sidebar_position: 3
---

# Snippets

A snippet stores code that a supported resource can reference. Use it when a converter or template needs the same maintained code as another configuration. The calling resource still supplies its own input and determines how to handle the output.

Before editing shared code, find the configurations that reference it. Test a representative input for each caller because a change to the snippet can affect more than one flow. When creating a new snippet, choose the code type expected by the calling resource.

For named logic with its own input parameters, see [Algorithms](./algorithms.md). For examples of transformation inputs, see [Converters](../transformations/converters.md) and [Templates](../transformations/templates.md).
