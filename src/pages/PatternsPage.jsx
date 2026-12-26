import { useEffect, useState } from 'react';
import { Accordion } from '../components/Patterns/Accordion';
import { DataLoader } from '../components/Patterns/DataLoader';
import { GenericCard } from '../components/Patterns/GenericCard';
import { PatternButton } from '../components/Patterns/PatternButton';
import { PatternLayout } from '../components/Patterns/PatternLayout';
import { PatternModal } from '../components/Patterns/PatternModal';
import { Tabs } from '../components/Patterns/Tabs';
import { Toggle } from '../components/Patterns/Toggle';
import { withLoading } from '../components/Patterns/withLoading';
import styles from './PatternsPage.module.css';

const equipment = ['Gaming headset', 'Mechanical keyboard', 'Wireless mouse'];

function loadEquipment() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(equipment), 600);
  });
}

function EquipmentList({ items }) {
  return (
    <ul className={styles.equipmentList}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

const EquipmentListWithLoading = withLoading(EquipmentList);

export function PatternsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [buttonMessage, setButtonMessage] = useState('Choose a button to see it in action.');
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);

  useEffect(() => {
    if (!isSummaryLoading) return undefined;

    const timeoutId = setTimeout(() => setIsSummaryLoading(false), 700);
    return () => clearTimeout(timeoutId);
  }, [isSummaryLoading]);

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>REACT COMPONENT DESIGN</p>
          <h1>Advanced Components Patterns</h1>
          <p className={styles.intro}>
            Explore reusable patterns for building flexible React components.
          </p>
        </header>

        <div className={styles.demonstrations}>
          <section className={styles.section} aria-labelledby="generic-card-heading">
            <h2 id="generic-card-heading">Generic Card</h2>
            <p className={styles.sectionIntro}>
              Reusable cards accept content through props and children.
            </p>
            <div className={styles.cardExamples}>
              <GenericCard
                title="Creator Setup"
                description="A flexible card with a short text action."
              >
                <PatternButton variant="secondary">View setup</PatternButton>
              </GenericCard>
              <GenericCard
                title="Included Equipment"
                description="The card body can also contain a list."
              >
                <ul className={styles.equipmentList}>
                  <li>Gaming headset</li>
                  <li>Mechanical keyboard</li>
                  <li>Wireless mouse</li>
                </ul>
              </GenericCard>
            </div>
          </section>

          <section className={styles.section} aria-labelledby="button-variants-heading">
            <h2 id="button-variants-heading">Button Variants</h2>
            <p className={styles.sectionIntro}>
              Choose a visual variant or compare it with a disabled button.
            </p>
            <div className={styles.buttonExamples}>
              <PatternButton onClick={() => setButtonMessage('Primary button clicked.')}>
                Primary
              </PatternButton>
              <PatternButton
                variant="secondary"
                onClick={() => setButtonMessage('Secondary button clicked.')}
              >
                Secondary
              </PatternButton>
              <PatternButton
                variant="danger"
                onClick={() => setButtonMessage('Danger button clicked.')}
              >
                Danger
              </PatternButton>
              <PatternButton disabled>Disabled</PatternButton>
            </div>
            <p className={styles.status} role="status" aria-live="polite">
              {buttonMessage}
            </p>
          </section>

          <section className={styles.section} aria-labelledby="modal-heading">
            <h2 id="modal-heading">Modal</h2>
            <p className={styles.sectionIntro}>
              Open the dialog, then close it with the button or by clicking the backdrop.
            </p>
            <PatternButton onClick={() => setIsModalOpen(true)}>Open modal</PatternButton>
          </section>

          <section
            className={`${styles.section} ${styles.layoutSection}`}
            aria-labelledby="layout-heading"
          >
            <h2 id="layout-heading">Layout</h2>
            <p className={styles.sectionIntro}>
              Compose a header, sidebar, main content, and footer from props.
            </p>
            <PatternLayout
              header="Pattern Layout Header"
              sidebar={
                <nav aria-label="Pattern layout sidebar">
                  <ul className={styles.sidebarList}>
                    <li>Overview</li>
                    <li>Components</li>
                  </ul>
                </nav>
              }
              footer="Pattern Layout Footer"
            >
              <h3>Main content</h3>
              <p>This area is provided as the layout children.</p>
            </PatternLayout>
          </section>

          <section className={styles.section} aria-labelledby="tabs-heading">
            <h2 id="tabs-heading">Compound Components: Tabs</h2>
            <p className={styles.sectionIntro}>
              Select a tab to show its matching panel.
            </p>
            <Tabs defaultValue="overview">
              <Tabs.List aria-label="Pattern examples">
                <Tabs.Tab value="overview">Overview</Tabs.Tab>
                <Tabs.Tab value="features">Features</Tabs.Tab>
                <Tabs.Tab value="details">Details</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="overview">
                <h3>Overview</h3>
                <p>Tabs organize related information into a compact, navigable interface.</p>
              </Tabs.Panel>
              <Tabs.Panel value="features">
                <h3>Features</h3>
                <p>Each tab shares its active state with the matching panel through Context.</p>
              </Tabs.Panel>
              <Tabs.Panel value="details">
                <h3>Details</h3>
                <p>Only the selected panel is visible while every tab remains available.</p>
              </Tabs.Panel>
            </Tabs>
          </section>

          <section className={styles.section} aria-labelledby="toggle-heading">
            <h2 id="toggle-heading">Compound Components: Toggle</h2>
            <p className={styles.sectionIntro}>
              The button updates the state shared by the On and Off components.
            </p>
            <Toggle defaultOn={false}>
              <Toggle.Button>Toggle access</Toggle.Button>
              <span className={styles.toggleStatus} role="status" aria-live="polite">
                <Toggle.On>Enabled</Toggle.On>
                <Toggle.Off>Disabled</Toggle.Off>
              </span>
            </Toggle>
          </section>

          <section className={styles.section} aria-labelledby="data-loader-heading">
            <h2 id="data-loader-heading">Render Props: DataLoader</h2>
            <p className={styles.sectionIntro}>
              Load a local equipment list and render it with a render prop.
            </p>
            <DataLoader
              loadData={loadEquipment}
              render={(items) => <EquipmentList items={items} />}
            />
          </section>

          <section className={styles.section} aria-labelledby="with-loading-heading">
            <h2 id="with-loading-heading">Higher-Order Components: withLoading</h2>
            <p className={styles.sectionIntro}>
              Start a short loading state before showing the equipment component.
            </p>
            <div className={styles.loadingDemo}>
              <PatternButton
                variant="secondary"
                disabled={isSummaryLoading}
                onClick={() => setIsSummaryLoading(true)}
              >
                {isSummaryLoading ? 'Loading summary...' : 'Load summary'}
              </PatternButton>
              <EquipmentListWithLoading
                isLoading={isSummaryLoading}
                items={equipment}
              />
            </div>
          </section>

          <section
            className={`${styles.section} ${styles.accordionSection}`}
            aria-labelledby="accordion-heading"
          >
            <h2 id="accordion-heading">Compound Components: Accordion</h2>
            <p className={styles.sectionIntro}>
              Single-open mode allows one section at a time; multiple-open mode keeps several sections expanded.
            </p>
            <div className={styles.accordionExamples}>
              <div>
                <h3>Single-open</h3>
                <Accordion type="single" defaultValue="gearrent">
                  <Accordion.Item value="gearrent">
                    <Accordion.Trigger>What is GearRent?</Accordion.Trigger>
                    <Accordion.Content>
                      GearRent lets you rent gaming equipment for the time you need it.
                    </Accordion.Content>
                  </Accordion.Item>
                  <Accordion.Item value="equipment">
                    <Accordion.Trigger>What equipment is available?</Accordion.Trigger>
                    <Accordion.Content>
                      The catalog includes gaming headsets, keyboards, mice, consoles, and more.
                    </Accordion.Content>
                  </Accordion.Item>
                  <Accordion.Item value="booking">
                    <Accordion.Trigger>How does booking work?</Accordion.Trigger>
                    <Accordion.Content>
                      Choose equipment and rental dates, then confirm your booking.
                    </Accordion.Content>
                  </Accordion.Item>
                </Accordion>
              </div>
              <div>
                <h3>Multiple-open</h3>
                <Accordion type="multiple" defaultValue={['gearrent']}>
                  <Accordion.Item value="gearrent">
                    <Accordion.Trigger>What is GearRent?</Accordion.Trigger>
                    <Accordion.Content>
                      GearRent lets you rent gaming equipment for the time you need it.
                    </Accordion.Content>
                  </Accordion.Item>
                  <Accordion.Item value="equipment">
                    <Accordion.Trigger>What equipment is available?</Accordion.Trigger>
                    <Accordion.Content>
                      The catalog includes gaming headsets, keyboards, mice, consoles, and more.
                    </Accordion.Content>
                  </Accordion.Item>
                  <Accordion.Item value="booking">
                    <Accordion.Trigger>How does booking work?</Accordion.Trigger>
                    <Accordion.Content>
                      Choose equipment and rental dates, then confirm your booking.
                    </Accordion.Content>
                  </Accordion.Item>
                </Accordion>
              </div>
            </div>
          </section>
        </div>
      </div>
      <PatternModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>Pattern Modal</h2>
        <p>This dialog closes with the close button or the backdrop.</p>
        <PatternButton variant="secondary" onClick={() => setIsModalOpen(false)}>
          Got it
        </PatternButton>
      </PatternModal>
    </main>
  );
}
