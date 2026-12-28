import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    'icp',
    'usp',
    'prd',
    {
      type: 'category',
      label: 'Roadmap and changelog',
      collapsed: false,
      items: ['roadmap', 'changelog'],
    },
    'architecture',
    {
      type: 'category',
      label: 'v1 workspace',
      collapsed: false,
      items: [
        'abstractions/email',
        'abstractions/calendar',
        'abstractions/crm',
        'abstractions/data',
        'abstractions/marketing',
      ],
    },
    {
      type: 'category',
      label: 'Later workspace',
      collapsed: true,
      items: [
        'abstractions/tasks',
        'abstractions/docs',
        'abstractions/messages',
        'abstractions/finance',
        'abstractions/hr',
        'abstractions/digest',
      ],
    },
  ],
};

export default sidebars;
