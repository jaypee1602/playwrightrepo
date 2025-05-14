import { QueryParameter } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { isValid } from 'date-fns';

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

export function stringParameter<T = string>(
  value: QueryParameter | QueryParameter[],
  defaultValue: T = null,
): T | null {
  let _value: T | null;

  if (Array.isArray(value)) {
    _value = value.length > 0 ? (value[0] as T) : null;
  } else {
    _value = value as T;
  }

  if ((value === null || value === undefined) && defaultValue !== null) {
    return defaultValue;
  }

  return _value;
}

export function booleanParameter(
  value: QueryParameter | QueryParameter[],
  defaultValue: boolean = null,
): boolean | null {
  if (value === null || value === undefined || value === '' || value === 'null' || value === 'undefined') {
    return defaultValue;
  }

  if (value === 'true') {
    return true;
  } else if (value === 'false') {
    return false;
  }

  return defaultValue;
}

export function dateParameter<T = Date>(
  value: QueryParameter | QueryParameter[],
  defaultValue: T = null,
): T | null {
  let _value: T;

  if (Array.isArray(value) && value.length > 0) {
    _value = new Date(value[0] as string) as T;
  } else {
    _value = new Date(value as string) as T;
  }

  if (!_value || !isValid(_value)) {
    _value = null;
  }

  if ((value === null || value === undefined) && defaultValue !== null) {
    return defaultValue;
  }

  return _value;
}
