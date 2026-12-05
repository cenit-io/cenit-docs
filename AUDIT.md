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

## Reader-centered review

Review date: December 3, 2026.

The primary audience is an integration developer who knows HTTP and JSON and is new to Cenit. Operators and API consumers need entry points they can use without following the tutorial. The review considered all 65 existing documentation routes, including compatibility and legal pages.

| Area | Question | Decision |
| --- | --- | --- |
| Getting started and installation | Can a reader go from zero to a verified result? | Lead with one orders tutorial. Include the public fixture revision, copyable setup, expected records, a raw API query, and a stop step. Route existing-instance users to their operator for access. |
| Sidebar, links, and search | Can readers find a task without knowing the UI menus? | Group the sidebar by reader tasks and give setup, build, operate, and API lookup direct entry points. Index the documentation at build time and preserve existing documentation paths under the published GitHub Pages base path. |
| Homepage and diagrams | Does the visual explain something the reader needs? | Replace the feature gallery with a responsive diagram of the sample pipeline and four task links. Reuse the diagram where the tutorial and platform model explain the same workflow. |
| Data, transformation, and workflow | Do readers know how to choose a type or flow and verify it? | Compare choices by input and output. Add catalog polling, incoming callbacks, state-change delivery, email notifications, and sharing use cases. Give the data model an accepted and rejected record. |
| Gateway and authorization | Can readers distinguish an inbound API call from an outbound service call? | Show how the base URL and resource path compose. Document inbound token scope separately from outbound provider, client, and authorization setup. |
| Compute and Connector Factory | Which details belong on the first path, and what depends on the deployment? | Place code and embedded-app guides under Build integrations. Keep older connector procedures conditional on the app being installed. The Connector Factory UI and isolated Ruby worker were outside the runtime check in this pass. |
| API and UI reference | Can a reader look up the exact path, header, or error? | Give API v3 its own primary link and lookup tables. Add a verified pagination request and response fields. Preserve the existing generic UI reference pages. |
| Operations and administration | Can an operator start from a symptom and verify recovery? | Add a troubleshooting guide that links symptoms to health, permissions, tasks, and destination checks. Make tenant and configuration effects explicit. |
| Legal and archived material | Is historical content still recognizable? | Keep the existing service notice reachable and remove the generic Docusaurus sample page from the site. |

### Scaffold skill fit

This pass used a primary audience, a single representative tutorial, progressive disclosure, and a revision baseline. Cenit already has published URLs and several audiences, so those techniques were applied within the existing routes. The contributor guide incorporates the writing and verification checklist. [Scaffold Docs](https://github.com/dbreunig/scaffold-docs-skill) · [Diátaxis](https://diataxis.fr/)

### Source and runtime evidence

- The public backend revision `bb9792eb850d6e9c06eccb37020f39ad6743f0cc` contains the tutorial loader and all three fixtures. The current published documentation baseline is the merged PR #102 tree.
- The published development backend and UI images used in the runtime rerun identify themselves as `bb9792eb850d` and `2b218272ea79`. The rerun used the MongoDB override noted in the first audit and a disposable Compose project.
- All three conversion runs completed. API v3 returned three orders and 29 units, and the header-based query returned the expected first page with three records and one total page.
- The previous hosted sign-in URL did not resolve during the review. The existing service notice remains available for historical context.

### Site verification

- The production build generated 68 documentation pages and preserved all 65 prior documentation paths. The build enforced link and anchor checks and generated a static search index.
- All four Playwright checks passed against the production build. They covered the homepage-to-tutorial journey, all 67 sidebar entries, mobile navigation, and search. The run used the already installed Chromium because the pinned download ran out of disk space.
- The homepage and tutorial were rendered on desktop. The homepage was also inspected at 390 pixels wide in dark mode.
- All 12 Bash snippets passed shell syntax checks and both JSON examples parsed.
