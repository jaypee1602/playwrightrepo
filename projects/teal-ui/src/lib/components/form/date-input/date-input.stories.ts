import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { argsToTemplate, type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';

import { TealUIButtonComponent, TealUIDateInputComponent } from '@teal-ui';
import { DatePickerGranularity } from '../../composite/date-picker/date-picker.interface';
import { formatValue, parseValue } from './date-input.utils';

const meta: Meta<TealUIDateInputComponent> = {
  title: 'Form/Date Input',
  component: TealUIDateInputComponent,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    // Input
    disabled: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'If the input is disabled',
    },
    ghost: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'If the input is ghost mode',
    },
    value: {
      control: 'date',
      description: 'The selected date or date range',
    },
    label: {
      control: { type: 'text' },
      description: 'Label for the input',
    },
    clearable: {
      control: { type: 'boolean' },
      defaultValue: true,
      description: 'If the input is clearable',
    },
    error: {
      control: { type: 'boolean' },
      defaultValue: false,
      description: 'If the input has an error',
    },
    leading: {
      control: { type: 'text' },
      description: 'Leading text for the input',
    },
    leadingIcon: {
      control: { type: 'text' },
      description: 'Leading icon for the input',
    },
    trailing: {
      control: { type: 'text' },
      description: 'Trailing text for the input',
    },
    trailingIcon: {
      control: { type: 'text' },
      description: 'Trailing icon for the input',
    },
    hint: {
      control: { type: 'text' },
      description: 'Hint text for the input',
    },
    background: {
      control: { type: 'select' },
      options: ['grey', 'blue', 'white'],
      defaultValue: 'white',
      description: 'Background color for the input',
    },
    // Date Picker
    range: {
      control: 'boolean',
      description: 'Whether the date picker is in range mode',
    },
    minDate: {
      control: 'date',
      description: 'The minimum selectable date',
    },
    maxDate: {
      control: 'date',
      description: 'The maximum selectable date',
    },
    maxGranularity: {
      control: 'select',
      options: ['day', 'month', 'year'],
      description: 'The maximum selectable granularity',
    },
    locale: {
      control: 'text',
      description: 'The locale for date formatting',
    },
    //
    changed: { action: 'changed' },
  },
  args: {
    locale: 'de-DE',
    changed: fn(),
  },
  // render: (args) => ({
  //   props: args,
  //   template: `<tealui-input ${argsToTemplate(args)} />`,
  // }),
};

export default meta;

type Story = StoryObj<TealUIDateInputComponent>;

const testSingleDay = [
  ['1.01.23', '01.01.2023'],
  ['9.12.1999', '09.12.1999'],
  ['01.1.23', '01.01.2023'],
  ['1.1.2023', '01.01.2023'],
  ['9.9.99', '09.09.1999'],
  ['01.01.2023', '01.01.2023'],
  ['31.12.1999', '31.12.1999'],
  ['01.01.23', '01.01.2023'],
  ['31.12.99', '31.12.1999'],
  ['2023-01-01', '01.01.2023'],
  ['1999-12-31', '31.12.1999'],
  ['2023/01/01', '01.01.2023'],
  ['1999/12/31', '31.12.1999'],
  ['01-01-2023', '01.01.2023'],
  ['31-12-1999', '31.12.1999'],
  ['01/01/2023', '01.01.2023'],
  ['31/12/1999', '31.12.1999'],
  ['20230101', '01.01.2023'],
  ['19991231', '31.12.1999'],
  ['2025.05.09', '09.05.2025'],
  ['09.05.2025.', '09.05.2025'],
  ['9121999', '09.12.1999'],
  ['112023', '20.11.2023'],
  ['01.13.2023', '13.01.2023'],
  ['2023-1-1', '01.01.2023'],
  ['09./05./2025', '09.05.2025'],
  ['31.9.99', ''],
  ['32.01.2023', ''],
  ['29.02.2023', ''],
  ['00.12.2023', ''],
  ['abc.def.ghij', ''],
  ['99999999', ''],
  ['99999', ''],
  ['31/04/2023', ''],
  ['2023/02/30', ''],
  ['31-02-2023', ''],
  ['00/00/0000', ''],
  ['09...05...2025', ''],
  ['09/05.2025', ''],
  ['1012023', ''],
  ['1234567', ''],
];

const testRangeDay = [
  ['1.01.23', '01.01.2023 - 01.01.2023'],
  ['1.01.23-31.01.23', '01.01.2023 - 31.01.2023'],
  ['1.01.23 - 31.01.23', '01.01.2023 - 31.01.2023'],
  ['01.01.23', '01.01.2023 - 01.01.2023'],
  ['01.01.23-31.01.23', '01.01.2023 - 31.01.2023'],
  ['01.01.23 - 31.01.23', '01.01.2023 - 31.01.2023'],
  ['2023/01/01 - 2023/01/31', '01.01.2023 - 31.01.2023'],
  ['2023/01/01-2023/01/31', '01.01.2023 - 31.01.2023'],
  ['20230101 - 20230131', '01.01.2023 - 31.01.2023'],
  ['20230101-20230131', '01.01.2023 - 31.01.2023'],
  ['1999/12/31 - 1999/12/31', '31.12.1999 - 31.12.1999'],
  ['19991231 - 19991231', '31.12.1999 - 31.12.1999'],
  ['2023-01-01 - 2023-01-31', ''],
  ['2023-01-01-2023-01-31', ''],
  ['1999-12-31 - 1999-12-31', ''],
];

const testSingleMonth = [
  ['1.23', '01.2023'],
  ['9.1999', '09.1999'],
  ['01.23', '01.2023'],
  ['12.99', '12.1999'],
  ['1.2023', '01.2023'],
  ['9.99', '09.1999'],
  ['01.2023', '01.2023'],
  ['12.1999', '12.1999'],
  ['01.23', '01.2023'],
  ['12.99', '12.1999'],
  ['2023-01', '01.2023'],
  ['1999-12', '12.1999'],
  ['2023/01', '01.2023'],
  ['1999/12', '12.1999'],
  ['01-2023', '01.2023'],
  ['12-1999', '12.1999'],
  ['01/2023', '01.2023'],
  ['12/1999', '12.1999'],
  ['012023', '01.2023'],
  ['121999', '12.1999'],
  ['91999', '09.1999'],
  ['122023', '12.2023'],
  ['2023-1', '01.2023'],

  ['2025.05', '05.2025'],
  ['05.2025.', '05.2025'],
  ['05./2025', '05.2025'],

  ['9999', ''],
  ['12023', ''],
  ['13.2023', ''],
  ['00.2023', ''],
  ['abc.def', ''],
  ['123456', ''],
  ['999999', ''],
  ['00/0000', ''],
  ['05...2025', ''],
  ['05/2025.', ''],
];

const testRangeMonth = [
  ['1.23', '01.2023 - 01.2023'],
  ['1.23-12.23', '01.2023 - 12.2023'],
  ['01.23', '01.2023 - 01.2023'],
  ['01.23-12.23', '01.2023 - 12.2023'],
  ['01.23 - 12.23', '01.2023 - 12.2023'],
  ['2023-01 - 2023-12', ''],
  ['2023-01-2023-12', ''],
  ['2023/01 - 2023/12', '01.2023 - 12.2023'],
  ['2023/01-2023/12', '01.2023 - 12.2023'],
  ['012023 - 122023', '01.2023 - 12.2023'],
  ['012023-122023', '01.2023 - 12.2023'],
];

const testSingleYear = [
  ['23', '2023'],
  ['99', '1999'],
  ['01', '2001'],
  ['00', '2000'],
  ['1980', '1980'],
  ['2023', '2023'],
  ['1999', '1999'],
  ['2099', '2099'],
  ['2000', '2000'],
  ['0023', ''],
  ['0000', ''],

  ['20', '2020'],
  ['70', '2070'],
  ['00', '2000'],

  ['abcd', ''],
  ['202', ''],
  ['20233', ''],
  ['99999', ''],
  ['', ''],
  ['..', ''],
  ['20a0', ''],
  ['19/99', ''],
  ['20-23', ''],
  ['20.23', ''],
];

const testRangeYear = [
  ['23', '2023 - 2023'],
  ['99-00', '1999 - 2000'],
  ['99 - 00', '1999 - 2000'],
  ['01', '2001 - 2001'],
  ['01-02', '2001 - 2002'],
  ['01 - 02', '2001 - 2002'],
  ['1980 - 1990', '1980 - 1990'],
  ['1980-1990', '1980 - 1990'],
  ['2023-2025', '2023 - 2025'],
  ['2023 - 2025', '2023 - 2025'],
  ['2023-2025', '2023 - 2025'],
];

export const Day: Story = {
  args: {
    maxGranularity: DatePickerGranularity.Day,
    value: new Date(2025, 0, 16),
    range: false,
    locale: 'de-DE',
    changed: fn(),
  },
  play: async ({ args, canvasElement }) => {
    // Test Helper Functions
    for (const test of testSingleDay) {
      const input = test[0] as string;
      const expected = test[1];
      const parsed = parseValue(input, args.range, args.maxGranularity);
      const formated = formatValue(parsed, args.locale, args.range, args.maxGranularity);
      expect(formated, `Failed to parse and format input "${input}"`).toEqual(expected);
    }

    // Test UI
    const root = canvasElement.parentElement;
    const canvas = within(canvasElement);
    const input = canvas.getByRole('input');

    await userEvent.click(canvas.getByRole('input'));

    // clear the input
    await userEvent.clear(input);
    expect(input).toHaveValue('');

    // type a value
    await userEvent.keyboard(testSingleDay[0][0]);

    // click backdrop
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(1);
    await userEvent.click(root.querySelector('.cdk-overlay-backdrop'));
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    // await onChange event emitted with the value
    await waitFor(() => expect(args.changed).toHaveBeenCalled());

    // check the value
    expect(input).toHaveValue(testSingleDay[0][1]);

    // clear the input
    await userEvent.clear(input);

    // blur the input
    await userEvent.tab();

    // wait a bit
    await new Promise((resolve) => setTimeout(resolve, 1000));
  },
};

export const Month: Story = {
  args: {
    maxGranularity: DatePickerGranularity.Month,
    value: new Date(2025, 0, 1),
    range: false,
    changed: fn(),
  },
  play: async ({ args, canvasElement }) => {
    // Test Helper Functions
    for (const test of testSingleMonth) {
      const input = test[0] as string;
      const expected = test[1];
      const parsed = parseValue(input, args.range, args.maxGranularity);
      const formated = formatValue(parsed, args.locale, args.range, args.maxGranularity);
      expect(formated).toEqual(expected);
    }

    // Test UI
    const root = canvasElement.parentElement;
    const canvas = within(canvasElement);
    const input = canvas.getByRole('input');

    await userEvent.click(canvas.getByRole('input'));

    // clear the input
    await userEvent.clear(input);
    expect(input).toHaveValue('');

    // type a value
    await userEvent.keyboard(testSingleMonth[0][0]);

    // click backdrop
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(1);
    await userEvent.click(root.querySelector('.cdk-overlay-backdrop'));
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    // await onChange event emitted with the value
    await waitFor(() => expect(args.changed).toHaveBeenCalled());

    // check the value
    expect(input).toHaveValue(testSingleMonth[0][1]);

    // clear the input
    await userEvent.clear(input);

    // blur the input
    await userEvent.tab();

    // wait a bit
    await new Promise((resolve) => setTimeout(resolve, 1000));
  },
};

export const Year: Story = {
  args: {
    maxGranularity: DatePickerGranularity.Year,
    value: new Date(2025, 0, 1),
    range: false,
    changed: fn(),
  },
  play: async ({ args, canvasElement }) => {
    // Test Helper Functions
    for (const test of testSingleYear) {
      const input = test[0] as string;
      const expected = test[1];
      const parsed = parseValue(input, args.range, args.maxGranularity);
      const formated = formatValue(parsed, args.locale, args.range, args.maxGranularity);
      expect(formated).toEqual(expected);
    }

    // Test UI
    const root = canvasElement.parentElement;
    const canvas = within(canvasElement);
    const input = canvas.getByRole('input');

    await userEvent.click(canvas.getByRole('input'));

    // clear the input
    await userEvent.clear(input);
    expect(input).toHaveValue('');

    // type a value
    await userEvent.keyboard(testSingleYear[0][0]);

    // click backdrop
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(1);
    await userEvent.click(root.querySelector('.cdk-overlay-backdrop'));
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    // await onChange event emitted with the value
    await waitFor(() => expect(args.changed).toHaveBeenCalled());

    // check the value
    expect(input).toHaveValue(testSingleYear[0][1]);

    // clear the input
    await userEvent.clear(input);

    // blur the input
    await userEvent.tab();

    // wait a bit
    await new Promise((resolve) => setTimeout(resolve, 1000));
  },
};

export const DayRange: Story = {
  args: {
    maxGranularity: DatePickerGranularity.Day,
    value: [new Date(2025, 0, 1), new Date(2025, 2, 30)],
    range: true,
    changed: fn(),
  },
  play: async ({ args, canvasElement }) => {
    // Test Helper Functions
    for (const test of testRangeDay) {
      const input = test[0] as string;
      const expected = test[1];
      const parsed = parseValue(input, args.range, args.maxGranularity);
      const formated = formatValue(parsed, args.locale, args.range, args.maxGranularity);
      expect(formated).toEqual(expected);
    }

    // Test UI
    const root = canvasElement.parentElement;
    const canvas = within(canvasElement);
    const input = canvas.getByRole('input');

    await userEvent.click(canvas.getByRole('input'));

    // clear the input
    await userEvent.clear(input);
    expect(input).toHaveValue('');

    // type a value
    await userEvent.keyboard(testRangeDay[0][0]);

    // click backdrop
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(1);
    await userEvent.click(root.querySelector('.cdk-overlay-backdrop'));
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    // await onChange event emitted with the value
    await waitFor(() => expect(args.changed).toHaveBeenCalled());

    // check the value
    expect(input).toHaveValue(testRangeDay[0][1]);

    // clear the input
    await userEvent.clear(input);

    // blur the input
    await userEvent.tab();

    // wait a bit
    await new Promise((resolve) => setTimeout(resolve, 1000));
  },
};

export const MonthRange: Story = {
  args: {
    maxGranularity: DatePickerGranularity.Month,
    value: [new Date(2025, 0, 1), new Date(2025, 2, 30)],
    range: true,
    changed: fn(),
  },
  play: async ({ args, canvasElement }) => {
    // Test Helper Functions
    for (const test of testRangeMonth) {
      const input = test[0] as string;
      const expected = test[1];
      const parsed = parseValue(input, args.range, args.maxGranularity);
      const formated = formatValue(parsed, args.locale, args.range, args.maxGranularity);
      expect(formated).toEqual(expected);
    }

    // Test UI
    const root = canvasElement.parentElement;
    const canvas = within(canvasElement);
    const input = canvas.getByRole('input');

    await userEvent.click(canvas.getByRole('input'));

    // clear the input
    await userEvent.clear(input);
    expect(input).toHaveValue('');

    // type a value
    await userEvent.keyboard(testRangeMonth[0][0]);

    // click backdrop
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(1);
    await userEvent.click(root.querySelector('.cdk-overlay-backdrop'));
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    // await onChange event emitted with the value
    await waitFor(() => expect(args.changed).toHaveBeenCalled());

    // check the value
    expect(input).toHaveValue(testRangeMonth[0][1]);

    // clear the input
    await userEvent.clear(input);

    // blur the input
    await userEvent.tab();

    // wait a bit
    await new Promise((resolve) => setTimeout(resolve, 1000));
  },
};

export const YearRange: Story = {
  args: {
    maxGranularity: DatePickerGranularity.Year,
    value: [new Date(2023, 0, 1), new Date(2025, 11, 31)],
    range: true,
    changed: fn(),
  },
  play: async ({ args, canvasElement }) => {
    // Test Helper Functions
    for (const test of testRangeYear) {
      const input = test[0] as string;
      const expected = test[1];
      const parsed = parseValue(input, args.range, args.maxGranularity);
      const formated = formatValue(parsed, args.locale, args.range, args.maxGranularity);
      expect(formated).toEqual(expected);
    }

    // Test UI
    const root = canvasElement.parentElement;
    const canvas = within(canvasElement);
    const input = canvas.getByRole('input');

    await userEvent.click(canvas.getByRole('input'));

    // clear the input
    await userEvent.clear(input);
    expect(input).toHaveValue('');

    // type a value
    await userEvent.keyboard(testRangeYear[0][0]);

    // click backdrop
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(1);
    await userEvent.click(root.querySelector('.cdk-overlay-backdrop'));
    expect(root.querySelectorAll('.tealui-popover-content')).toHaveLength(0);

    // await onChange event emitted with the value
    await waitFor(() => expect(args.changed).toHaveBeenCalled());

    // check the value
    expect(input).toHaveValue(testRangeYear[0][1]);

    // clear the input
    await userEvent.clear(input);

    // blur the input
    await userEvent.tab();

    // wait a bit
    await new Promise((resolve) => setTimeout(resolve, 1000));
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
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    const input = canvas.getByRole('input');

    await userEvent.click(canvas.getByRole('input'));

    // check if the input is focused
    expect(input).toHaveFocus();

    // should display the clear button
    expect(within(canvasElement).getByRole('button')).toBeDefined();

    // click the clear button
    await userEvent.click(canvas.getByRole('button'));

    expect(input).toHaveValue('');

    await userEvent.tab();

    await waitFor(() => expect(args.changed).toHaveBeenCalledWith(undefined));
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    clearable: true,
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

export const TrailingText: Story = {
  args: {
    trailing: 'Min',
  },
};

export const TrailingIcon: Story = {
  args: {
    trailingIcon: 'monoUser',
  },
};

export const Locale: Story = {
  args: {
    locale: 'en-US',
  },
};

export const Background: Story = {
  args: {
    background: 'blue',
  },
};

@Component({
  selector: 'tealui-storybook-input-reactive-form',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TealUIDateInputComponent, TealUIButtonComponent, ReactiveFormsModule, CommonModule],
  template: `
    <form [formGroup]="myGroup" class="tw-flex tw-flex-row tw-items-center tw-gap-4">
      <div class="tw-flex tw-flex-col tw-items-center tw-gap-2">
        <tealui-input
          type="text"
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
      <div class="tw-flex tw-flex-col tw-items-center tw-gap-2">
        <tealui-input type="number" formControlName="num" [error]="getError('num')" ${argsToTemplate({})} />
        <span>Value: {{ myGroup.get('num')?.value }}</span>
        <span>Error: {{ myGroup.get('num')?.errors | json }}</span>
        <span>Touched: {{ myGroup.get('num')?.touched }}</span>
        <tealui-button (click)="setNum()">Set Value</tealui-button>
      </div>
    </form>
  `,
})
class ReactiveFormsComponent {
  myGroup = new FormGroup({
    greeting: new FormControl('Hey', {
      validators: [
        (control: FormControl) => {
          return control.value ? null : { required: true };
        },
      ],
      asyncValidators: [],
      updateOn: 'change',
    }),
    num: new FormControl(1251, {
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
    this.myGroup.get('greeting')?.setValue('Hello World!');
  }

  setNum() {
    this.myGroup.get('num')?.setValue(1000);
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
    template: `<tealui-storybook-input-reactive-form />`,
  }),
  args: {
    value: new Date(2025, 0, 16),
  },
};
