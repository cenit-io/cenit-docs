# Cenit documentation audit

Audit date: December 2, 2026.

## Source baseline

| Source | Revision reviewed | Used to verify |
| --- | --- | --- |
| Cenit published-image configuration | Backend `origin/master` at `031eb16b` | Compose services, image tags, API routes, and the flow receipt |
| Cenit development build | Backend `origin/develop` at `36872d76` | Ruby isolation, removed transformation variants, and worker configuration |
| Cenit working checkout | Backend `9e7e70c1` with local changes | Order demo, fixtures, and the current local API contract |
| Cenit UI | UI `origin/develop` at `2b21827` and local menu definitions | Menu labels and differences in available entries |

These revisions identify the code reviewed. A deployment can use different images, permissions, or embedded applications.

## Findings and updates

| Finding | Documentation change |
| --- | --- |
| The install page lacked a runnable quickstart and the old Compose route had been removed. | Added published-image commands, ports, local sign-in, smoke checks, and contributor setup. Restored the old URL as a pointer to the current procedure. |
| Transformation pages advertised legacy Ruby classes that development builds remove. | Documented current mapping and rendering examples, affected legacy implementations, and gVisor worker prerequisites. |
| Concept pages had no direct API v3 record or flow examples. | Added a route table, Bearer authentication, filtered order retrieval, execution receipts, and follow-up in Tasks. |
| The introductory material described a generic integration without sample inputs or a verifiable result. | Documented the development orders example and its expected three records and 29 units. |
| Menu summaries implied uniform availability. | Qualified embedded Connector Factory, API Specs, and privileged administration views. |
| Repeated boilerplate crowded out the actual procedures. | Removed duplicated audience and checklist blocks and added examples, cross-references, and troubleshooting where supported by the code. |
| Repository setup pointed to private absolute paths and an unsupported Node version. | Switched to relative paths and the Node 20 minimum from Docusaurus 3.9. |
| The production build included Docusaurus sample blog posts. | Disabled the sample blog and made installation and API v3 easier to reach from the homepage. |

## Verification

- Docusaurus built 65 documentation routes. Broken document links, Markdown links, and anchors fail the build. All 56 Markdown paths from the starting commit are present.
- The three existing Playwright tests passed against the production build. The sidebar crawl checked 64 pages. The version of Chromium pinned by Playwright was unavailable locally, so the run used the installed Chromium headless shell.
- The base Compose configuration passed `docker compose config -q`. Shell snippets passed `bash -n` and the example schema parsed as JSON.

### Runtime qualification

A disposable local Compose project used the cached development images (backend OCI revision `bb9792eb850d`, UI `2b218272ea79`). The default MongoDB entrypoint failed with `exec format error` on the audit machine. The retry used `mongo:7.0-jammy` with a direct `mongod` entrypoint and test-only ports. The UI and backend returned successful HTTP responses. The general Compose smoke script exited with code 139 in this environment. The order loader and verifier completed separately, and API v3 returned the expected three orders and 29 units. The temporary project and its volumes were removed.

## Adjacent development work

The data-action qualification is local integration work described in the backend's `docs/integrations/`. The Orders MCP server lives in the backend source checkout under `mcp/`. Their availability is tied to a checkout that contains those implementations.
