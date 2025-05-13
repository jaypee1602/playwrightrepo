import { type Meta, type StoryObj } from '@storybook/angular';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';

import { TealUILimitSelectComponent } from '@teal-ui';

const meta: Meta<TealUILimitSelectComponent> = {
  title: 'Composite/Limit Select',
  component: TealUILimitSelectComponent,
  argTypes: {
    limit: {
      control: { type: 'number' },
      description: 'The current limit',
    },
    translate: {
      type: 'function',
      control: false,
      description: 'Function to translate the limit',
    },
    limitChanged: {
      action: 'limitChanged',
      description: 'Event emitted when the limit changes',
    },
  },
  args: {
    limit: 10,
    translate: (limit: number) => {
      return `${limit} items per page`;
    },
    limitChanged: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.parentElement;

    const input = canvas.getByRole('input');
    expect(input).toBeDefined();

    // popover should not be visible
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    // test click in the input
    await userEvent.click(input);
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(1);

    // click backdrop
    await userEvent.click(root.querySelector('.cdk-overlay-backdrop'));
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    // click the button
    await userEvent.click(canvasElement.querySelector('.popover-trigger')!);
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(1);

    // List should be visible
    const list = within(root).getByRole('listbox');
    expect(list).toBeDefined();

    // check items
    const items = within(list).getAllByRole('option');
    expect(items).toHaveLength(4);

    // click an option
    await userEvent.click(within(root).queryByText('20'));

    // onChange should be called
    await waitFor(() => expect(args.limitChanged).toHaveBeenCalledWith(20));

    // input should display the selected option
    expect(input).toHaveValue('20 items per page');

    // popover should not be visible
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);
  },
};

export default meta;

type Story = StoryObj<TealUILimitSelectComponent>;

export const Limit: Story = {};
