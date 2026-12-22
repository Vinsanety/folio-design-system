import type { Meta, StoryObj } from '@storybook/react-vite';
import { FOLIO_FIGMA } from '../figma';

const spaces = [
  ['space/4', 'var(--folio-space-1)'],
  ['space/8', 'var(--folio-space-2)'],
  ['space/12', 'var(--folio-space-3)'],
  ['space/16', 'var(--folio-space-4)'],
  ['space/24', 'var(--folio-space-6)'],
  ['space/32', 'var(--folio-space-8)'],
  ['space/48', 'var(--folio-space-12)'],
  ['space/64', 'var(--folio-space-16)'],
  ['space/96', 'var(--folio-space-24)'],
] as const;

const radii = [
  ['0', 'var(--folio-radius-none)'],
  ['2', 'var(--folio-radius-sm)'],
  ['4', 'var(--folio-radius-md)'],
  ['8', 'var(--folio-radius-lg)'],
] as const;

function SpacingScale() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        fontFamily: 'var(--folio-font-sans)',
        color: 'var(--folio-color-fg)',
        background: 'var(--folio-color-bg)',
        padding: '1rem',
      }}
    >
      <p style={{ margin: 0, color: 'var(--folio-color-fg-secondary)' }}>
        A measured rhythm from compact details to full section breaks. Default to
        sharp corners; round only when the element calls for it.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {spaces.map(([name, value]) => (
          <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <code style={{ width: '5.5rem', fontSize: '0.75rem' }}>{name}</code>
            <div
              style={{
                height: '1rem',
                width: value,
                background: 'var(--folio-color-accent)',
              }}
            />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {radii.map(([label, value]) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div
              style={{
                width: '3.5rem',
                height: '3.5rem',
                border: '1px solid var(--folio-color-border-strong)',
                borderRadius: value,
                background: 'var(--folio-color-surface)',
              }}
            />
            <code style={{ fontSize: '0.75rem' }}>{label}px</code>
          </div>
        ))}
      </div>
    </div>
  );
}

const meta = {
  title: 'Foundations/Spacing',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.nodeUrl('6:216'),
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Scale: Story = {
  render: () => <SpacingScale />,
};
