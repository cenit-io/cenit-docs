---
sidebar_position: 2
---

# Generic Menu Options

## Where it appears

Examples include `Workflow/Flows`, `Data/Document Types`, `Transformations/Parsers`, and other list-based resources.

## Core behavior

- No selected rows: actions apply to the current filtered list.
- Selected rows: actions apply only to selected records.

## Common actions

- `New`, `Edit`, `Show`, `Delete`
- `Filter`
- `Cross` (when cross-tenant sharing is supported)

## Contextual actions

Depending on the resource type, you may also see:

- `Records`
- `Run`
- `Data Type`
- `Import`, `Export`, `Convert`, `Update`, `Send To Flow`

## Recommended operating pattern

1. Filter the target dataset.
2. Select records if partial processing is required.
3. Execute the desired action.
4. Validate results in monitors and record views.

For nested object creation in forms, see [Generic Action Form](./generic_action_form.md).
