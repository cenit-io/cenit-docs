# Cenit documentation

Source for [docs.cenit.io](https://docs.cenit.io/), built with Docusaurus 3. The site's guides cover local installation, data types, workflows, API v3, and operations.

## Develop locally

Use Node.js 20 or later and npm. Install the locked dependencies and start the site:

```bash
npm ci
npm start
```

Open [http://localhost:3114](http://localhost:3114).

## Verify changes

```bash
npm run build
npx playwright install chromium
npm test
```

The build checks internal links. The browser suite covers the homepage, navigation, and documentation routes. Use `npm run serve` to preview the production build on port 3114.

## Maintain the guides

- Edit content in [docs](docs/). Update [sidebars.js](sidebars.js) when adding a page to navigation.
- Use relative Markdown links for documentation pages. Preserve existing page paths when reorganizing content.
- Ground examples in the [backend](https://github.com/cenit-io/cenit) and match menu instructions to the [UI](https://github.com/cenit-io/ui). State the required image tag, source revision, or enabled app if availability varies.
- Record the revisions and checks for broad updates in the [documentation audit](AUDIT.md).

Site settings are in [docusaurus.config.js](docusaurus.config.js). If your publishing environment uses Docusaurus to publish to GitHub Pages, run `USE_SSH=true npm run deploy` with an authorized account.
