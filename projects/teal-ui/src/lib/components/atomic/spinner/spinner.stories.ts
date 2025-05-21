import type { Meta, StoryObj } from '@storybook/angular';

import { TealUISpinnerComponent } from '@teal-ui';

const meta: Meta<TealUISpinnerComponent> = {
  title: 'Atomic/Spinner',
  component: TealUISpinnerComponent,
  argTypes: {},
};

export default meta;

type Story = StoryObj<TealUISpinnerComponent>;

export const Animated: Story = {
  args: {},
};
