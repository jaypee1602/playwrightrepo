import type { Meta, StoryObj } from '@storybook/angular';

import { TealUISkeletonComponent } from '@teal-ui';

const meta: Meta<TealUISkeletonComponent> = {
  title: 'Atomic/Skeleton',
  component: TealUISkeletonComponent,
  tags: ['autodocs'],
  argTypes: {
    color: {
      options: ['light', 'dark'],
      control: { type: 'select' },
      defaultValue: 'light',
      description: 'Color of the skeleton',
    },
    width: {
      options: ['small', 'medium', 'large', 'full'],
      control: { type: 'select' },
      defaultValue: 'medium',
      description: 'Width of the skeleton',
    },
    height: {
      options: ['small', 'medium', 'large', 'full'],
      control: { type: 'select' },
      defaultValue: 'medium',
      description: 'Height of the skeleton',
    }
  },
};

export default meta;

type Story = StoryObj<TealUISkeletonComponent>;

export const Animated: Story = {
  args: {},
};

export const Static: Story = {
  args: {
    animated: false,
  },
};