import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { argsToTemplate, type Meta, type StoryObj, moduleMetadata } from '@storybook/angular';
import { expect, fn, userEvent, waitFor, within } from '@storybook/test';

import { TealUIButtonComponent, TealUIInputComponent } from '@teal-ui';

const meta: Meta<TealUIInputComponent> = {
  title: 'Form/Input',
  component: TealUIInputComponent,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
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
      control: { type: 'text' },
      description: 'The value of the input',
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
    changed: { action: 'changed' },
  },
  args: {
    locale: 'de-DE',
    changed: fn(),
  },
  render: (args) => ({
    props: args,
    template: `<tealui-input ${argsToTemplate(args)} />`,
  }),
};

export default meta;

type Story = StoryObj<TealUIInputComponent>;

export const Default: Story = {
  args: {
    value: 'Hello World',
    placeholder: 'Type something...',
    hint: 'This is a hint',
    label: 'Label',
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

export const Currency: Story = {
  args: {
    trailing: '€',
    type: 'number',
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    const input = canvas.getByRole('input');

    await userEvent.click(canvas.getByRole('input'));

    // clear the input
    await userEvent.clear(input);

    // type a value
    await userEvent.keyboard('1000');

    // blur the input
    await userEvent.tab();

    // await change event emitted with the value
    await waitFor(() => expect(args.changed).toHaveBeenCalledWith(1000));

    // check the value
    expect(input).toHaveValue('1.000,00');

    // clear the input
    await userEvent.clear(input);

    // type a value
    await userEvent.keyboard('2.000');

    // blur the input
    await userEvent.tab();

    // await change event emitted with the value
    await waitFor(() => expect(args.changed).toHaveBeenCalledWith(2000));

    // check the value
    expect(input).toHaveValue('2.000,00');

    // clear the input
    await userEvent.clear(input);

    // type a value
    await userEvent.keyboard('3.000,5');

    // blur the input
    await userEvent.tab();

    // await change event emitted with the value
    await waitFor(() => expect(args.changed).toHaveBeenCalledWith(3000.5));

    // check the value
    expect(input).toHaveValue('3.000,50');

    // clear the input
    await userEvent.clear(input);

    // type a value
    await userEvent.keyboard('4.000,56');

    // blur the input
    await userEvent.tab();

    // await change event emitted with the value
    await waitFor(() => expect(args.changed).toHaveBeenCalledWith(4000.56));

    // check the value
    expect(input).toHaveValue('4.000,56');
  },
};

export const IBAN: Story = {
  args: {
    type: 'iban',
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);

    const input = canvas.getByRole('input');

    await userEvent.click(canvas.getByRole('input'));

    // clear the input
    await userEvent.clear(input);

    // type a value
    await userEvent.keyboard('DE43100500000920018963');

    // blur the input
    await userEvent.tab();

    // await change event emitted with the value
    await waitFor(() => expect(args.changed).toHaveBeenCalledWith('DE43100500000920018963'));

    // check the value
    expect(input).toHaveValue('DE43 1005 0000 0920 0189 63');
  },
};

export const Clearable: Story = {
  args: {
    clearable: true,
    value: 'Hello World',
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

    await waitFor(() => expect(args.changed).toHaveBeenCalledWith(''));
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

    const input = canvas.getByRole('input');
    const clear = canvas.getByRole('button');

    await userEvent.click(canvas.getByRole('input'));

    // check if the input is focused
    expect(input).not.toHaveFocus();

    await userEvent.click(clear);

    expect(input).toHaveValue('Hello World');

    await userEvent.tab();

    await waitFor(() => expect(args.changed).not.toHaveBeenCalled());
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

export const LocaleNumber: Story = {
  args: {
    locale: 'en-US',
    type: 'number',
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
  imports: [TealUIInputComponent, TealUIButtonComponent, ReactiveFormsModule, CommonModule],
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
    value: '',
  },
};
