import type { Meta, StoryObj } from '@storybook/react-vite';
import { FOLIO_FIGMA } from '../figma';

const levels = [
  {
    name: 'Level 01 · Base',
    spec: 'Canvas · 1px default border',
    usage: 'Quiet panels on the page canvas.',
    style: {
      background: 'var(--folio-elevation-1-bg)',
      border: 'var(--folio-elevation-1-border-width) solid var(--folio-elevation-1-border)',
    },
  },
  {
    name: 'Level 02 · Raised',
    spec: 'Surface · 1px default border',
    usage: 'Cards and distinct content groups.',
    style: {
      background: 'var(--folio-elevation-2-bg)',
      border: 'var(--folio-elevation-2-border-width) solid var(--folio-elevation-2-border)',
    },
  },
  {
    name: 'Level 03 · Emphasized',
    spec: 'Surface · 2px strong border',
    usage: 'Panels that need a stronger boundary.',
    style: {
      background: 'var(--folio-elevation-3-bg)',
      border: 'var(--folio-elevation-3-border-width) solid var(--folio-elevation-3-border)',
    },
  },
] as const;

function ElevationSpecimens() {
  return (
    <div
      style={{
        display: 'grid',
        gap: '1.5rem',
        fontFamily: 'var(--folio-font-sans)',
        color: 'var(--folio-color-fg)',
        background: 'var(--folio-color-bg)',
        padding: '1.5rem',
      }}
    >
      <p style={{ margin: 0, color: 'var(--folio-color-fg-secondary)', maxWidth: '36rem' }}>
        Create depth with surface contrast and borders, not shadows. Use the lowest
        level that separates the content. Interactive controls use the separate control
        border token.
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))',
          gap: '1rem',
        }}
      >
        {levels.map((level) => (
          <div key={level.name}>
            <div
              style={{
                ...level.style,
                minHeight: '7rem',
                padding: '1rem',
                borderRadius: 'var(--folio-radius-none)',
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '0.875rem' }}>{level.name}</div>
              <div
                style={{
                  marginTop: '0.35rem',
                  fontSize: '0.75rem',
                  color: 'var(--folio-color-fg-muted)',
                }}
              >
                {level.spec}
              </div>
            </div>
            <p
              style={{
                margin: '0.5rem 0 0',
                fontSize: '0.875rem',
                color: 'var(--folio-color-fg-secondary)',
              }}
            >
              {level.usage}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const meta = {
  title: 'Foundations/Elevation',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.nodeUrl('6:221'),
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Levels: Story = {
  render: () => <ElevationSpecimens />,
};
