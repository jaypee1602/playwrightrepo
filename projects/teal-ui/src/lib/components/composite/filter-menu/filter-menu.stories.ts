import { argsToTemplate, type Meta, type StoryObj } from '@storybook/angular';

import {
  DateFilterMenuConfig,
  NumberFilterMenuConfig,
  StringFilterMenuConfig,
  TealUIFilterMenuComponent,
} from '@teal-ui';
import { SelectFilterMenuConfig } from './filters/select-filter.component';
import { signal } from '@angular/core';

const NumberConfig = new NumberFilterMenuConfig({
  min: 0,
  max: 100,
  onReset: () => {
    // eslint-disable-next-line no-console
    console.log('reset');
  },
});

const StringConfig = new StringFilterMenuConfig({
  onReset: () => {
    // eslint-disable-next-line no-console
    console.log('reset');
  },
});

const DateConfig = new DateFilterMenuConfig({
  range: true,
  onReset: () => {
    // eslint-disable-next-line no-console
    console.log('reset');
  },
});

const SelectConfig = new SelectFilterMenuConfig({
  searchable: true,
  multiple: true,
  options: signal([
    {
      text: 'Option 1',
      value: 'option1',
    },
    {
      text: 'Option 2',
      value: 'option2',
    },
    {
      text: 'Option 3',
      value: 'option3',
    },
    {
      text: 'Option 4',
      value: 'option4',
    },
    {
      text: 'Option 5',
      value: 'option5',
    },
  ]),
  onReset: () => {
    // eslint-disable-next-line no-console
    console.log('reset');
  },
});

const BooleanConfig = new SelectFilterMenuConfig({
  options: signal([
    {
      text: 'True',
      value: 'true',
    },
    {
      text: 'False',
      value: 'false',
    },
  ]),
  onReset: () => {
    // eslint-disable-next-line no-console
    console.log('reset');
  },
});

const meta: Meta<TealUIFilterMenuComponent<NumberFilterMenuConfig>> = {
  title: 'Composite/Filter Menu',
  component: TealUIFilterMenuComponent<NumberFilterMenuConfig>,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    filter: {
      control: {
        type: 'object',
      },
      description: 'The configuration object for the filter menu.',
    },
    changed: { action: 'changed' },
  },
  args: {
    filter: NumberConfig,
  },
  render: (args) => {
    return {
      props: args,
      template: `<tealui-filter-menu ${argsToTemplate(args)} />`,
    };
  },
};

export const Number: StoryObj<TealUIFilterMenuComponent<NumberFilterMenuConfig>> = {
  args: {
    filter: NumberConfig,
  },
};

export const Text: StoryObj<TealUIFilterMenuComponent<StringFilterMenuConfig>> = {
  args: {
    filter: StringConfig,
  },
};

export const _Date: StoryObj<TealUIFilterMenuComponent<DateFilterMenuConfig>> = {
  name: 'Date',
  argTypes: {
    value: {
      control: {
        type: 'object',
      },
      description: 'The value of the date filter.',
    },
  },
  args: {
    filter: DateConfig,
    value: [new Date('2023-01-01'), new Date('2023-01-31')],
  },
};

export const Boolean: StoryObj<TealUIFilterMenuComponent<SelectFilterMenuConfig>> = {
  args: {
    filter: BooleanConfig,
  },
};

export const Select: StoryObj<TealUIFilterMenuComponent<SelectFilterMenuConfig>> = {
  args: {
    filter: SelectConfig,
  },
};

export default meta;
