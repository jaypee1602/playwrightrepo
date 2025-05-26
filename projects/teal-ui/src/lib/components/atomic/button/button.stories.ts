import { argsToTemplate, type Meta, type StoryObj } from '@storybook/angular';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';

import { TealUIButtonComponent } from '@teal-ui';

const meta: Meta<TealUIButtonComponent> = {
  title: 'Atomic/Button',
  component: TealUIButtonComponent,
  argTypes: {
    color: {
      options: ['primary', 'secondary', 'danger', 'warning', 'grey'],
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
    active: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'If the button is active',
    },
    disabled: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'If the button is disabled',
    },
    loading: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'If the button is loading',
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
    role: {
      control: { type: 'text' },
      defaultValue: 'button',
      description: 'Role of the button',
    },
    type: {
      options: ['button', 'submit', 'reset'],
      control: { type: 'select' },
      defaultValue: 'button',
      description: 'Type of the button',
    },
    icon: {
      control: { type: 'text' },
      description: `Icon to be displayed on the button as leading icon. 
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
};

export default meta;

type Story = StoryObj<TealUIButtonComponent>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button'));
    await waitFor(() => expect(args.click).toHaveBeenCalled());

    // jump away from the button to avoid focus on preview
    await userEvent.tab();
  },
};

export const Colors: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div class="tw-flex tw-gap-4">
        <tealui-button color="primary" size="medium">Primary</tealui-button>
        <tealui-button color="secondary" size="medium">Secondary</tealui-button>
        <tealui-button color="danger" size="medium">Danger</tealui-button>
        <tealui-button color="warning" size="medium">Warning</tealui-button>
        <tealui-button color="grey" size="medium">Grey</tealui-button>
      </div>
    `,
  }),
};

export const Ghost: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div class="tw-flex tw-gap-4">
        <tealui-button ghost="true" color="primary" size="medium">Primary</tealui-button>
        <tealui-button ghost="true" color="secondary" size="medium">Secondary</tealui-button>
        <tealui-button ghost="true" color="danger" size="medium">Danger</tealui-button>
        <tealui-button ghost="true" color="warning" size="medium">Warning</tealui-button>
        <tealui-button ghost="true" color="grey" size="medium">Grey</tealui-button>
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div class="tw-flex tw-gap-4">
        <tealui-button color="primary" size="small">Small</tealui-button>
        <tealui-button color="primary" size="medium">Medium</tealui-button>
        <tealui-button color="primary" size="large">Large</tealui-button>
      </div>
    `,
  }),
};

export const Icon: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    icon: 'matPlus',
  },
  render: (args) => ({
    props: args,
    template: `
     <div class="tw-flex tw-gap-4">
        <tealui-button icon="monoAdd" ghost="true"></tealui-button>
        <tealui-button icon="monoAdd"></tealui-button>
        <tealui-button icon="monoAdd">Text</tealui-button>
        <tealui-button trailingIcon="monoCircleInformation">Text</tealui-button>
        <tealui-button icon="monoAdd" trailingIcon="monoCircleInformation">Text</tealui-button>
      </div>
    `,
  }),
};

export const Vertical: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    icon: 'matPlus',
    orientation: 'vertical',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button ${argsToTemplate(args)}>
        Test
      </tealui-button>
    `,
  }),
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

export const Loading: Story = {
  args: {
    color: 'primary',
    size: 'medium',
    icon: 'matPlus',
    loading: true,
  },
  play: async ({ canvasElement }) => {
    // expect(getComputedStyle(canvasElement.querySelector('tealui-button')).pointerEvents).toBe('none');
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
