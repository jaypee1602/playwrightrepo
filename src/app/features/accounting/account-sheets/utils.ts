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

  if (_value === null && defaultValue !== null) {
    return defaultValue;
  }

  return _value;
}

export function stringParameter<T = string | string[]>(
  value: QueryParameter | QueryParameter[],
  defaultValue: T = null,
): T | null {
  let _value: any = value;

  if (
    !_value ||
    _value === null ||
    _value === undefined ||
    _value === '' ||
    _value === 'null' ||
    _value === 'undefined'
  ) {
    _value = null;
  }

  if (_value === null && defaultValue !== null) {
    return defaultValue;
  }

  return _value;
}

export function booleanParameter<T = boolean | boolean[]>(
  value: QueryParameter | QueryParameter[],
  defaultValue: T = null,
): T | null {
  let _value: any = value;

  if (
    !_value ||
    _value === null ||
    _value === undefined ||
    _value === '' ||
    _value === 'null' ||
    _value === 'undefined'
  ) {
    _value = null;
  }

  if (_value === 'true') {
    _value = true;
  } else if (_value === 'false') {
    _value = false;
  } 

  if (_value === null && defaultValue !== null) {
    return defaultValue;
  }

  return _value;
}
