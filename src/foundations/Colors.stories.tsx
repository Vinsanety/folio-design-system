import type { Meta, StoryObj } from '@storybook/react-vite';
import { FOLIO_FIGMA } from '../figma';

const swatches = [
  ['bg', 'var(--folio-color-bg)'],
  ['surface', 'var(--folio-color-surface)'],
  ['surface-subtle', 'var(--folio-color-surface-subtle)'],
  ['fg', 'var(--folio-color-fg)'],
  ['fg-secondary', 'var(--folio-color-fg-secondary)'],
  ['fg-muted', 'var(--folio-color-fg-muted)'],
  ['border', 'var(--folio-color-border)'],
  ['border-strong', 'var(--folio-color-border-strong)'],
  ['border-control', 'var(--folio-color-border-control)'],
  ['accent', 'var(--folio-color-accent)'],
  ['accent-tint', 'var(--folio-color-accent-tint)'],
  ['success', 'var(--folio-color-success)'],
  ['success-tint', 'var(--folio-color-success-tint)'],
  ['warning', 'var(--folio-color-warning)'],
  ['warning-tint', 'var(--folio-color-warning-tint)'],
  ['danger', 'var(--folio-color-danger)'],
  ['danger-tint', 'var(--folio-color-danger-tint)'],
  ['info', 'var(--folio-color-info)'],
  ['info-tint', 'var(--folio-color-info-tint)'],
] as const;

function ColorGrid() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(9rem, 1fr))',
        gap: '1rem',
        fontFamily: 'var(--folio-font-sans)',
        background: 'var(--folio-color-bg)',
        padding: '1rem',
      }}
    >
      {swatches.map(([name, value]) => (
        <div key={name}>
          <div
            style={{
              height: '4rem',
              borderRadius: 'var(--folio-radius-none)',
              background: value,
              border: '1px solid var(--folio-color-border)',
            }}
          />
          <div style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>
            <div style={{ fontWeight: 500, color: 'var(--folio-color-fg)' }}>{name}</div>
            <code
              style={{ fontSize: '0.75rem', color: 'var(--folio-color-fg-muted)' }}
            >
              {value}
            </code>
          </div>
        </div>
      ))}
    </div>
  );
}

const meta = {
  title: 'Foundations/Colors',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.nodeUrl('6:206'),
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Semantic: Story = {
  render: () => <ColorGrid />,
};
