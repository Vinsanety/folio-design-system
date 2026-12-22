import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';
import { FOLIO_FIGMA } from '../../figma';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: {
    children: 'Accept terms',
  },
  argTypes: {
    children: { control: 'text' },
    isDisabled: { control: 'boolean' },
    isIndeterminate: { control: 'boolean' },
    defaultSelected: { control: 'boolean' },
  },
  parameters: {
    controls: {
      include: ['children', 'defaultSelected', 'isIndeterminate', 'isDisabled'],
    },
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.fileUrl,
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selected: Story = {
  args: { defaultSelected: true },
};

export const Indeterminate: Story = {
  args: { isIndeterminate: true, children: 'Select all' },
};

export const Disabled: Story = {
  args: { isDisabled: true, defaultSelected: true },
};
