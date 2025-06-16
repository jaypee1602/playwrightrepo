import { formatNumber } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';
import { LanguageService } from '@app/shared/services/local';

@Pipe({
  name: 'localizedNumber',
})
export class LocalizedNumberPipe implements PipeTransform {
  constructor(private languageService: LanguageService) {}

  transform(value: number, digitsInfo = '0.2-2', paramLocale?: string): string | null {
    debugger;

    const locale = paramLocale || this.languageService.getCurrentLocale();
    if (!locale) {
      return '';
    }
    return formatNumber(value, locale, digitsInfo);
  }
}
