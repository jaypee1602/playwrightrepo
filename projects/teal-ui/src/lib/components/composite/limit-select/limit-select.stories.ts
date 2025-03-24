import { type Meta, type StoryObj } from '@storybook/angular';
import { expect, fn, userEvent } from '@storybook/test';

import { TealUILimitSelectComponent } from '@teal-ui';

const meta: Meta<TealUILimitSelectComponent> = {
    title: 'Composite/Limit Select',
    component: TealUILimitSelectComponent,
    tags: ['autodocs'],
    argTypes: {
        limit: {
            control: { type: 'number' },
            description: 'The current limit',
        },
        onLimitChange: {
            action: 'limitChanged',
            description: 'Event emitted when the limit changes',
        },
    },
    args: {
        limit: 10,
        onLimitChange: fn(),
    },
    play: async ({ args, canvasElement }) => {

        // dropdown is closed
        const dropdown = canvasElement.querySelector('tealui-select ul.dropdown');
        expect(dropdown).toBeNull();

        // check displayed limit
        const span: HTMLInputElement = canvasElement.querySelector('tealui-select > button > input');
        expect(span.placeholder).toBe('10');

        // open the select
        await userEvent.click(canvasElement.querySelector('tealui-select > button'));

        const dropdownOpen = canvasElement.querySelector('tealui-select ul.dropdown');
        expect(dropdownOpen).not.toBeNull();

        // check the options
        const options = canvasElement.querySelectorAll('tealui-select ul.dropdown li');
        expect(options).toHaveLength(4);

        // check the selected option
        const selectedOption = canvasElement.querySelector('tealui-select ul.dropdown li.active');
        expect(selectedOption).toHaveTextContent('10');

        // select a different option
        await userEvent.click(options[1]);

        // dropdown is closed
        const dropdownAfter = canvasElement.querySelector('tealui-select ul.dropdown');
        expect(dropdownAfter).toBeNull();

        // check displayed limit
        const spanAfter: HTMLInputElement = canvasElement.querySelector('tealui-select > button > input');
        expect(spanAfter.placeholder).toBe('20');

    },
};

export default meta;

type Story = StoryObj<TealUILimitSelectComponent>;

export const Limit: Story = {
    args: {
        limit: 10,
    },
};