import { argsToTemplate, type Meta, type StoryObj } from '@storybook/angular';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';

import { TealUIButtonComponent } from '@teal-ui';

const meta: Meta<TealUIButtonComponent> = {
  title: 'Atomic/Button',
  component: TealUIButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    color: {
      options: ['primary', 'secondary', 'danger', 'warning'],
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
    disabled: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'If the button is disabled',
    },
    ghost: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'If the button is ghost mode',
    },
    round: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'If the button is round',
    },
    type: {
      options: ['button', 'submit', 'reset'],
      control: { type: 'select' },
      defaultValue: 'button',
      description: 'Type of the button',
    },
    icon: {
      control: { type: 'text' },
      description:
        `Icon to be displayed on the button as leading icon. 
        These icon libraries are supported: Bootstrap, Heroicons (baseline, solid), Material (baseline, outline) and Mono.
        If no text is provided, the icon will be centered`,
    },
    trailingIcon: {
      control: { type: 'text' },
      description: 'Icon to be displayed on the button as trailing icon',
    },
    click: { action: 'click' },
  },
  args: {
    ghost: false,
    color: 'primary',
    size: 'medium',
    disabled: false,
    round: false,
    type: 'button',
    icon: '',
    trailingIcon: '',
    click: fn(),
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button ${argsToTemplate(args)}>
        Test
      </tealui-button>
    `,
  }),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button'));
    await waitFor(() => expect(args.click).toHaveBeenCalled());

    // jump away from the button to avoid focus on preview
    await userEvent.tab();
  },
};

export default meta;

type Story = StoryObj<TealUIButtonComponent>;

export const Primary: Story = {
  args: {
    color: 'primary',
    size: 'medium',
  },
};

export const Secondary: Story = {
  args: {
    color: 'secondary',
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

export const Ghost: Story = {
  args: {
    color: 'primary',
    ghost: true,
    size: 'medium',
  },
};

export const GhostDanger: Story = {
  args: {
    color: 'danger',
    ghost: true,
    size: 'medium',
  },
};

export const Small: Story = {
  args: {
    color: 'primary',
    size: 'small',
  },
};

export const Large: Story = {
  args: {
    color: 'primary',
    size: 'large',
  },
};

export const Disabled: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    expect(getComputedStyle(canvasElement.querySelector('tealui-button')).pointerEvents).toBe('none');
  },
};

export const WithIcon: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    icon: 'matPlus',
  },
};

export const IconOnly: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    icon: 'monoAdd',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button ${argsToTemplate(args)} />
    `,
  }),
};

export const IconOnlyGhost: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    icon: 'matPlus',
    ghost: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button ${argsToTemplate(args)} />
    `,
  }),
};

export const WithTrailingIcon: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    trailingIcon: 'matChevronRight',
  },
};

export const WithBothIcons: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    icon: 'matPlus',
    trailingIcon: 'matHelp',
  },
};

export const Round: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    icon: 'matPlus',
    round: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button ${argsToTemplate(args)} />
    `,
  }),
};
