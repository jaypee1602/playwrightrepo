import { type Meta, type StoryObj } from '@storybook/angular';
import { userEvent, expect, within } from '@storybook/test';

import { TealUISelectComponent } from '@teal-ui';

const meta: Meta<TealUISelectComponent> = {
  title: 'Atomic/Select',
  component: TealUISelectComponent,
  tags: ['autodocs'],
  argTypes: {
    color: {
      options: ['primary'],
      control: { type: 'select' },
      defaultValue: 'primary',
      description: 'Color of the button',
    },
    options: {
      control: { type: 'object' },
      description: 'Options for the select',
    },
    value: {
      control: { type: 'object' },
      description: 'Value or Values of the select',
    },
    name: {
      control: { type: 'text' },
      description: 'Name of the select',
    },
    label: {
      control: { type: 'text' },
      description: 'Label for the select',
    },
    placeholder: {
      control: { type: 'text' },
      description: 'Placeholder for the select',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the select is disabled',
    },
    searchable: {
      control: { type: 'boolean' },
      description: 'Whether the select is searchable',
    },
    searchPlaceholder: {
      control: { type: 'text' },
      description: 'Placeholder for the search input',
    },
    multiple: {
      control: { type: 'boolean' },
      description: 'Whether the select is multiple',
    },
  },
  args: {
    options: [
      { value: '1', text: 'Option 1' },
      { value: '2', text: 'Option 2' },
      { value: '3', text: 'Option 3' },
    ],
    name: 'test',
    placeholder: 'Select an option',
  },
  render: (args) => ({
    props: args,
    styles: [
      `
        tealui-select {
          background-color: #fff; /* This is necessary so that the label is displayed correctly. If the component is used, it should get the color from the parent element */
          margin-bottom: 120px; /* This is necessary so that the select is not hidden by the controls */
        }
      `
    ],
  }),

};

export default meta;

type Story = StoryObj<TealUISelectComponent>;

export const Primary: Story = {
  args: {
    color: 'primary',
  },
  play: async ({ args, canvasElement }) => {

    const canvas = within(canvasElement);

    // const combobox: HTMLInputElement = canvas.queryByRole('combobox');
    const combobox: HTMLDivElement = canvas.queryByRole('content');
    expect(combobox).toBeDefined();

    // should display the placeholder
    expect(combobox.innerText).toBe(args.placeholder);

    // ul.dropdown should not be visible
    expect(canvas.queryAllByRole('listbox')).toHaveLength(0);

    await userEvent.click(canvasElement.querySelector('tealui-select button')!);

    // ul.dropdown should be visible
    expect(canvas.queryAllByRole('listbox')).toHaveLength(1);

    // should display the placeholder
    expect(combobox.innerText).toBe(args.placeholder);

    // click an option
    await userEvent.click(canvas.queryByText('Option 2')!);

    // should display the option
    expect(combobox.innerText).toBe('Option 2');

    // ul.dropdown should auto close
    expect(canvas.queryAllByRole('listbox')).toHaveLength(0);
  },
};

export const Danger: Story = {
  args: {
    color: 'danger',
  },
};

export const Label: Story = {
  args: {
    label: 'Label',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    // ul.dropdown should not be visible
    expect(canvas.queryAllByRole('listbox')).toHaveLength(0);

    await userEvent.click(canvasElement.querySelector('tealui-select button')!);

    // ul.dropdown should be visible
    expect(canvas.queryAllByRole('listbox')).toHaveLength(0);
  },
};


export const OptionStates: Story = {
  args: {
    value: ["3"],
    options: [
      { value: '1', text: 'Option 1' },
      { value: '2', text: 'Option 2', disabled: true },
      { value: '3', text: 'Option 3' },
    ],
  },
  play: async ({ args, canvasElement }) => {

    const canvas = within(canvasElement);

    const combobox: HTMLDivElement = canvas.queryByRole('content');
    expect(combobox).toBeDefined();

    // should display the options
    expect(combobox.innerText).toBe('Option 3');

    // ul.dropdown should not be visible
    expect(canvas.queryAllByRole('listbox')).toHaveLength(0);

    await userEvent.click(canvasElement.querySelector('tealui-select button')!);

    // ul.dropdown should be visible
    expect(canvas.queryAllByRole('listbox')).toHaveLength(1);

    // should display the options
    expect(combobox.innerText).toBe('Option 3');

    // click an disabled option
    await userEvent.click(canvas.queryByText('Option 2')!);

    // should display the option
    expect(combobox.innerText).toBe('Option 3');

    // ul.dropdown should not auto close
    expect(canvas.queryAllByRole('listbox')).toHaveLength(1);

    // click an option
    await userEvent.click(canvas.queryByText('Option 1')!);

    // should display the option
    expect(combobox.innerText).toBe('Option 1');

    // ul.dropdown should auto close
    expect(canvas.queryAllByRole('listbox')).toHaveLength(0);
  },
};

export const OptionWithHighliteStates: Story = {
  args: {
    value: ["3"],
    options: [
      { value: '1', text: 'Option 1', highlightColor: '#FF6633' },
      { value: '2', text: 'Option 2', highlightColor: '#00C580' },
      { value: '3', text: 'Option 3', highlightColor: '#0077FF' },
    ],
  },
};

export const OptionWithLabel: Story = {
  args: {
    value: ["3"],
    options: [
      { value: '1', text: 'Option 1', label: '1247' },
      { value: '2', text: 'Option 2', label: '1874' },
      { value: '3', text: 'Option 3', label: '3965' },
    ],
  },
};



export const Multiple: Story = {
  args: {
    value: ["1", "3"],
    multiple: true,
    options: [
      { value: '1', text: 'Option 1' },
      { value: '2', text: 'Option 2' },
      { value: '3', text: 'Option 3' },
    ],
  },
  play: async ({ args, canvasElement }) => {

    const canvas = within(canvasElement);

    const combobox: HTMLDivElement = canvas.queryByRole('content');
    expect(combobox).toBeDefined();

    // should display the options
    expect(combobox.innerText).toBe('Option 1, Option 3');

    // ul.dropdown should not be visible
    expect(canvas.queryAllByRole('listbox')).toHaveLength(0);

    await userEvent.click(canvasElement.querySelector('tealui-select button')!);

    // ul.dropdown should be visible
    expect(canvas.queryAllByRole('listbox')).toHaveLength(1);

    // should display the options
    expect(combobox.innerText).toBe('Option 1, Option 3');

    // click an option
    await userEvent.click(canvas.queryByText('Option 2')!);

    // should display the option
    expect(combobox.innerText).toBe('Option 1, Option 2, Option 3');

    // ul.dropdown should not auto close
    expect(canvas.queryAllByRole('listbox')).toHaveLength(1);

    // click an option
    await userEvent.click(canvas.queryByText('Option 1')!);

    // should display the option
    expect(combobox.innerText).toBe('Option 2, Option 3');

    // click outside
    await userEvent.click(canvasElement.parentElement);

    // ul.dropdown should close
    expect(canvas.queryAllByRole('listbox')).toHaveLength(0);
  },
};

export const Search: Story = {
  args: {
    label: 'with search',
    searchable: true,
    searchPlaceholder: 'Search...',
    // generate 100 options
    options: new Array(100).fill(0).map((_, i) => ({ value: i.toString(), text: `Option ${i + 1}` })),
  },
  play: async ({ args, canvasElement }) => {

    const canvas = within(canvasElement);

    const combobox: HTMLInputElement = canvas.queryByRole('combobox');
    expect(combobox).toBeDefined();

    // should display the placeholder
    expect(combobox.placeholder).toBe('Select an option');

    // ul.dropdown should not be visible
    expect(canvas.queryAllByRole('listbox')).toHaveLength(0);

    await userEvent.click(canvasElement.querySelector('tealui-select button')!);

    // ul.dropdown should be visible
    expect(canvas.queryAllByRole('listbox')).toHaveLength(1);

    // should display the placeholder
    expect(combobox.placeholder).toBe('Search...');

    // click an option
    await userEvent.click(canvas.queryByText('Option 2')!);

    // should display the option
    expect(combobox.placeholder).toBe('Option 2');

    // ul.dropdown should auto close
    expect(canvas.queryAllByRole('listbox')).toHaveLength(0);
  },
};
