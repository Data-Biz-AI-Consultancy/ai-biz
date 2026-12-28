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
      label: 'Comms',
      collapsed: false,
      items: [
        'abstractions/email',
        'abstractions/calendar',
        'abstractions/messages',
      ],
    },
    {
      type: 'category',
      label: 'Tasks & Project Management',
      collapsed: true,
      items: ['abstractions/docs', 'abstractions/tasks'],
    },
    {
      type: 'category',
      label: 'Marketing',
      collapsed: false,
      items: ['abstractions/newsletters', 'abstractions/marketing'],
    },
    {
      type: 'category',
      label: 'CRM',
      collapsed: false,
      items: ['abstractions/crm'],
    },
    {
      type: 'category',
      label: 'Data & Analytics',
      collapsed: false,
      items: ['abstractions/data'],
    },
    {
      type: 'category',
      label: 'LATER workspace',
      collapsed: true,
      items: ['abstractions/finance', 'abstractions/hr'],
    },
  ],
};

export default sidebars;
