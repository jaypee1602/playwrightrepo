import type { Meta, StoryObj } from '@storybook/angular';

import { TealUIInfoCardComponent } from '@teal-ui';

const meta: Meta<TealUIInfoCardComponent> = {
  title: 'Atomic/Info Card',
  component: TealUIInfoCardComponent,
  tags: ['autodocs'],
  argTypes: {
    color: {
      options: ['primary', 'secondary', 'danger', 'warning', 'ghost'],
      control: { type: 'select' },
      defaultValue: 'primary',
      description: 'Color of the button',
    },
    size: {
      options: ['small', 'medium', 'large'],
      control: { type: 'select' },
      defaultValue: 'medium',
      description: 'Size of the button',
    },
    label: {
      control: { type: 'text' },
      description: 'Label of the info card',
    },
    text: {
      control: { type: 'text' },
      description: 'Text content of the button',
    },
    icon: {
      control: { type: 'text' },
      description: 'Icon to be displayed on the button as leading icon. if no text is provided, the icon will be centered',
    },
    trailingIcon: {
      control: { type: 'text' },
      description: 'Icon to be displayed on the button as trailing icon',
    },
  },
};

export default meta;

type Story = StoryObj<TealUIInfoCardComponent>;

export const Primary: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    text: '235.236,98 €',
  },
};

export const WithLabel: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    label: 'Saldo',
    text: '235.236,98 €',
  },
};

export const WithIcon: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    icon: 'matLock',
    text: '235.236,98 €',
  },
};