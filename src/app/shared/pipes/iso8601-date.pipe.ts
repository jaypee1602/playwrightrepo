import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';

@Pipe({
  name: 'iso8601Date',
})
export class Iso8601DatePipe extends DatePipe implements PipeTransform {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  transform(value: Date | string | null): any {
    if (!value) return null;
    const date = new Date(value);
    if (isNaN(date.getTime())) return null;
    const year = date.getFullYear();
    const month = `0${date.getMonth() + 1}`.slice(-2); // Add 1 to month because getMonth() is zero-based
    const day = `0${date.getDate()}`.slice(-2);
    return `${year}-${month}-${day}`;
  }
}
