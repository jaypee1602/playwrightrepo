import { Pipe, PipeTransform } from '@angular/core';
import { formatCurrency, getCurrencySymbol } from '@angular/common';
import { LanguageService } from '@app/shared/services/language/language.service';

@Pipe({
  name: 'localizedCurrency',
})
export class LocalizedCurrencyPipe implements PipeTransform {
  constructor(private languageService: LanguageService) {}

  transform(
    value: number,
    paramCurrencyCode?: string,
    display: 'code' | 'symbol' | 'symbol-narrow' | string | boolean = 'symbol',
    digitsInfo = '0.2-2',
    paramLocale?: string,
  ): string | null {
    const locale = paramLocale || this.languageService.getCurrentLocale();
    if (!value || !locale) {
      return '';
    }
    const currencyCode = paramCurrencyCode || 'EUR';
    return formatCurrency(value, locale, getCurrencySymbol(currencyCode, 'wide'), currencyCode, digitsInfo);
  }
}
