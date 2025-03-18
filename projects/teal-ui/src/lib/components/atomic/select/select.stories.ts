import { type Meta, type StoryObj } from '@storybook/angular';
import { userEvent, waitFor, within } from '@storybook/test';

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
  },
  args: {
    options: [
      { value: '1', label: 'Option 1' },
      { value: '2', label: 'Option 2' },
      { value: '3', label: 'Option 3' },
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
  // play: async ({ args, canvasElement }) => {

  //   const canvas = within(canvasElement);

  //   await userEvent.click(canvas.getByRole('select'));
  //   await waitFor(() => expect(args.onClick).not.toHaveBeenCalled());

  // },
};


export const OptionStates: Story = {
  args: {
    value: ["3"],
    options: [
      { value: '1', label: 'Option 1' },
      { value: '2', label: 'Option 2', disabled: true },
      { value: '3', label: 'Option 3' },
    ],
  },
};

export const OptionWithHighliteStates: Story = {
  args: {
    value: ["3"],
    options: [
      { value: '1', label: 'Option 1', highlightColor: '#FF6633' },
      { value: '2', label: 'Option 2', highlightColor: '#00C580' },
      { value: '3', label: 'Option 3', highlightColor: '#0077FF' },
    ],
  },
};


export const Multiple: Story = {
  args: {
    value: ["1", "3"],
    multiple: true,
    options: [
      { value: '1', label: 'Option 1' },
      { value: '2', label: 'Option 2' },
      { value: '3', label: 'Option 3' },
    ],
  },
};
