import type { Meta, StoryObj } from '@storybook/react-vite';
import { FOLIO_FIGMA } from '../figma';

const samples = [
  ['2xl', 'var(--folio-font-size-2xl)', 'Display'],
  ['xl', 'var(--folio-font-size-xl)', 'Title'],
  ['lg', 'var(--folio-font-size-lg)', 'Heading'],
  ['md', 'var(--folio-font-size-md)', 'Body'],
  ['sm', 'var(--folio-font-size-sm)', 'Label / control'],
  ['xs', 'var(--folio-font-size-xs)', 'Caption'],
] as const;

function TypeScale() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        fontFamily: 'var(--folio-font-sans)',
        color: 'var(--folio-color-fg)',
      }}
    >
      {samples.map(([token, size, label]) => (
        <div key={token}>
          <div
            style={{
              fontSize: '0.75rem',
              color: 'var(--folio-color-fg-muted)',
              marginBottom: '0.25rem',
            }}
          >
            {token} · {label}
          </div>
          <div style={{ fontSize: size, lineHeight: 1.3 }}>
            Folio Design System
          </div>
        </div>
      ))}
    </div>
  );
}

const meta = {
  title: 'Foundations/Typography',
  tags: ['autodocs'],
  parameters: {
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.fileUrl,
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

export const Scale: Story = {
  render: () => <TypeScale />,
};
