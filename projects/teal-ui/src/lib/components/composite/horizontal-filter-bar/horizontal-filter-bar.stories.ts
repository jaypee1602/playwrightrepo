import { type Meta, type StoryObj } from '@storybook/angular';
import { fn, userEvent, waitFor, expect } from '@storybook/test';

import { TealUIHorizontalFilterBarComponent } from '@teal-ui';

const meta: Meta<TealUIHorizontalFilterBarComponent> = {
    title: 'Composite/Horizontal Filter Bar',
    component: TealUIHorizontalFilterBarComponent,
    tags: ['autodocs'],
    argTypes: {
        options: {
            control: { type: 'object' },
            description: 'Options for the select',
        },
        value: {
            control: { type: 'text' },
            description: 'Value of the select',
        },
        onSelectionChanged: { action: 'onSelectionChanged' },

    },
    args: {
        options: [
            { value: '1', label: 'Option 1' },
            { value: '2', label: 'Option 2' },
            { value: '3', label: 'Option 3' },
        ],
        onSelectionChanged: fn(),
    },
    play: async ({ args, canvasElement }) => {

        await userEvent.click(canvasElement.querySelector('button[name="1"]'));
        await waitFor(() => expect(args.onSelectionChanged).toHaveBeenNthCalledWith(1, "1"));

        await userEvent.click(canvasElement.querySelector('button[name=""]'));
        await waitFor(() => expect(args.onSelectionChanged).toHaveBeenNthCalledWith(2, ""));

        // check that disabled options do not trigger the event
        await userEvent.click(canvasElement.querySelector('button[name="5"]'));
        await waitFor(() => expect(args.onSelectionChanged).toHaveBeenCalledTimes(2));

        await userEvent.click(canvasElement.querySelector('button[name="2"]'));
        await waitFor(() => expect(args.onSelectionChanged).toHaveBeenNthCalledWith(3, "2"));

        // jump away from the button to avoid focus on preview
        await userEvent.tab();

    },
};

export default meta;

type Story = StoryObj<TealUIHorizontalFilterBarComponent>;

export const OptionStates: Story = {
    args: {
        value: "3",
        options: [
            { value: '', label: 'All', },
            { value: '1', label: 'January', },
            { value: '2', label: 'February', },
            { value: '3', label: 'March', },
            { value: '4', label: 'April', },
            { value: '5', label: 'May', disabled: true },
            { value: '6', label: 'June', disabled: true },
            { value: '7', label: 'July', },
            { value: '8', label: 'August', },
            { value: '9', label: 'September', },
            { value: '10', label: 'October', },
            { value: '11', label: 'November', },
            { value: '12', label: 'December', },
        ],
    },
};