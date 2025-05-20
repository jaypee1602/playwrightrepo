import { argsToTemplate, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';

import { TealUIButtonComponent, TealUIButtonGroupComponent } from '@teal-ui';

const meta: Meta<TealUIButtonGroupComponent> = {
  title: 'Atomic/Button Group',
  component: TealUIButtonGroupComponent,
  decorators: [
    moduleMetadata({
      imports: [TealUIButtonComponent],
    }),
  ],
  argTypes: {
    borderColor: {
      options: ['primary', 'danger', 'warning', 'ghost', 'grey'],
      control: { type: 'select' },
      defaultValue: 'ghost',
      description: 'Color of the button group border',
    },
    spacing: {
      options: ['none', 'small', 'medium', 'large'],
      control: { type: 'select' },
      defaultValue: 'none',
      description: 'Spacing between buttons',
    },
    padding: {
      options: ['none', 'small', 'medium', 'large'],
      control: { type: 'select' },
      defaultValue: 'none',
      description: 'Padding around the button group',
    },
  },
  args: {
    padding: 'none',
    spacing: 'none',
    borderColor: 'ghost',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button-group ${argsToTemplate(args)}>
        <tealui-button ghost="true" size="medium" icon="matChevronLeft" />
        <tealui-button ghost="true" size="medium" icon="matChevronRight" />
      </tealui-button-group>
  `,
  }),
};

export default meta;

type Story = StoryObj<TealUIButtonGroupComponent>;

export const SimpleIconNavigation: Story = {
  args: {
    borderColor: 'ghost',
  },
};

export const TextNavigation: Story = {
  args: {
    borderColor: 'ghost',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button-group ${argsToTemplate(args)}>
        <tealui-button ghost="true" size="medium">A</tealui-button>
        <tealui-button ghost="true" size="medium">B</tealui-button>
      </tealui-button-group>
  `,
  }),
};

export const Switch: Story = {
  args: {
    borderColor: 'ghost',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button-group ${argsToTemplate(args)}>
        <tealui-button color="primary" size="medium">On</tealui-button>
        <tealui-button ghost="true" size="medium">Off</tealui-button>
      </tealui-button-group>
  `,
  }),
};

export const SwitchWithBorder: Story = {
  args: {
    borderColor: 'primary',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button-group ${argsToTemplate(args)}>
        <tealui-button color="primary" size="medium">On</tealui-button>
        <tealui-button ghost="true" size="medium">Off</tealui-button>
      </tealui-button-group>
  `,
  }),
};

export const ExtendedIconNavigation: Story = {
  args: {
    borderColor: 'ghost',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button-group ${argsToTemplate(args)}>
        <tealui-button ghost="true" size="medium" icon="matKeyboardDoubleArrowLeft" />
        <tealui-button ghost="true" size="medium" icon="matKeyboardArrowLeft" />
        <tealui-button disabled="true" ghost="true" size="medium" icon="matKeyboardArrowRight" />
        <tealui-button disabled="true" ghost="true" size="medium" icon="matKeyboardDoubleArrowRight" />
      </tealui-button-group>
  `,
  }),
};

export const BorderedIconNavigation: Story = {
  args: {
    borderColor: 'primary',
  },
};

export const LargeIconNavigation: Story = {
  args: {
    borderColor: 'ghost',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button-group ${argsToTemplate(args)}>
        <tealui-button ghost="true" size="large" icon="matChevronLeft" />
        <tealui-button ghost="true" size="large" icon="matChevronRight" />
      </tealui-button-group>
  `,
  }),
};
