import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { type Meta, type StoryObj } from '@storybook/angular';
import { expect, fn, userEvent } from '@storybook/test';

import { TealUIOrderSelectComponent } from '@teal-ui';

const meta: Meta<TealUIOrderSelectComponent> = {
    title: 'Composite/Order Select',
    component: TealUIOrderSelectComponent,
    tags: ['autodocs'],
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
        onOrderChange: {
            action: 'orderChanged',
            description: 'Event emitted when the order changes',
        },
    },
    args: {
        order: PageOrder.Ascending,
        labelAscending: 'Ascending',
        labelDescending: 'Descending',
        onOrderChange: fn(),
    },
    play: async ({ args, canvasElement }) => {

        // dropdown is closed
        const dropdown = canvasElement.querySelector('tealui-select ul.dropdown');
        expect(dropdown).toBeNull();

        // check displayed limit
        const span: HTMLInputElement = canvasElement.querySelector('tealui-select > button > input');
        expect(span.placeholder).toBe(args.labelAscending);

        // open the select
        await userEvent.click(canvasElement.querySelector('tealui-select > button'));

        const dropdownOpen = canvasElement.querySelector('tealui-select ul.dropdown');
        expect(dropdownOpen).not.toBeNull();

        // check the options
        const options = canvasElement.querySelectorAll('tealui-select ul.dropdown li');
        expect(options).toHaveLength(2);

        // check the selected option
        const selectedOption = canvasElement.querySelector('tealui-select ul.dropdown li.active');
        expect(selectedOption).toHaveTextContent(args.labelAscending);

        // select a different option
        await userEvent.click(options[1]);

        // dropdown is closed
        const dropdownAfter = canvasElement.querySelector('tealui-select ul.dropdown');
        expect(dropdownAfter).toBeNull();

        // check displayed limit
        const spanAfter:HTMLInputElement = canvasElement.querySelector('tealui-select > button > input');
        expect(spanAfter.placeholder).toBe(args.labelDescending);

    },
};

export default meta;

type Story = StoryObj<TealUIOrderSelectComponent>;

export const Order: Story = {
    args: {
        order: PageOrder.Ascending,
    },
};