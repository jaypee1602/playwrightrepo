import { Injectable } from '@angular/core';
import { STORED_LANGUAGE } from '@app/shared/constants/store.constants';
import { TranslateService } from '@ngx-translate/core';
import { LocalStoreService } from './local-store.service';

@Injectable({
  providedIn: 'root',
})
export class LanguageService {
  defaultLanguage = 'de';

  constructor(
    private translate: TranslateService,
    private store: LocalStoreService,
  ) {}

  setCurrentLocale(): void {
    this.translate.setDefaultLang(this.defaultLanguage);
    this.translate.use(this.defaultLanguage);
  }

  getCurrentLocale(): string {
    return this.store.getPersisted(STORED_LANGUAGE);
  }

  getMonthByNumber(month: number): string {
    return this.translate.instant(`months.${month}`);
  }
}
