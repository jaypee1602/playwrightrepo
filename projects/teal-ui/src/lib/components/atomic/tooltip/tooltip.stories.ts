import { argsToTemplate, Meta, moduleMetadata, StoryObj } from '@storybook/angular';
import { expect, userEvent, within } from '@storybook/test';
import { TealUIButtonComponent, TealUITooltipComponent } from '@teal-ui';

const meta: Meta<TealUITooltipComponent> = {
  title: 'Atomic/Tooltip',
  component: TealUITooltipComponent,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    moduleMetadata({
      imports: [TealUIButtonComponent],
    }),
  ],
  argTypes: {
    // orientation: {
    //   options: ['', 'left-top', 'left-bottom', 'right-top', 'right-bottom'],
    //   control: { type: 'select' },
    //   description: 'Orientation of the tooltip panel',
    // },
    tooltip: {
      control: { type: 'text' },
      description: 'Tooltip text',
    },
  },
  args: {
    tooltip: 'I am a tooltip',
  },
  render: (args) => ({
    props: args,
    template: `
      <pre>Posting does not work in Storybook, but otherwise it works.</pre>
      <tealui-tooltip ${argsToTemplate(args)}>
        <p>Hover me</p>
      </tealui-tooltip>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // check if the tooltip is closed
    expect(canvasElement.querySelector('.tealui-tooltip-panel')).toBeNull();

    // click the trigger
    await userEvent.hover(canvas.getByTestId('tooltip-trigger'));

    // check if the tooltip is open
    expect(canvasElement.querySelector('.tealui-tooltip-panel')).not.toBeNull();

    // click outside
    await userEvent.click(canvasElement.parentElement);

    // check if the tooltip is closed
    expect(canvasElement.querySelector('.tealui-tooltip-panel')).toBeNull();
  },
};

export default meta;
type Story = StoryObj<TealUITooltipComponent>;

export const Default: Story = {};
