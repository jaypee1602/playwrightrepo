import type { Meta, StoryObj } from '@storybook/angular';

import { TealUIEmptyComponent } from '@teal-ui';

const meta: Meta<TealUIEmptyComponent> = {
  title: 'Atomic/Empty',
  component: TealUIEmptyComponent,
  tags: ['autodocs'],
  argTypes: {
    message: {
      control: { type: 'text' },
      description: 'Empty message to be displayed',
    },
    image: {
      control: { type: 'text' },
      description: 'Image to be displayed',
    },
    show: {
      control: { type: 'boolean' },
      description: 'Show or hide the empty component',
    },
  },
  args: {
    image: 'https://place-hold.it/463x296/f0f0f0',
    message: 'This is an empty message',
    show: true,
  },
};

export default meta;

type Story = StoryObj<TealUIEmptyComponent>;

export const MessageOnly: Story = {
  args: {
    image: undefined,
    message: 'Keine Resultate',
  },
};

export const ImageOnly: Story = {
  args: {
    image: 'https://place-hold.it/463x296/f0f0f0',
    message: undefined,
  },
};

export const MessageAndImageOnly: Story = {
  args: {
    image: 'https://place-hold.it/463x296/f0f0f0',
    message: 'This is an empty message',
  },
};

export const Hidden: Story = {
  args: {
    show: false,
  },
};
