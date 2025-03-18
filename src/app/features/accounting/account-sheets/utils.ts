import { QueryParameter } from "./query-parameter-service";

export const buildYearMonth = (year: number | null, yearMonth?: number): { year: number } | { yearMonth: string } | {} => {

    if (!year) {
        return {}
    }

    if (!yearMonth || yearMonth === 0) {
        return { year };
    }

    const _month = yearMonth.toString().padStart(2, "0");
    const _year = year.toString();

    return {
        yearMonth: `${_year}-${_month}`,
    }
}


// Helper function to get the first item of an array or the item itself, or null if the array is empty
export function numberParameter(value: QueryParameter | QueryParameter[], defaultValue: number = null): number | null {
    let _value: number;

    if (Array.isArray(value)) {
        _value = Number(value.length > 0 ? value[0] : null);
    } else {
        _value = Number(value);
    }

    if (!_value || isNaN(_value)) {
        _value = null;
    }

    return _value ?? defaultValue;
}

export function stringParameter(value: QueryParameter | QueryParameter[], defaultValue: string = null): string | null {
    let _value: string;

    if (Array.isArray(value)) {
        _value = value.length > 0 ? value[0]?.toString() : null;
    } else {
        _value = value?.toString();
    }

    if (!_value || _value === null || _value === undefined || _value === "" || _value === "null" || _value === "undefined") {
        _value = null;
    }

    return _value ?? defaultValue;
}