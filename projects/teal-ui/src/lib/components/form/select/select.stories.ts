import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { argsToTemplate, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';

import { TealUIButtonComponent, TealUISelectComponent, TealUISelectOption } from '@teal-ui';

const meta: Meta<TealUISelectComponent> = {
  title: 'Form/Select',
  component: TealUISelectComponent,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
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
    changed: { action: 'changed' },
  },
  args: {
    options: [
      { value: '1', text: 'Option 1' },
      { value: '2', text: 'Option 2' },
      { value: '3', text: 'Option 3' },
    ],
    name: 'test',
    placeholder: 'Select an option',
    changed: fn(),
  },
};

export default meta;

type Story = StoryObj<TealUISelectComponent>;

export const Default: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.parentElement;

    const input = canvas.getByRole('input');
    expect(input).toBeDefined();

    // should display the placeholder
    expect(input).toHaveAttribute('placeholder', args.placeholder);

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

    // // should display the placeholder
    expect(input).toHaveAttribute('placeholder', args.placeholder);

    // List should be visible
    const list = within(root).getByRole('listbox');
    expect(list).toBeDefined();

    // check items
    const items = within(list).getAllByRole('option');
    expect(items).toHaveLength(3);

    // click an option
    await userEvent.click(within(root).queryByText('Option 2'));

    // onChange should be called
    await waitFor(() => expect(args.changed).toHaveBeenCalledWith(['2']));

    // input should display the selected option
    expect(input).toHaveValue('Option 2');

    // popover should not be visible
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);
  },
};

export const NoItems: Story = {
  args: {
    options: [],
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.parentElement;

    const input = canvas.getByRole('input');
    expect(input).toBeDefined();

    // should display the placeholder
    expect(input).toHaveAttribute('placeholder', args.placeholder);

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

    // // should display the placeholder
    expect(input).toHaveAttribute('placeholder', args.placeholder);

    // List should be visible
    const list = within(root).getByRole('listbox');
    expect(list).toBeDefined();

    // check no items
    const noItems = within(list).getByText('No entries found');
    expect(noItems).toBeDefined();
  },
};

export const Label: Story = {
  args: {
    label: 'Label',
  },
};

export const Hint: Story = {
  args: {
    hint: 'This is a hint',
  },
};

export const Placeholder: Story = {
  args: {
    placeholder: 'Type something...',
  },
};

export const Clearable: Story = {
  args: {
    clearable: true,
    value: '1',
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.parentElement;

    const input = canvas.getByRole('input');
    expect(input).toBeDefined();

    // should display the placeholder
    expect(input).toHaveAttribute('placeholder', args.placeholder);

    // input should display the selected option
    expect(input).toHaveValue('Option 1');

    // should display the clear button
    expect(within(canvasElement).getByRole('button')).toBeDefined();

    // click the clear button
    await userEvent.click(canvas.getByRole('button'));

    // onChange should be called
    await waitFor(() => expect(args.changed).toHaveBeenCalledWith([]));

    // input should display the selected option
    expect(input).toHaveValue('');

    // popover should not be visible
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    clearable: true,
    value: 'Hello World',
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.parentElement;

    const input = canvas.getByRole('input');
    expect(input).toBeDefined();

    // should display the placeholder
    expect(input).toHaveAttribute('placeholder', args.placeholder);

    // popover should not be visible
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    // test click in the input
    await userEvent.click(input);
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    // click the button
    await userEvent.click(canvasElement.querySelector('.popover-trigger')!);
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    // onChange should not be called
    await waitFor(() => expect(args.changed).toHaveBeenCalledTimes(0));
  },
};

export const Ghost: Story = {
  args: {
    ghost: true,
  },
};

export const LeadingText: Story = {
  args: {
    leading: 'Min',
  },
};

export const LeadingIcon: Story = {
  args: {
    leadingIcon: 'monoUser',
  },
};

export const Background: Story = {
  args: {
    background: 'blue',
  },
};

export const OptionStates: Story = {
  args: {
    value: ['3'],
    options: [
      { value: '1', text: 'Option 1' },
      { value: '2', text: 'Option 2', disabled: true },
      { value: '3', text: 'Option 3' },
    ],
  },
};

export const OptionWithHighlightStates: Story = {
  args: {
    value: ['3'],
    options: [
      { value: '1', text: 'Option 1', highlightColor: '#FF6633' },
      { value: '2', text: 'Option 2', highlightColor: '#00C580' },
      { value: '3', text: 'Option 3', highlightColor: '#0077FF' },
    ],
  },
};

export const OptionWithLabel: Story = {
  args: {
    value: ['3'],
    options: [
      { value: '1', text: 'Option 1', label: '1247' },
      { value: '2', text: 'Option 2', label: '1874' },
      { value: '3', text: 'Option 3', label: '3965' },
    ],
  },
};

export const Multiple: Story = {
  args: {
    value: ['1', '3'],
    multiple: true,
    options: [
      { value: '1', text: 'Option 1' },
      { value: '2', text: 'Option 2' },
      { value: '3', text: 'Option 3' },
    ],
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.parentElement;

    const input = canvas.getByRole('input');
    expect(input).toBeDefined();

    // should display the placeholder
    expect(input).toHaveAttribute('placeholder', args.placeholder);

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

    // // should display the placeholder
    expect(input).toHaveAttribute('placeholder', args.placeholder);

    // click an option
    await userEvent.click(within(root).queryByText('Option 2'));

    // check the selected options
    const opt1 = within(root).getByText('Option 1');
    const opt1Parent = opt1.closest('[role="option"]');
    expect(opt1Parent).toBeDefined();
    expect(opt1Parent).toHaveAttribute('selected', 'true');
    expect(opt1Parent).toHaveAttribute('aria-selected', 'true');

    expect(within(root).queryByText('Option 2')).toBeDefined();
    expect(within(root).queryByText('Option 3')).toBeDefined();

    // popover should stay visible
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(1);

    // click an option
    await userEvent.click(within(root).queryByText('Option 3'));

    // close the popover
    await userEvent.click(canvasElement.querySelector('.popover-trigger')!);

    // onChange should be called
    await waitFor(() => expect(args.changed).toHaveBeenCalledWith(['1', '2']));

    // input should display the selected option
    expect(input).toHaveValue('Option 1, Option 2');
  },
};

export const Search: Story = {
  args: {
    label: 'with search',
    searchable: true,
    searchPlaceholder: 'Search...',
    value: '3',
    // generate 100 options
    options: new Array(100).fill(0).map((_, i) => ({ value: (i + 1).toString(), text: `Option ${i + 1}` })),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvasElement.parentElement;

    const input = canvas.getByRole('input');
    expect(input).toBeDefined();

    // should display the placeholder
    expect(input).toHaveAttribute('placeholder', args.placeholder);

    // popover should not be visible
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    // test click in the input
    await userEvent.click(input);
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(1);

    // input should display the selected option
    expect(input).toHaveValue('');

    // input should have focus
    expect(document.activeElement).toBe(input);

    // List should be visible
    const list = within(root).getByRole('listbox');
    expect(list).toBeDefined();

    // check items
    const items = within(list).getAllByRole('option');
    expect(items).toHaveLength(100);

    // Type in the search input
    await userEvent.type(input, 'Option 2', {
      skipAutoClose: true,
      skipClick: true,
      skipHover: true,
      delay: 10,
    });

    const itemsAfterFilter = within(list).getAllByRole('option');
    expect(itemsAfterFilter).toHaveLength(11);

    await userEvent.type(input, '1', {
      skipAutoClose: true,
      skipClick: true,
      skipHover: true,
      delay: 10,
    });

    const itemsAfterFilterOne = within(list).getAllByRole('option');
    expect(itemsAfterFilterOne).toHaveLength(1);

    // click an option
    await userEvent.click(within(root).queryByText('Option 21'));

    // onChange should be called
    await waitFor(() => expect(args.changed).toHaveBeenCalledWith(['21']));

    // input should display the selected option
    expect(input).toHaveValue('Option 21');

    // popover should not be visible
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);
  },
};

@Component({
  selector: 'tealui-storybook-select-reactive-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TealUISelectComponent, TealUIButtonComponent, ReactiveFormsModule, CommonModule],
  template: `
    <form [formGroup]="myGroup" class="tw-flex tw-flex-row tw-items-center tw-gap-4">
      <div class="tw-flex tw-flex-col tw-items-center tw-gap-2">
        <tealui-select
          [options]="options"
          formControlName="greeting"
          hint="Greeting"
          [error]="getError('greeting')"
          ${argsToTemplate({})}
        />
        <span>Value: {{ myGroup.get('greeting')?.value }}</span>
        <span>Error: {{ myGroup.get('greeting')?.errors | json }}</span>
        <span>Touched: {{ myGroup.get('greeting')?.touched }}</span>
        <tealui-button (click)="setGreeting()">Set Greeting</tealui-button>
      </div>
    </form>
  `,
})
class ReactiveFormsComponent {
  options: TealUISelectOption[] = [
    { value: 'hey', text: 'Hey!' },
    { value: 'hello', text: 'Hello World!' },
    { value: 'up', text: 'Whats up' },
  ];

  myGroup = new FormGroup({
    greeting: new FormControl('hey', {
      validators: [
        (control: FormControl) => {
          return control.value ? null : { required: true };
        },
      ],
      asyncValidators: [],
      updateOn: 'change',
    }),
  });

  setGreeting() {
    this.myGroup.get('greeting')?.setValue('hello');
  }

  getError(controlName: string) {
    const e = this.myGroup.get(controlName)?.errors;
    if (e?.required) return 'Required';
    return e !== null;
  }
}

export const ReactiveForms: Story = {
  decorators: [
    moduleMetadata({
      imports: [ReactiveFormsComponent, ReactiveFormsModule],
    }),
  ],
  render: (args) => ({
    props: {
      ...args,
    },
    template: `<tealui-storybook-select-reactive-form />`,
  }),
  args: {
    value: '',
  },
};
