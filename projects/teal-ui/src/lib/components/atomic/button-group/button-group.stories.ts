import { argsToTemplate, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';

import { TealUIButtonComponent, TealUIButtonGroupComponent } from '@teal-ui';
import { layouts } from 'chart.js';

const meta: Meta<TealUIButtonGroupComponent> = {
  title: 'Atomic/Button Group',
  component: TealUIButtonGroupComponent,
  decorators: [
    moduleMetadata({
      imports: [TealUIButtonComponent],
    }),
  ],
  argTypes: {
    color: {
      options: ['primary', 'danger', 'warning', 'grey'],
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
    border: {
      options: ['none', 'top', 'bottom'],
      control: { type: 'select' },
      defaultValue: 'none',
      description: 'Border of the button group',
    },
    width: {
      options: ['full', 'auto'],
      control: { type: 'select' },
      defaultValue: 'full',
      description: 'Width of the button group',
    }
  },
  args: {
    spacing: 'none',
    color: 'grey',
    border: 'none',
    width: 'full',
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
    border: 'none',
  },
};

export const Width: Story = {
  parameters: {
    layout: "fullscreen"
  },
  args: {
    border: 'bottom',
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="tw-block tw-p-8 tw-space-y-4">
        <tealui-button-group ${argsToTemplate({ ...args, width: undefined })} width="full">
          <tealui-button ghost="true">1</tealui-button>
          <tealui-button ghost="true" active="true">2</tealui-button>
          <tealui-button ghost="true">3</tealui-button>
          <tealui-button ghost="true">4</tealui-button>
          <tealui-button ghost="true">5</tealui-button>
        </tealui-button-group>
        <tealui-button-group ${argsToTemplate({ ...args, width: undefined })} width="fill">
          <tealui-button ghost="true">1</tealui-button>
          <tealui-button ghost="true" active="true">2</tealui-button>
          <tealui-button ghost="true">3</tealui-button>
          <tealui-button ghost="true">4</tealui-button>
          <tealui-button ghost="true">5</tealui-button>
        </tealui-button-group>
        <tealui-button-group ${argsToTemplate({ ...args, width: undefined })} width="auto">
          <tealui-button ghost="true">1</tealui-button>
          <tealui-button ghost="true" active="true">2</tealui-button>
          <tealui-button ghost="true">3</tealui-button>
          <tealui-button ghost="true">4</tealui-button>
          <tealui-button ghost="true">5</tealui-button>
        </tealui-button-group>
      </div>
  `,
  }),
};


export const TextNavigation: Story = {
  args: {
    border: 'none',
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
    border: 'none',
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
    color: 'primary',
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
    border: 'none',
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
    color: 'primary',
    border: 'all'
  },
};

export const LineNavigation: Story = {
  args: {
    color: 'primary',
    border: 'bottom'
  },
};

export const LargeIconNavigation: Story = {
  args: {
    border: 'none',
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
