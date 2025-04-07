import type { Meta, StoryObj } from '@storybook/angular';

import { TealUIErrorComponent } from '@teal-ui';

const meta: Meta<TealUIErrorComponent> = {
  title: 'Atomic/Error',
  component: TealUIErrorComponent,
  tags: ['autodocs'],
  argTypes: {
    message: {
      control: { type: 'text' },
      description: 'Error message to be displayed',
    },
    image: {
      control: { type: 'text' },
      description: 'Image to be displayed',
    },
    show: {
      control: { type: 'boolean' },
      description: 'Show or hide the error component',
    },
    color: {
      options: ['default', 'danger', 'warning'],
      control: { type: 'select' },
      defaultValue: 'default',
      description: 'Color of the error message',
    },
  },
  args: {
    message: 'This is an error message',
    show: true,
    color: 'default',
  },
};

export default meta;

type Story = StoryObj<TealUIErrorComponent>;

export const MessageOnly: Story = {
  args: {
    image: undefined,
    message: 'Oppps! Something went wrong',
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
    message: 'This is an error message',
  },
};

export const Hidden: Story = {
  args: {
    show: false,
  },
};

export const Danger: Story = {
  args: {
    color: 'danger',
  },
};

export const Warning: Story = {
  args: {
    color: 'warning',
  },
};
