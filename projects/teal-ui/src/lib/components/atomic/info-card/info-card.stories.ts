import { argsToTemplate, type Meta, type StoryObj } from '@storybook/angular';

import { TealUIInfoCardComponent } from '@teal-ui';

const meta: Meta<TealUIInfoCardComponent> = {
  title: 'Atomic/Info Card',
  component: TealUIInfoCardComponent,
  tags: ['autodocs'],
  argTypes: {
    color: {
      options: ['primary', 'danger', 'warning', 'blueberry'],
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
    icon: {
      control: { type: 'text' },
      description:
        'Icon to be displayed on the button as leading icon. if no text is provided, the icon will be centered',
    },
    trailingIcon: {
      control: { type: 'text' },
      description: 'Icon to be displayed on the button as trailing icon',
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-info-card ${argsToTemplate(args)}>
        235.236,98 €
      </tealui-info-card>
    `,
  }),
};

export default meta;

type Story = StoryObj<TealUIInfoCardComponent>;

export const Primary: Story = {
  args: {
    color: 'primary',
    size: 'medium',
  },
};

export const Danger: Story = {
  args: {
    color: 'danger',
    size: 'medium',
  },
};

export const Warning: Story = {
  args: {
    color: 'warning',
    size: 'medium',
  },
};

export const Blueberry: Story = {
  args: {
    color: 'blueberry',
    size: 'medium',
  },
};

export const WithLabel: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    label: 'Saldo',
  },
};

export const WithIcon: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    icon: 'matLock',
  },
};

export const WithTrailingIcon: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    trailingIcon: 'matLock',
  },
};
