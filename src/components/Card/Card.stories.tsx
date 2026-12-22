import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './Card';
import { Button } from '../Button/Button';
import { FOLIO_FIGMA } from '../../figma';

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    eyebrow: 'Collection',
    title: 'Reading lists',
    description: 'Save and organize sources for your next article.',
    variant: 'basic',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['basic', 'image', 'actions', 'editorial'],
    },
    title: { control: 'text' },
    description: { control: 'text' },
    eyebrow: { control: 'text' },
    emphasized: { control: 'boolean' },
    actions: { control: false },
    mediaSrc: { control: false },
  },
  parameters: {
    controls: {
      include: ['variant', 'eyebrow', 'title', 'description', 'emphasized'],
    },
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.fileUrl,
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {};

export const WithActions: Story = {
  args: {
    variant: 'actions',
    actions: (
      <>
        <Button size="sm" variant="primary">
          Open
        </Button>
        <Button size="sm" variant="secondary">
          Share
        </Button>
      </>
    ),
  },
};

export const Editorial: Story = {
  args: {
    variant: 'editorial',
    eyebrow: 'Feature',
    title: 'Print clarity for digital products',
    description:
      'Warm paper surfaces, dark ink, and a restrained burgundy accent for editorial interfaces.',
    actions: (
      <Button size="sm" variant="secondary">
        Read more
      </Button>
    ),
  },
};

export const Emphasized: Story = {
  args: {
    emphasized: true,
    title: 'Needs a stronger boundary',
  },
};
