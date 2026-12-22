import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../components/Button/Button';
import { Card } from '../components/Card/Card';
import { FOLIO_FIGMA } from '../figma';
import styles from './Introduction.module.css';

const FIGMA_URL = 'https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS';
const GITHUB_URL = 'https://github.com/Vinsanety/folio-design-system';

const Arrow = () => (
  <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
    />
  </svg>
);

const palette = [
  { name: 'Paper', token: 'var(--folio-color-bg)', value: '#F6F1EA' },
  { name: 'Surface', token: 'var(--folio-color-surface)', value: '#FFFFFF' },
  { name: 'Ink', token: 'var(--folio-color-fg)', value: '#1A1714' },
  { name: 'Burgundy', token: 'var(--folio-color-accent)', value: '#62172A' },
  { name: 'Tint', token: 'var(--folio-color-accent-tint)', value: '#EEE0E4' },
];

const sections = [
  {
    index: '01',
    title: 'Foundations',
    description: 'Color, typography, spacing, and elevation, shown as visual specimens.',
    href: '/?path=/docs/foundations-colors--docs',
    action: 'View foundations',
  },
  {
    index: '02',
    title: 'Tokens',
    description: 'Every --folio-* custom property, with its light and dark values.',
    href: '/?path=/story/tokens--overview',
    action: 'Browse tokens',
  },
  {
    index: '03',
    title: 'Components',
    description: 'Accessible React Aria components styled with the Folio tokens.',
    href: '/?path=/docs/components-button--docs',
    action: 'Explore components',
  },
];

function CoverPage() {
  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <span className={styles.wordmark}>
          Folio<span className={styles.wordmarkAccent}>DS</span>
        </span>
        <nav className={styles.topnav} aria-label="Cover links">
          <a href={FIGMA_URL} target="_blank" rel="noreferrer">
            Figma
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <span className={styles.soon} aria-disabled="true">
            App demo
            <span className={styles.soonTag}>Soon</span>
          </span>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Design system for a portfolio</p>
          <h1 className={styles.title}>
            Folio
            <span className={styles.titleAccent}>.</span>
          </h1>
          <p className={styles.lede}>
            Warm paper, dark ink, and a restrained burgundy accent. Folio carries the
            FOLIO design system from Figma and design tokens into React components,
            ready for a portfolio demo app.
          </p>
          <div className={styles.actions}>
            <a
              className={styles.primaryLink}
              href={FIGMA_URL}
              target="_blank"
              rel="noreferrer"
            >
              Open in Figma
              <Arrow />
            </a>
            <a
              className={styles.secondaryLink}
              href="/?path=/docs/components-button--docs"
              target="_top"
            >
              Browse components
            </a>
            <span className={styles.demoSoon} aria-disabled="true">
              App demo coming soon
            </span>
          </div>
        </div>

        <div className={styles.specimen} aria-label="Component preview">
          <div className={styles.specimenHeader}>
            <span>Specimen</span>
            <span>Light</span>
          </div>
          <Card
            className={styles.previewCard}
            variant="editorial"
            eyebrow="Portfolio"
            title="Print clarity for digital products"
            description="Sharp corners, bordered surfaces, and one burgundy accent keep the interface quiet and precise."
            actions={
              <>
                <Button icon={<Arrow />}>View work</Button>
                <Button variant="secondary">About</Button>
              </>
            }
          />
          <div className={styles.buttonRow}>
            <Button size="sm">Primary</Button>
            <Button size="sm" variant="secondary">
              Secondary
            </Button>
            <Button size="sm" variant="ghost">
              Ghost
            </Button>
            <Button size="sm" variant="destructive">
              Delete
            </Button>
          </div>
        </div>
      </section>

      <section className={styles.palette} aria-label="Core colors">
        {palette.map((color) => (
          <div key={color.name} className={styles.swatch}>
            <div className={styles.swatchColor} style={{ background: color.token }} />
            <div className={styles.swatchMeta}>
              <span>{color.name}</span>
              <code>{color.value}</code>
            </div>
          </div>
        ))}
      </section>

      <section className={styles.sections} aria-label="Storybook sections">
        {sections.map((section) => (
          <a
            key={section.index}
            className={styles.sectionCard}
            href={section.href}
            target="_top"
          >
            <span className={styles.sectionIndex}>{section.index}</span>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            <p className={styles.sectionDescription}>{section.description}</p>
            <span className={styles.sectionAction}>
              {section.action}
              <Arrow />
            </span>
          </a>
        ))}
      </section>

      <footer className={styles.footer}>
        <p>
          Source of truth:{' '}
          <a href={FIGMA_URL} target="_blank" rel="noreferrer">
            FOLIO DS in Figma
          </a>
        </p>
        <p>React 19 · React Aria · Storybook 11</p>
      </footer>
    </div>
  );
}

const meta = {
  title: 'Introduction',
  parameters: {
    layout: 'fullscreen',
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.fileUrl,
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Cover: Story = {
  render: () => <CoverPage />,
};
