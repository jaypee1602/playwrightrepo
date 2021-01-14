import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  defaultLanguage = 'de';

  constructor(private translate: TranslateService) {}

  checkCurrentLocale() {
    this.translate.setDefaultLang(this.defaultLanguage);
    this.translate.use(this.defaultLanguage);
  }

  getMonthByNumber(month: number) {
    return this.translate.instant(`months.${month}`);
  }
}
