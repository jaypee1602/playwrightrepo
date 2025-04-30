import { Pipe, PipeTransform } from '@angular/core';
import { formatCurrency, getCurrencySymbol } from '@angular/common';
import { LanguageService } from '@app/shared/services/local';

@Pipe({
  name: 'localizedCurrency',
})
export class LocalizedCurrencyPipe implements PipeTransform {
  constructor(private languageService: LanguageService) {}

  transform(
    value: number,
    paramCurrencyCode?: string,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    display: 'code' | 'symbol' | 'symbol-narrow' | string | boolean = 'symbol',
    digitsInfo = '0.2-2',
    paramLocale?: string,
  ): string | null {
    const locale = paramLocale || this.languageService.getCurrentLocale();
    if (!locale) {
      return '';
    }
    const currencyCode = paramCurrencyCode || 'EUR';
    return formatCurrency(value, locale, getCurrencySymbol(currencyCode, 'wide'), currencyCode, digitsInfo);
  }
}
