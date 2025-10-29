import { CalcitePanel, CalciteAccordion, CalciteAccordionItem } from '@esri/calcite-components-react';
import { sitesData } from '../../data/sites';
import styles from './Panel3.module.css';

export default function Panel3({ isOpen, onClose }) {
  const panelData = sitesData.filter(site => site.type === 'Type 3');

  if (!isOpen) return null;

  return (
    <CalcitePanel className={styles.panel} heading="Type 3" closable onCalcitePanelClose={onClose}>
      <div className={styles.content}>
        <CalciteAccordion>
          {panelData.map((site) => (
            <CalciteAccordionItem key={site.id} heading={site.siteTitle}>
              <div className={styles.itemContent}>
                <p className={styles.description}>{site.shortDescription}</p>
                <div className={styles.metadata}>
                  <span><strong>Client:</strong> {site.client}</span>
                  <span><strong>Updated:</strong> {site.updated}</span>
                </div>
              </div>
            </CalciteAccordionItem>
          ))}
        </CalciteAccordion>
      </div>
    </CalcitePanel>
  );
}