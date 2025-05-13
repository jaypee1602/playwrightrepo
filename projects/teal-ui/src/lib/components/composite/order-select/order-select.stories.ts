import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { type Meta, type StoryObj } from '@storybook/angular';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';

import { TealUIOrderSelectComponent } from '@teal-ui';

const meta: Meta<TealUIOrderSelectComponent> = {
  title: 'Composite/Order Select',
  component: TealUIOrderSelectComponent,
  argTypes: {
    order: {
      control: { type: 'select' },
      description: 'The current order',
      options: [PageOrder.Ascending, PageOrder.Descending],
    },
    labelAscending: {
      control: { type: 'text' },
      description: 'The label for the ascending option',
    },
    labelDescending: {
      control: { type: 'text' },
      description: 'The label for the descending option',
    },
    orderChanged: {
      action: 'orderChanged',
      description: 'Event emitted when the order changes',
    },
  },
  args: {
    order: PageOrder.Ascending,
    labelAscending: 'Ascending',
    labelDescending: 'Descending',
    orderChanged: fn(),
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
    expect(items).toHaveLength(2);

    // click an option
    await userEvent.click(within(root).queryByText('Descending'));

    // onChange should be called
    await waitFor(() => expect(args.orderChanged).toHaveBeenCalledWith(PageOrder.Descending));

    // input should display the selected option
    expect(input).toHaveValue('Descending');

    // popover should not be visible
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);
  },
};

export default meta;

type Story = StoryObj<TealUIOrderSelectComponent>;

export const Order: Story = {
  args: {
    order: PageOrder.Ascending,
  },
};
