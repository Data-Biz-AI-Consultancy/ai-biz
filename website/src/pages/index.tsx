import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const ONE_LINER =
  'The AI-native aggregator for the business day. A human operator first. Agents help.';

const GITHUB = 'https://github.com/Data-Biz-AI-Consultancy/ai-biz';

type Card = {
  title: string;
  status: 'Shipped' | 'Planned';
  body: string;
  to: string;
};

const NEXT: Card[] = [
  {
    title: 'Newsletters',
    status: 'Planned',
    body: 'Market newsletters and reading. InShort is the first adapter.',
    to: '/docs/abstractions/newsletters',
  },
];

const LATER: Card[] = [
  {
    title: 'Mail client',
    status: 'Planned',
    body: 'Provider-agnostic inbox. IMAP/SMTP first. OpenWren is the UI study. Godwit is the AI-native study.',
    to: '/docs/abstractions/email',
  },
  {
    title: 'Calendar client',
    status: 'Planned',
    body: 'Provider-agnostic calendar. CalDAV and iCalendar first. DayOtter is the calendar-client inspiration.',
    to: '/docs/abstractions/calendar',
  },
  {
    title: 'Messages client',
    status: 'Planned',
    body: 'DMs and channels in Comms. WhatsApp, Telegram, Slack, and similar networks stay adapters.',
    to: '/docs/abstractions/messages',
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
    title: 'Data & Analytics',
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
    <Layout title="AI-native aggregator" description={ONE_LINER}>
      <header className="aibiz-hero">
        <div className="container">
          <div className="aibiz-hero__kicker">AI Biz</div>
          <Heading as="h1">{ONE_LINER}</Heading>
          <p>
            Comms, Tasks & Project Management, Marketing, CRM, and Data & Analytics in one place. Callers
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
          <Heading as="h2">NEXT</Heading>
          <p className={styles.lead}>
            Product docs are live. Runtime implementation has not started.
            Newsletters through InShort are the next planned ship.
          </p>
          <div className="aibiz-grid">
            {NEXT.map((card) => (
              <FeatureCard key={card.title} card={card} />
            ))}
          </div>
        </div>
      </main>
      <main className="aibiz-section">
        <div className="container">
          <Heading as="h2">LATER</Heading>
          <p className={styles.lead}>
            Mail client, Calendar client, Messages client, CRM, Marketing Content, and Data & Analytics wait
            in LATER.
          </p>
          <div className="aibiz-grid">
            {LATER.map((card) => (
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
