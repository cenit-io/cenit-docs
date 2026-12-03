import React from 'react';
import clsx from 'clsx';
import styles from './HomepageFeatures.module.css';
import Link from '@docusaurus/Link';

const FeatureList = [
  {
    title: 'Learning path',
    Svg: require('../../static/img/Cenit_IO_The_platform.svg').default,
    link: '/docs/learning_path',
    description: (
      <>
        Set up a tenant, model your data, and verify a workflow.
      </>
    ),
  },
  {
    title: 'Open Source',
    Svg: require('../../static/img/Cenit_IO_Open_source.svg').default,
    link: 'https://github.com/cenit-io/cenit',
    description: (
      <>
        Cenit is open source and community-driven. Review source code, contribute, and extend it for your domain.
      </>
    ),
  },
  {
    title: 'Cloud or On-premises',
    Svg: require('../../static/img/Cenit_IO_Cloud_or_local.svg').default,
    link: '/docs/installation/',
    description: (
      <>
        Choose managed cloud speed or self-hosted control, depending on your security and operations requirements.
      </>
    ),
  },
  {
    title: 'Schema-Driven APIs',
    Svg: require('../../static/img/Cenit_IO_Backendless.svg').default,
    link: '/docs/gateway/api_v3',
    description: (
      <>
        Query document types, update records, and submit flows through API v3.
      </>
    ),
  },
  {
    title: 'Data Integration',
    Svg: require('../../static/img/Cenit_IO_Data_integration.svg').default,
    link: '/docs/transformations/',
    description: (
      <>
        Transform, map, and validate records across systems using parser, converter, template, and updater models.
      </>
    ),
  },
  {
    title: 'Routing & Orchestration',
    Svg: require('../../static/img/Cenit_IO_Routing_&_orchestrations.svg').default,
    link: '/docs/workflows/',
    description: (
      <>
        Build multi-step, event-driven, and schedule-driven workflows with explicit execution boundaries.
      </>
    ),
  },
  {
    title: 'Sharing Levels',
    Svg: require('../../static/img/Cenit_IO_Shared_resources.svg').default,
    link: '/docs/integrations/shared_collections',
    description: (
      <>
        Publish integration assets with controlled visibility at tenant or cross-tenant scope.
      </>
    ),
  },
  {
    title: 'Connector Factory',
    Svg: require('../../static/img/Cenit_IO_Integration_services.svg').default,
    link: '/docs/connector_factory/',
    description: (
      <>
        Accelerate connector delivery with generated assets and standardized integration patterns.
      </>
    ),
  },
  {
    title: 'Multi-tenant',
    Svg: require('../../static/img/Cenit_IO_Multi_tenant.svg').default,
    link: '/docs/administration/tenants',
    description: (
      <>
        Isolate data and operations by tenant for safer multi-customer and multi-environment setups.
      </>
    ),
  },
];

function Feature({ Svg, title, description, link }) {
  const isExternal = link.startsWith('http');
  return (
    <div className={clsx('col col--4', styles.feature)}>
      <Link
        to={link}
        className={styles.featureLink}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        <div className="text--center">
          <Svg className={styles.featureSvg} aria-hidden="true" focusable="false" />
        </div>
        <div className="text--center padding-horiz--md">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </Link>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props) => (
            <Feature key={props.link} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
