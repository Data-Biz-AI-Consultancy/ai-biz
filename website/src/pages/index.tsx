import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const ONE_LINER =
  'An AI-native workspace for a human operator. Agents help.';

const GITHUB = 'https://github.com/Data-Biz-AI-Consultancy/ai-biz';

type Card = {
  title: string;
  status: 'Shipped' | 'Planned';
  body: string;
  to: string;
};

const V1: Card[] = [
  {
    title: 'Mail',
    status: 'Planned',
    body: 'Provider-agnostic inbox. IMAP/SMTP first. Gmail and Proton Bridge are the first personal adapters.',
    to: '/docs/abstractions/email',
  },
  {
    title: 'Calendar',
    status: 'Planned',
    body: 'Provider-agnostic calendar. CalDAV and iCalendar first. Google Calendar is the first adapter.',
    to: '/docs/abstractions/calendar',
  },
  {
    title: 'CRM',
    status: 'Planned',
    body: 'People, companies, and activities through the CRM abstraction. CDB is the first adapter.',
    to: '/docs/abstractions/crm',
  },
  {
    title: 'Marketing',
    status: 'Planned',
    body: 'Public CGE product surface for content and channel publishing. Buffer is the first channel adapter.',
    to: '/docs/abstractions/marketing',
  },
  {
    title: 'Data',
    status: 'Planned',
    body: 'AI, data, and analytics through DAPP HTTP. AI Biz supplies the MCP facade.',
    to: '/docs/abstractions/data',
  },
];

function FeatureCard({card}: {card: Card}) {
  return (
    <article className="aibiz-card">
      <h3>
        {card.title}
        <span
          className={`aibiz-chip${
            card.status === 'Shipped' ? ' aibiz-chip--shipped' : ''
          }`}>
          {card.status}
        </span>
      </h3>
      <p>{card.body}</p>
      <Link to={card.to}>Read more</Link>
    </article>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title="AI-native workspace" description={ONE_LINER}>
      <header className="aibiz-hero">
        <div className="container">
          <div className="aibiz-hero__kicker">AI Biz</div>
          <Heading as="h1">{ONE_LINER}</Heading>
          <p>
            Mail, calendar, CRM, marketing, and data in one workspace. Callers
            talk to domain abstractions. Named tools sit behind those
            abstractions as adapters.
          </p>
          <div className="aibiz-hero__actions">
            <Link className="button button--primary button--lg" to="/docs/prd">
              Read the PRD
            </Link>
            <Link
              className="button button--secondary button--lg"
              to="/docs/roadmap">
              See the roadmap
            </Link>
            <Link className="button button--secondary button--lg" href={GITHUB}>
              GitHub
            </Link>
          </div>
        </div>
      </header>
      <main className="aibiz-section">
        <div className="container">
          <Heading as="h2">v1 workspace</Heading>
          <p className={styles.lead}>
            Product docs are live. Runtime implementation has not started.
            Every v1 block is planned.
          </p>
          <div className="aibiz-grid">
            {V1.map((card) => (
              <FeatureCard key={card.title} card={card} />
            ))}
          </div>
        </div>
      </main>
      <section className="aibiz-section">
        <div className="container">
          <Heading as="h2">Who it serves</Heading>
          <p className={styles.lead}>
            Humans first. The Data Biz operator is the first user. Other human
            self-hosters come later. Hermes, coding agents, and n8n work for
            those humans over HTTP/OpenAPI and MCP.
          </p>
          <p>
            <Link to="/docs/icp">Who it is for</Link>
            {' · '}
            <Link to="/docs/usp">Why AI Biz</Link>
            {' · '}
            <Link to="/docs/intro">The story</Link>
          </p>
        </div>
      </section>
    </Layout>
  );
}
