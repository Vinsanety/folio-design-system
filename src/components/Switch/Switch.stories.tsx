import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from './Switch';
import { FOLIO_FIGMA } from '../../figma';

const meta = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: {
    children: 'Dark mode',
  },
  argTypes: {
    children: { control: 'text' },
    isDisabled: { control: 'boolean' },
    defaultSelected: { control: 'boolean' },
  },
  parameters: {
    controls: {
      include: ['children', 'defaultSelected', 'isDisabled'],
    },
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.fileUrl,
    },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  args: { defaultSelected: true },
};

export const Disabled: Story = {
  args: { isDisabled: true },
};
