import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';

@Pipe({
  name: 'dateTime',
})
export class DateTimePipe extends DatePipe implements PipeTransform {
  transform(value: string, args: string): any {
    return super.transform(value, 'dd.MM.YY, hh:mm');
  }
}
