import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'cardIban',
})
export class CardIbanPipe implements PipeTransform {
  transform(iban: string): string {
    return iban
      .replace(/\s+/g, '')
      .replace(/(\d{4})/g, '$1 ')
      .trim();
  }
}
