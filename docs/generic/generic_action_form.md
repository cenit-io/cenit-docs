---
sidebar_position: 1
---

# Generic Action Form

## What it enables

- Select an existing related resource
- Create a related resource inline (`+`) without leaving the current form

## Typical examples

- Create a parser and define its target data type inline
- Create a flow and define its transformation inline
- Create notification resources directly from notification flow forms

## Behavior model

- Inline-created objects are real independent resources.
- Cancelling the parent form does not automatically remove already-created nested resources.

## Design guidance

- Use inline creation for flow speed during prototyping.
- For production, prefer creating reusable shared resources explicitly first.
