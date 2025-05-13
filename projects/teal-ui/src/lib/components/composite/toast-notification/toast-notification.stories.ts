import { type Meta, type StoryObj } from '@storybook/angular';
import { expect, fn, userEvent, waitFor } from '@storybook/test';

import { TealUIToastComponent } from '@teal-ui';

const meta: Meta<TealUIToastComponent> = {
  title: 'Composite/Toast',
  component: TealUIToastComponent,
  argTypes: {
    action: {
      control: { type: 'text' },
      description: 'The label for the action button',
    },
    message: {
      control: { type: 'text' },
      description: 'The message to display',
    },
    title: {
      control: { type: 'text' },
      description: 'The title to display',
    },
    type: {
      options: ['success', 'info', 'error', 'warning'],
      control: { type: 'select' },
      defaultValue: 'success',
    },
    actionPressed: {
      action: 'actionPressed',
      description: 'Event emitted when the action button is clicked',
    },
    closed: {
      action: 'close',
      description: 'Event emitted when the close button is clicked',
    },
  },
  args: {
    actionPressed: fn(),
    closed: fn(),
    title: 'Notification Title',
    message: 'Notification message',
  },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.close-button'));
    await waitFor(() => expect(args.closed).toHaveBeenCalled());
  },
};

export default meta;

type Story = StoryObj<TealUIToastComponent>;

export const Success: Story = {
  args: {
    type: 'success',
  },
};

export const Info: Story = {
  args: {
    type: 'info',
  },
};

export const Error: Story = {
  args: {
    type: 'error',
  },
};

export const Warning: Story = {
  args: {
    type: 'warning',
  },
};

export const withAction: Story = {
  args: {
    action: 'Action',
  },
  play: async ({ args, canvasElement }) => {
    await userEvent.click(canvasElement.querySelector('.action-button'));
    await waitFor(() => expect(args.actionPressed).toHaveBeenCalled());
  },
};
