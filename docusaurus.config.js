// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const { themes: prismThemes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Cenit Documentation',
  staticDirectories: ['public', 'static'],
  tagline: 'Connect systems, transform records, and automate workflows.',
  url: 'https://cenit-io.github.io',
  baseUrl: '/cenit-docs/',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  favicon: 'img/favicon.svg',
  organizationName: 'cenit-io', // Usually your GitHub org/user name.
  projectName: 'cenit-docs',
  plugins: [
    ['@cmfcmf/docusaurus-search-local', { indexBlog: false }],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/cenit-io/cenit-docs/edit/master/',
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: { respectPrefersColorScheme: true },
      navbar: {
        title: 'Cenit',
        items: [
          {
            to: '/docs/intro',
            exact: true,
            position: 'left',
            label: 'Get started',
          },
          {
            to: '/docs/workflows/',
            exact: true,
            position: 'left',
            label: 'Build',
          },
          {
            to: '/docs/monitors/troubleshoot',
            exact: true,
            position: 'left',
            label: 'Operate',
          },
          {
            to: '/docs/gateway/api_v3',
            exact: true,
            position: 'left',
            label: 'API v3',
          },
          {
            href: 'https://github.com/cenit-io/cenit-docs',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'Documentation',
            items: [
              { label: 'Orders tutorial', to: '/docs/basic_integration' },
              { label: 'API v3', to: '/docs/gateway/api_v3' },
              { label: 'Troubleshooting', to: '/docs/monitors/troubleshoot' },
            ],
          },
          {
            title: 'Project',
            items: [
              { label: 'Cenit source', href: 'https://github.com/cenit-io/cenit' },
              { label: 'UI source', href: 'https://github.com/cenit-io/ui' },
              { label: 'Archived service notice', to: '/docs/terms' },
            ],
          },
          {
            title: 'Report an issue',
            items: [
              { label: 'Documentation', href: 'https://github.com/cenit-io/cenit-docs/issues' },
              { label: 'Cenit platform', href: 'https://github.com/cenit-io/cenit/issues' },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Cenit IO, LLC.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

module.exports = config;
