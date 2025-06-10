import { Injectable, Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';
import { LanguageService } from '@app/shared/services/local';

@Pipe({
  name: 'localizedDate',
})
@Injectable({
  providedIn: 'root',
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
