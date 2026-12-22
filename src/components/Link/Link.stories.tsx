import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from './Link';
import { FOLIO_FIGMA } from '../../figma';

const meta = {
  title: 'Components/Link',
  component: Link,
  tags: ['autodocs'],
  args: {
    children: 'Open Folio docs',
    href: 'https://www.figma.com/design/4B8z2kPPKpDzyjZ9tv5zfI/FOLIO-DS',
    target: '_blank',
  },
  argTypes: {
    children: { control: 'text' },
    href: { control: 'text' },
    isDisabled: { control: 'boolean' },
  },
  parameters: {
    controls: {
      include: ['children', 'href', 'isDisabled'],
    },
    design: {
      type: 'figma',
      url: FOLIO_FIGMA.fileUrl,
    },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: { isDisabled: true },
};
