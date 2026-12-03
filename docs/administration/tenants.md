---
sidebar_position: 2
---

# Tenants

## What this page covers

- Tenant scope and isolation
- Tenant lifecycle (create, view, edit)
- Role-based visibility expectations

## Tenant model

- A tenant owns its integration resources and runtime state.
- Users access tenants through assigned roles.
- Multi-tenant setups usually separate `dev`, `staging`, and `prod`.

## Core operations

- Create tenant: use `+` in the tenant list.
- View tenant: inspect owner and allowed users.
- Edit tenant: update metadata and membership based on your role.

## Role notes

- Admin users manage their own tenants.
- Super users can manage broader platform-level tenant settings when available.

## Recommended practices

- Keep production workloads in dedicated tenants.
- Avoid sharing credentials across tenant boundaries.
- Use naming conventions aligned with environment and ownership.
