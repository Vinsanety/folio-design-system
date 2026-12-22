import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { FOLIO_FIGMA } from '../../figma';

const ArrowUpRight = () => (
  <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
    />
  </svg>
);

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Continue',
    variant: 'primary',
    size: 'md',
  },
  argTypes: {
    children: { control: 'text' },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'ghost', 'destructive'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    isDisabled: { control: 'boolean' },
    isPending: { control: 'boolean' },
    icon: { control: false },
  },
  parameters: {
    controls: {
      include: ['children', 'variant', 'size', 'isDisabled', 'isPending'],
    },
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.nodeUrl(FOLIO_FIGMA.buttonsNodeId),
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: 'secondary' },
};

export const Ghost: Story = {
  args: { variant: 'ghost' },
};

export const Destructive: Story = {
  args: { variant: 'destructive', children: 'Delete' },
};

export const Small: Story = {
  args: { size: 'sm' },
};

export const Large: Story = {
  args: { size: 'lg' },
};

export const WithIcon: Story = {
  args: { icon: <ArrowUpRight /> },
};

export const Loading: Story = {
  args: { isPending: true },
};

export const Disabled: Story = {
  args: { isDisabled: true },
};
