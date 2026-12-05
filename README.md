# Cenit documentation

Source for the [Cenit documentation on GitHub Pages](https://cenit-io.github.io/cenit-docs/), built with Docusaurus 3.

## Develop locally

Use Node.js 20.18.1 or later and npm.

```bash
npm ci
npm start
```

Open [http://localhost:3114/cenit-docs/](http://localhost:3114/cenit-docs/). The local site uses the same base path as GitHub Pages.

## Verify changes

```bash
npx playwright install chromium
npm test
```

The browser suite builds and serves the site, checks the tutorial and sidebar routes, and exercises mobile navigation and the generated search index. Run `npm run build` for a compile-only check. Serve that build with `npm run serve` when reviewing search results or the final layout.

## Write for the reader

The primary reader is an integration developer who knows HTTP and JSON and is new to Cenit. Operators and API consumers have direct links to their tasks.

| Page type | What to include |
| --- | --- |
| Tutorial | One outcome, prerequisites, ordered steps, expected output, and how to stop or clean up. |
| Task guide | The decision or operation, inputs, steps, and a way to verify the result. |
| Explanation | Why Cenit models or runs the integration this way and how its parts relate. |
| Reference | Exact names, routes, fields, constraints, and concise examples. |

Group content by reader intent in [sidebars.js](sidebars.js). Preserve published paths and use relative links between documents. Check UI labels against the [UI source](https://github.com/cenit-io/ui). For examples, record the [backend revision](https://github.com/cenit-io/cenit), required images, expected result, and any verification limits in [AUDIT.md](AUDIT.md).

This workflow adapts the audience, first tutorial, and source baseline practices from [scaffold-docs](https://github.com/dbreunig/scaffold-docs-skill) and the separation of documentation types from [Diátaxis](https://diataxis.fr/).

## Publish to GitHub Pages

GitHub Pages serves the generated site from the root of the `gh-pages` branch. Verify the production build before publishing. With authorized GitHub SSH access, `USE_SSH=true npm run deploy` builds and publishes the current source checkout.
