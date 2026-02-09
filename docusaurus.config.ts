import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Building AI-Native Applications',
  tagline: 'A hands-on guide to building AI-native systems with RAG, vector databases, and grounded generation',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://HarisHaque.github.io',
  baseUrl: '/Hackathonbook/',

  organizationName: 'HarisHaque',
  projectName: 'Hackathonbook',

  onBrokenLinks: 'throw',

  customFields: {
    apiUrl: process.env.API_URL || 'http://localhost:8000',
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        docsRouteBasePath: '/docs',
        indexBlog: false,
        highlightSearchTermsOnTargetPage: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/HarisHaque/Hackathonbook/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'AI-Native Book',
      logo: {
        alt: 'AI-Native Book Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'bookSidebar',
          position: 'left',
          label: 'Book',
        },
        {
          href: 'https://github.com/HarisHaque/Hackathonbook',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Book',
          items: [
            {
              label: 'Introduction',
              to: '/docs/intro',
            },
          ],
        },
        {
          title: 'Project',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/HarisHaque/Hackathonbook',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Building AI-Native Applications. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'python', 'json', 'yaml', 'sql', 'toml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
