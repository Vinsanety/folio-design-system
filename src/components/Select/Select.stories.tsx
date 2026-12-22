import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';
import { FOLIO_FIGMA } from '../../figma';

const items = [
  { id: 'alpine', label: 'Alpine' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'studio', label: 'Studio' },
];

const meta = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    label: 'Theme preset',
    items,
  },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    isDisabled: { control: 'boolean' },
    items: { control: false },
  },
  parameters: {
    controls: {
      include: ['label', 'placeholder', 'isDisabled'],
    },
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.fileUrl,
    },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithDefault: Story = {
  args: {
    defaultSelectedKey: 'editorial',
  },
};

export const Disabled: Story = {
  args: {
    isDisabled: true,
  },
};
