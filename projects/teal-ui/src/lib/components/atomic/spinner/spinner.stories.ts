import type { Meta, StoryObj } from '@storybook/angular';

import { TealUISpinnerComponent } from '@teal-ui';

const meta: Meta<TealUISpinnerComponent> = {
  title: 'Atomic/Spinner',
  component: TealUISpinnerComponent,
  tags: ['autodocs'],
  argTypes: {  },
};

export default meta;

type Story = StoryObj<TealUISpinnerComponent>;

export const Animated: Story = {
  args: {},
};
