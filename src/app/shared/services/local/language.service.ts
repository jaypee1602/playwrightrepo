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

  getThousandSeparator(): '.' | ',' {
    return this.getCurrentLocale() === 'de' ? '.' : ',';
  }

  getDecimalSeparator(): '.' | ',' {
    return this.getCurrentLocale() === 'de' ? ',' : '.';
  }

  transformNumberBasedOnLang(value: string): number {
    let tempValue = value?.toString().replace(RegExp('\\' + this.getThousandSeparator(), 'g'), '') // eslint-disable-line
    if (this.getCurrentLocale() === 'de') {
      tempValue = tempValue?.replace(/,/g, '.');
    }

    return +tempValue;
  }

  public cleanUpCurrencyValue(value: string): number {
    let tempValue = value.toString();
    if (this.getCurrentLocale().includes('en')) {
      tempValue = tempValue.replace(/[^0-9.-]/g, '');
    } else {
      tempValue = tempValue.replace(/[^0-9,-]/g, '');
      tempValue = tempValue.replace(/,/g, '.');
    }
    return Number(tempValue);
  }

  public tranformDecimalSeparator(value: string): string {
    let tempValue = value;
    if (this.getCurrentLocale() === 'de') {
      tempValue = value.replace(/\./g, ',');
    }

    return tempValue;
  }

  public transformNumberIntoGermanFormat(value: string): string {
    let tempValue = value;
    const splittedValue = tempValue.split('.');
    if (tempValue.includes(',') && tempValue.includes('.')) {
      tempValue = value.replace(/\./g, '');
    } else if (
      tempValue.includes(this.getThousandSeparator()) &&
      splittedValue[splittedValue.length - 1].length > 2
    ) {
      tempValue = value.replace(/\./g, '');
    } else if (
      tempValue.includes(this.getThousandSeparator()) &&
      splittedValue[splittedValue.length - 1].length <= 2
    ) {
      tempValue = value.replace(/\./g, ',');
    }
    return tempValue;
  }
}
