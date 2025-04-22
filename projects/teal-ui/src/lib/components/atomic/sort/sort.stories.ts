import { argsToTemplate, Meta, StoryObj } from '@storybook/angular';
import { TealUISortComponent, TealUISort } from './sort.component';

const meta: Meta<TealUISortComponent> = {
  title: 'Atomic/Sort',
  component: TealUISortComponent,
  argTypes: {
    sortDirection: {
      control: {
        type: 'select',
        options: ['asc', 'desc'],
      },
    },
    active: {
      control: {
        type: 'boolean',
      },
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-sort ${argsToTemplate(args)}>
        Test
      </tealui-sort>
    `,
  }),
};

export default meta;

type Story = StoryObj<TealUISortComponent>;

export const Default: Story = {
  args: {
    sortDirection: TealUISort.Ascending,
    active: false,
  },
};
