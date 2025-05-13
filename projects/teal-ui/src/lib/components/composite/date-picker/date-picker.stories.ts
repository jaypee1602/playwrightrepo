import { type Meta, type StoryObj } from '@storybook/angular';
import { fn } from '@storybook/test';

import { TealUIDatePickerComponent } from '@teal-ui';
import { DatePickerGranularity } from './date-picker.interface';

const meta: Meta<TealUIDatePickerComponent> = {
  title: 'Composite/Date Picker',
  component: TealUIDatePickerComponent,
  argTypes: {
    value: {
      control: 'date',
      description: 'The selected date or date range',
    },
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
    changed: {
      action: 'changed',
      description: 'Event emitted when the date changes',
    },
  },
  args: {
    value: new Date(2025, 0, 16),
    range: false,
    minDate: null,
    maxDate: null,
    maxGranularity: DatePickerGranularity.Day,
    locale: 'de-DE',
    changed: fn(),
  },
};

export default meta;

type Story = StoryObj<TealUIDatePickerComponent>;

export const Day: Story = {
  args: {
    maxGranularity: DatePickerGranularity.Day,
    value: new Date(2025, 0, 16),
    range: false,
    showWeekNumbers: true,
    changed: fn(),
  },
};

export const Month: Story = {
  args: {
    maxGranularity: DatePickerGranularity.Month,
    value: new Date(2025, 0, 1),
    range: false,
    changed: fn(),
  },
};

export const Year: Story = {
  args: {
    maxGranularity: DatePickerGranularity.Year,
    value: new Date(2025, 0, 1),
    range: false,
    changed: fn(),
  },
};

export const DayRange: Story = {
  args: {
    value: [new Date(2025, 0, 1), new Date(2025, 2, 30)],
    range: true,
    changed: fn(),
  },
};

export const MonthRange: Story = {
  args: {
    maxGranularity: DatePickerGranularity.Month,
    value: [new Date(2025, 0, 1), new Date(2025, 2, 30)],
    range: true,
    changed: fn(),
  },
};

export const YearRange: Story = {
  args: {
    maxGranularity: DatePickerGranularity.Year,
    value: [new Date(2023, 0, 1), new Date(2025, 11, 31)],
    range: true,
    changed: fn(),
  },
};
