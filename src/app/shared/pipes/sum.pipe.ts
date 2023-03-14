import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sum',
})
export class SumPipe implements PipeTransform {
  transform<T>(items: T[], attr: string): string {
    return items.reduce((acc, value) => acc + value[attr], 0);
  }
}
