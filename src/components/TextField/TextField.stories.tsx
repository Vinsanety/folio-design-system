import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField';
import { FOLIO_FIGMA } from '../../figma';

const meta = {
  title: 'Components/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: {
    label: 'Email',
    placeholder: 'you@studio.com',
  },
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    description: { control: 'text' },
    errorMessage: { control: 'text' },
    isDisabled: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
  },
  parameters: {
    controls: {
      include: [
        'label',
        'placeholder',
        'description',
        'errorMessage',
        'isDisabled',
        'isInvalid',
      ],
    },
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.fileUrl,
    },
  },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithDescription: Story = {
  args: {
    description: 'We will only use this for project updates.',
  },
};

export const Invalid: Story = {
  args: {
    isInvalid: true,
    errorMessage: 'Enter a valid email address.',
    defaultValue: 'not-an-email',
  },
};

export const Disabled: Story = {
  args: {
    isDisabled: true,
    defaultValue: 'locked@folio.dev',
  },
};
