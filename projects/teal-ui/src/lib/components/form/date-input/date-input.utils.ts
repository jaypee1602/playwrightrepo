import { format, isAfter, isBefore, isValid, parse } from 'date-fns';
import { DatePickerGranularity } from '../../composite/date-picker/date-picker.interface';
import { dayFormats, monthFormats, yearFormats } from './date-input-formats';

function strictParse(value: string, dateFormat: string): Date | null {
  try {
    const parsedDate = parse(value, dateFormat, new Date());
    if (isValid(parsedDate) && format(parsedDate, dateFormat) === value) {
      return parsedDate;
    }
    return null;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return null;
  }
}

export function parseValue(
  value: string,
  range: boolean,
  maxGranularity: DatePickerGranularity,
): Date | [Date, Date] | null {
  if (!value) {
    return null;
  }

  // if range mode, value is not allow to contain more then one "-"
  if (range && (value.match(/-/g) || []).length > 1) {
    return null;
  }

  const cleanValue = value.replace(/[^0-9-./]/g, '');

  if (range) {
    const [start, end] = cleanValue.split('-');
    if (start && end) {
      return [parseString(start, maxGranularity), parseString(end, maxGranularity)];
    } else if (start) {
      const parsed = parseString(start, maxGranularity);
      return [parsed, parsed];
    } else {
      return [new Date(), new Date()];
    }
  } else {
    return parseString(cleanValue, maxGranularity);
  }
}

export function parseString(value: string, maxGranularity: DatePickerGranularity): Date | null {
  let formats = [];

  if (maxGranularity === DatePickerGranularity.Year) {
    formats = yearFormats;
  } else if (maxGranularity === DatePickerGranularity.Month) {
    formats = monthFormats;
  } else if (maxGranularity === DatePickerGranularity.Day) {
    formats = dayFormats;
  }

  formats = formats.filter((format) => format.length === value.length);

  for (const dateFormat of formats) {
    const parsedDate = strictParse(value, dateFormat);
    if (
      parsedDate &&
      isAfter(parsedDate, new Date(1900, 0, 1)) && // check if the date is after 1900
      isBefore(parsedDate, new Date(2100, 0, 1)) // check if the date is before 2100
    ) {
      return parsedDate;
    }
  }

  return null;
}

export function formatValue(
  _value: Date | [Date, Date],
  locale: string,
  range: boolean,
  maxGranularity: DatePickerGranularity,
): string {
  const value = range && Array.isArray(_value) ? (_value as Date[]) : ([_value] as Date[]);
  const formated = value.map((date) => formatDate(date, locale, maxGranularity));
  return formated.join(' - ');
}

export function formatDate(date: Date, locale: string, maxGranularity: DatePickerGranularity): string {
  if (!(date instanceof Date)) {
    return '';
  }

  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: maxGranularity !== DatePickerGranularity.Year ? '2-digit' : undefined,
    day:
      maxGranularity !== DatePickerGranularity.Year && maxGranularity !== DatePickerGranularity.Month
        ? '2-digit'
        : undefined,
  };

  return date.toLocaleDateString(locale, options);
}
