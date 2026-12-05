import React from 'react';
import styles from './OrdersPipeline.module.css';

export default function OrdersPipeline() {
  return (
    <figure className={styles.pipeline} aria-label="Order normalization in Cenit">
      <ul className={styles.sources} aria-label="Input formats">
        <li>Shopify JSON</li>
        <li>Amazon JSON</li>
        <li>X12 850</li>
      </ul>
      <ol className={styles.stages} aria-label="Processing stages">
        <li><strong>Ingest</strong><span>Source records</span></li>
        <li><strong>Convert</strong><span>Liquid flows</span></li>
        <li><strong>Query</strong><span>One Orders API</span></li>
      </ol>
      <figcaption><strong>3 orders · 29 units</strong><span>SKU MUG-BLUE</span></figcaption>
    </figure>
  );
}
