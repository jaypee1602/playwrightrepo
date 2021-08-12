import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  defaultLanguage = 'de';

  constructor(private translate: TranslateService) {}

  checkCurrentLocale(): void {
    this.translate.setDefaultLang(this.defaultLanguage);
    this.translate.use(this.defaultLanguage);
  }

  getMonthByNumber(month: number): string {
    return this.translate.instant(`months.${month}`);
  }
}
