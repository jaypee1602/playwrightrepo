import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';

import { TealUIButtonComponent, TealUIButtonGroupComponent } from '@teal-ui';

const meta: Meta<TealUIButtonGroupComponent> = {
  title: 'Atomic/Button Group',
  component: TealUIButtonGroupComponent,
  decorators: [
    moduleMetadata({
      imports: [
        TealUIButtonComponent
      ],
    }),
  ],
  tags: ['autodocs'],
  argTypes: {
    color: {
      options: ['primary', 'danger', 'warning', 'ghost'],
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
  },
  args: {},
  render: (args) => ({
    props: args,
    template: `
      <tealui-button-group color="${args.color}" spacing="${args.spacing}">
        <tealui-button color="ghost" size="medium" icon="matChevronLeft" />
        <tealui-button color="ghost" size="medium" icon="matChevronRight" />
      </tealui-button-group>
  `,
  }),
};

export default meta;

type Story = StoryObj<TealUIButtonGroupComponent>;

export const SimpleIconNavigation: Story = {
  args: {
    color: 'ghost',
  },
};

export const TextNavigation: Story = {
  args: {
    color: 'ghost',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button-group color="${args.color}" spacing="${args.spacing}">
        <tealui-button color="ghost" size="medium" text="Back" />
        <tealui-button color="ghost" size="medium" text="Next" />
      </tealui-button-group>
  `,
  }),
};

export const Switch: Story = {
  args: {
    color: 'ghost',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button-group color="${args.color}" spacing="${args.spacing}">
        <tealui-button color="primary" size="medium" text="On" />
        <tealui-button color="ghost" size="medium" text="Off" />
      </tealui-button-group>
  `,
  }),
};

export const SwitchWithBorder: Story = {
  args: {
    color: 'primary',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button-group color="${args.color}" spacing="${args.spacing}">
        <tealui-button color="primary" size="medium" text="On" />
        <tealui-button color="ghost" size="medium" text="Off" />
      </tealui-button-group>
  `,
  }),
};

export const ExtendedIconNavigation: Story = {
  args: {
    color: 'ghost',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button-group color="${args.color}" spacing="${args.spacing}">
        <tealui-button color="ghost" size="medium" icon="matKeyboardDoubleArrowLeft" />
        <tealui-button color="ghost" size="medium" icon="matKeyboardArrowLeft" />
        <tealui-button disabled="true" color="ghost" size="medium" icon="matKeyboardArrowRight" />
        <tealui-button disabled="true" color="ghost" size="medium" icon="matKeyboardDoubleArrowRight" />
      </tealui-button-group>
  `,
  }),
};

export const BorderedIconNavigation: Story = {
  args: {
    color: 'primary',
  },
};

export const LargeIconNavigation: Story = {
  args: {
    color: 'ghost',
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-button-group color="${args.color}" spacing="${args.spacing}">
        <tealui-button color="ghost" size="large" icon="matChevronLeft" />
        <tealui-button color="ghost" size="large" icon="matChevronRight" />
      </tealui-button-group>
  `,
  }),
};
