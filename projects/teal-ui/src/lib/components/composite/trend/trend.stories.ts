import { argsToTemplate, type Meta, type StoryObj } from '@storybook/angular';

import { TealUITrendComponent } from '@teal-ui';

const meta: Meta<TealUITrendComponent> = {
  title: 'Composite/Trend',
  component: TealUITrendComponent,
  argTypes: {
    text: {
      control: {
        type: 'object',
      },
    },
    trend: {
      options: ['UP', 'DOWN', 'STAGNATING'],
      control: { type: 'select' },
      defaultValue: 'UP',
    },

    positive: {
      options: ['UP', 'DOWN'],
      control: { type: 'select' },
      defaultValue: 'UP',
    },
  },
  args: {
    text: ['4%', '1000€'],
    trend: 'UP',
    positive: 'UP',
  },
  render: (args) => ({
    props: args,
    template: `
            <tealui-trend ${argsToTemplate(args)} />
        `,
  }),
};

export default meta;

type Story = StoryObj<TealUITrendComponent>;

export const Default: Story = {
  args: {
    text: ['4%', '1000€'],
    trend: 'UP',
    positive: 'UP',
  },
};
