import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'AI Biz',
  tagline: 'The AI-native aggregator for the business day. A human operator first. Agents help.',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://data-biz-ai-consultancy.github.io',
  baseUrl: '/ai-biz/',
  organizationName: 'Data-Biz-AI-Consultancy',
  projectName: 'ai-biz',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/favicon.svg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'AI Biz',
      logo: {
        alt: 'AI Biz',
        src: 'img/favicon.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          to: '/docs/prd',
          label: 'PRD',
          position: 'left',
        },
        {
          to: '/docs/roadmap',
          label: 'Roadmap',
          position: 'left',
        },
        {
          href: 'https://github.com/Data-Biz-AI-Consultancy/ai-biz',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Product',
          items: [
            {label: 'Intro', to: '/docs/intro'},
            {label: 'Who it is for', to: '/docs/icp'},
            {label: 'Why AI Biz', to: '/docs/usp'},
            {label: 'PRD', to: '/docs/prd'},
            {label: 'Roadmap', to: '/docs/roadmap'},
            {label: 'Changelog', to: '/docs/changelog'},
          ],
        },
        {
          title: 'Workspace',
          items: [
            {label: 'Mail client', to: '/docs/abstractions/email'},
            {label: 'Calendar client', to: '/docs/abstractions/calendar'},
            {label: 'Messages client', to: '/docs/abstractions/messages'},
            {label: 'Newsletters', to: '/docs/abstractions/newsletters'},
            {label: 'CRM', to: '/docs/abstractions/crm'},
            {label: 'Data & Analytics', to: '/docs/abstractions/data'},
            {label: 'Marketing', to: '/docs/abstractions/marketing'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'Architecture', to: '/docs/architecture'},
            {
              label: 'GitHub',
              href: 'https://github.com/Data-Biz-AI-Consultancy/ai-biz',
            },
            {
              label: 'codice',
              href: 'https://github.com/Data-Biz-AI-Consultancy/codice',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Data-Biz-AI-Consultancy.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
