import { argsToTemplate, Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';
import { TealUIButtonComponent, TealUIPopoverComponent } from '@teal-ui';

const meta: Meta<TealUIPopoverComponent> = {
  title: 'Atomic/Popover',
  component: TealUIPopoverComponent,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [TealUIButtonComponent],
    }),
  ],
  argTypes: {
    orientation: {
      options: ["", 'left-top', 'left-bottom', 'right-top', 'right-bottom'],
      control: { type: 'select' },
      description: 'Orientation of the popover panel',
    },
  },
  render: (args) => ({
    props: args,
    template: `
      <tealui-popover [trigger]="triggerTemplate" ${argsToTemplate(args)}>
        <ng-template #triggerTemplate>
          <tealui-button>Click Me!</tealui-button>
        </ng-template>
        <p>This is the popover content!</p>
      </tealui-popover>
    `,
  }),
};

export default meta;
type Story = StoryObj<TealUIPopoverComponent>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    // check if the popover is closed
    expect(canvasElement.querySelector('.tealui-popover-panel')).toBeNull();

    // click the trigger
    await userEvent.click(canvas.getByTestId('popover-trigger'));

    // check if the popover is open
    expect(canvasElement.querySelector('.tealui-popover-panel')).not.toBeNull();

    // click outside
    await userEvent.click(canvasElement.parentElement);

    // check if the popover is closed
    expect(canvasElement.querySelector('.tealui-popover-panel')).toBeNull();
  },
};

export const Menu: Story = {
  render: (args) => ({
    props: args,
    template: `
      <a href="/?path=/docs/composite-menu--docs">To see an example, take a look at the Menu component. Click here for the component.</a>
    `,
  }),
};

export const FilterMenu: Story = {
  render: (args) => ({
    props: args,
    template: `
      <a href="/?path=/docs/composite-filter--docs">To see an example, take a look at the FilterMenu component. Click here for the component.</a>
    `,
  }),
};

export const Modal: Story = {
  render: (args) => ({
    props: args,
    template: `
      <a href="/?path=/docs/services-modal--docs">To see an example, take a look at the Modal component. Click here for the service.</a>
    `,
  }),
};

export const Select: Story = {
  render: (args) => ({
    props: args,
    template: `
      <a href="/?path=/docs/atomic-select--docs">To see an example, take a look at the Select component. Click here for the component.</a>
    `,
  }),
};

export const Tooltip: Story = {
  render: (args) => ({
    props: args,
    template: `
      <a href="/?path=/docs/atomic-tooltip--docs">To see an example, take a look at the Select component. Click here for the component.</a>
    `,
  }),
};