import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';
import { LanguageService } from '@app/shared/services/language/language.service';

@Pipe({
  name: 'localizedDate',
})
export class LocalizedDatePipe implements PipeTransform {
  constructor(private languageService: LanguageService) {}

  transform(value: string, format?: string): string | null {
    const locale = this.languageService.getCurrentLocale();
    if (!locale) {
      return '';
    }
    const datePipe: DatePipe = new DatePipe(locale);
    return datePipe.transform(value, format);
  }
}
