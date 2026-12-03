// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const { themes: prismThemes } = require('prism-react-renderer');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Cenit Documentation',
  staticDirectories: ['public', 'static'],
  tagline: 'Connect systems, transform records, and automate workflows.',
  url: 'https://docs.cenit.io',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  favicon: 'img/favicon.svg',
  organizationName: 'cenit-io', // Usually your GitHub org/user name.
  projectName: 'cenit-docs', // Usually your repo name.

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
      navbar: {
        title: 'Cenit Documentation',
        items: [
          {
            type: 'doc',
            docId: 'intro',
            position: 'left',
            label: 'Tutorial',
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
            title: 'Docs',
            items: [
              {
                label: 'Tutorial',
                to: '/docs/intro',
              },
              {
                label: 'Roadmap',
                href: 'https://cenit.frill.co/roadmap',
              },
              {
                label: 'Terms of Service',
                to: '/docs/terms',
              },
            ],
          },
          {
            title: 'Community',
            items: [
              {
                label: 'LinkedIn',
                href: 'https://www.linkedin.com/company/cenit-io/',
              },
              {
                label: 'Slack',
                href: 'https://join.slack.com/t/cenitio/shared_invite/zt-1fm5s30pw-DoslIbTLHCQ1ln3tDzeKGg',
              },
              {
                label: 'Youtube',
                href: 'https://www.youtube.com/c/CenitIO',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                href: 'https://cenit.frill.co/b/6m4lrkv4/feature-ideas',
                label: 'Feature ideas',
              },
              {
                label: 'Suggest a feature',
                href: 'https://github.com/cenit-io/cenit/issues/new?assignees=&labels=&template=feature_request.md&title=',
              },
              {
                label: 'Report an issue',
                href: 'https://github.com/cenit-io/cenit/issues/new?assignees=&labels=&template=bug_report.md&title=',
              },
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
