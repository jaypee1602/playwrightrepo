import { QueryParameter } from '@app/shared/services/local/query-parameter-service/query-parameter-service';

// Helper function to get the first item of an array or the item itself, or null if the array is empty
export function numberParameter(
  value: QueryParameter | QueryParameter[],
  defaultValue: number = null,
): number | null {
  let _value: number;

  if (Array.isArray(value)) {
    _value = Number(value.length > 0 ? value[0] : null);
  } else {
    _value = Number(value);
  }

  if (!_value || isNaN(_value)) {
    _value = null;
  }

  if ((value === null || value === undefined) && defaultValue !== null) {
    return defaultValue;
  }

  return _value;
}

export function stringParameter<T = string | string[]>(
  value: QueryParameter | QueryParameter[],
  defaultValue: T = null,
): T | null {
  if (
    !defaultValue ||
    defaultValue === null ||
    defaultValue === undefined ||
    defaultValue === '' ||
    defaultValue === 'null' ||
    defaultValue === 'undefined'
  ) {
    return null;
  }

  if ((value === null || value === undefined) && defaultValue !== null) {
    return defaultValue;
  }

  return value as T;
}

export function booleanParameter(
  value: QueryParameter | QueryParameter[],
  defaultValue: boolean = null,
): boolean | null {
  if (
    !value ||
    value === null ||
    value === undefined ||
    value === '' ||
    value === 'null' ||
    value === 'undefined'
  ) {
    return defaultValue;
  }

  if (value === 'true') {
    return true;
  } else if (value === 'false') {
    return false;
  }

  if ((value === null || value === undefined) && defaultValue !== null) {
    return defaultValue;
  }

  return null;
}
