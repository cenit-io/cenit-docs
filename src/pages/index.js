import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import OrdersPipeline from '../components/OrdersPipeline';
import styles from './index.module.css';

const readerPaths = [
  {
    title: 'Set up Cenit',
    description: 'Start the UI and API with Docker Compose and sign in to a local tenant.',
    to: '/docs/installation/',
  },
  {
    title: 'Build an integration',
    description: 'Choose a data type, transformation, and trigger for the job.',
    to: '/docs/workflows/',
  },
  {
    title: 'Operate Cenit',
    description: 'Trace a run, diagnose a failure, and verify a retry.',
    to: '/docs/monitors/troubleshoot',
  },
  {
    title: 'Look up API v3',
    description: 'Find request paths, authentication, response shapes, and status codes.',
    to: '/docs/gateway/api_v3',
  },
];

export default function Home() {
  return (
    <Layout title="Documentation" description="Build and run integrations with Cenit.">
      <header className={styles.hero}>
        <div className={`container ${styles.heroContent}`}>
          <div>
            <h1>Cenit documentation</h1>
            <p>Connect systems, transform records, and run integrations you can verify.</p>
            <Link className="button button--secondary button--lg" to="/docs/basic_integration">
              Follow the orders tutorial
            </Link>
          </div>
          <OrdersPipeline />
        </div>
      </header>
      <main className={`container ${styles.paths}`}>
        <h2>Find your starting point</h2>
        <ul className={styles.cards}>
          {readerPaths.map(({ title, description, to }) => (
            <li key={to}>
              <Link to={to} className={styles.card}>
                <h3>{title}</h3>
                <p>{description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
