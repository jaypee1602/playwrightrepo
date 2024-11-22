import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'ibanFormat',
})
export class IbanFormatPipe implements PipeTransform {
  transform(value: string): string {
    // Remove any non-numeric characters
    if (!value) return '';

    // Insert a space after every 4 digits
    return value.replace(/(.{4})(?=.)/g, '$1 ');
  }
}
