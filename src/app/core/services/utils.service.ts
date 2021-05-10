import { Validators, AbstractControl } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { Observable, from } from 'rxjs';
import { Injectable } from '@angular/core';
import moment, { Moment } from 'moment';
import { CallbackData, Categories, InfoUnitStatus, Category } from '@app/core/models';
import { LESS_PAID_STATUS_ID, LESS_PRE_ASCERTAINED_HAS_PARTNER_ID } from '@app/constants';
import { saveAs } from 'file-saver';

@Injectable({
  providedIn: 'root',
})
export class UtilsService {
  constructor(private translateService: TranslateService) {}

  /**
   * Remove from an object copy all fields with value `null`, `undefined` & etc.
   * @@param source - object to copy without the empty fields
   */
  removeEmptyFieldsFromObject(source: object): object {
    const keys = Object.keys(source);
    const target = {};
    keys.forEach((key) => {
      const current = source[key];
      if (current || current === 0 || typeof current === 'boolean') {
        if (typeof current === 'object') {
          if (!Array.isArray(current)) {
            target[key] = this.removeEmptyFieldsFromObject(current);
          } else {
            target[key] = current.map((item) => {
              if (typeof item === 'object' && !Array.isArray(item)) {
                return this.removeEmptyFieldsFromObject(item);
              }
              return item;
            });
          }
        } else {
          target[key] = current;
        }
      }
    });
    return target;
  }

  /**
   * Make current field required if other field with provided name value unset
   * @@param name - name of other field
   */
  getConditionalRequiredValidator(name: string) {
    return (formControl: AbstractControl) => {
      if (!formControl.parent) {
        return null;
      }

      if (!formControl.parent.get(name).value) {
        return Validators.required(formControl);
      }
      return null;
    };
  }

  /**
   * Counts the number of decimal after the point
   * @@param value - value to check
   */
  countDecimals(value: number): number {
    if (Math.floor(value) === value) {
      return 0;
    }
    const stringValue = value.toString().split('.')[1];
    if (stringValue) {
      return value.toString().split('.')[1].length ? value.toString().split('.')[1].length : 0;
    }
    return 0;
  }

  /**
   * Download provided string as a file
   */
  saveStringAsFile(str: string, fileName: string): Observable<any> {
    return from(
      new Promise((resolve) => {
        const blob = new Blob([str], { type: 'text/plain;charset=utf-8' });
        saveAs(blob, fileName);
        resolve(true);
      }),
    );
  }

  /**
   * Provide number representation of value limited to 2 decimals
   * @@param value - number to limit
   */
  toMoneyPrecision(value: number): number {
    const decimalCount = this.countDecimals(value);
    return decimalCount >= 2 ? Number(value.toFixed(2)) : value;
  }

  ensureDateIsInString(date: string | Moment = null): string {
    if (date === null) {
      return null;
    }
    return typeof date === 'string' ? date : date.format('YYYY-MM-DD');
  }

  /**
   * Converts a date string to Date object
   * @@param dateString - ISO date string in a 'YYYY-MM-DD' format
   */
  dateStringToObject(dateString: string): Date {
    return moment(dateString, 'YYYY-MM-DD').toDate();
  }

  /**
   * Converts a date string to milliseconds value
   * @@param dateString - ISO date string in a 'YYYY-MM-DD' format
   */
  dateStringToMilliseconds(dateString: string): number {
    return moment(dateString, 'YYYY-MM-DD').valueOf();
  }

  /**
   * Converts a date to 'YYYY-MM-DD' format
   * @param date - Date object
   */
  dateToString(date: Date): string {
    return moment(date).format('YYYY-MM-DD');
  }

  /**
   * Converts a date to 'YYYY-MM' format
   * @param date - Date object
   */
  dateToStringOfYearAndMonth(date: Date): string {
    return moment(date).format('YYYY-MM');
  }

  /**
   * Converts a date to number year representation format
   * @param date - Date object
   */
  dateToYearAsNumber(date: Date): number {
    return Number.parseInt(moment(date).format('YYYY'), 10);
  }

  /**
   * Converts a year number to date
   * @param date - Date object
   */
  yearNumberToDate(year: number): Date {
    return moment(year, 'YYYY').toDate();
  }

  /**
   * Converts a date to 'YYY-MM-DDTHH:mm:ssZ' format
   * @param dateString - ISO date string
   */
  stringToDateFormatter(dateString: string): string {
    if (!dateString) {
      throw new TypeError('dateString argument is required');
    }
    return moment(dateString, 'YYY-MM-DDTHH:mm:ssZ').toLocaleString();
  }

  /**
   * Converts a date to 'Mon Tue ...' format
   * @param dateString - ISO date string
   */
  stringToDateOfTheWeek(dateString: string): string {
    if (!dateString) {
      throw new TypeError('dateString argument is required');
    }
    return moment(dateString, 'YYY-MM-DDTHH:mm:ssZ').format('ddd');
  }

  /**
   * Converts a date-time string to date only
   * @param dateString - ISO date string
   */
  stringToDateOnly(dateString: string): string {
    if (!dateString) {
      throw new TypeError('dateString argument is required');
    }
    return moment(dateString, 'YYY-MM-DDTHH:mm:ssZ').format('YYYY-MM-DD');
  }

  /**
   * Converts a date-time string to date only
   * @param dateString - ISO date string
   */
  fullDateStringToDateOnly(dateString: string): string {
    if (!dateString) {
      throw new TypeError('dateString argument is required');
    }
    return moment(dateString, 'YYYY-MM-DDTHH:mm:ssZ').format('YYYY-MM-DD');
  }

  /**
   * Converts a date string formatted as YYYY-MM-DD to YYYY-MM
   * @param dateString - YYYY-MM-DD date string
   */
  dateOnlyStringToYearAndMonth(dateString: string): string {
    const asArray = dateString.split('-');
    return `${asArray[0]}-${asArray[1]}`;
  }

  /**
   * Converts a date to the string representation and sets time and zone to zero
   * @param date - date Object
   */
  stringifyDate(date: Date): string {
    return moment(date).startOf('day').utcOffset(0, true).format('YYYY-MM-DDTHH:mm:ssZ');
  }

  /**
   * Get day string from date object
   * @param date - date Object
   */
  stringifyDateToDayOnly(date: Date): string {
    return moment(date).format('DD');
  }

  /**
   * Get day string from date object
   * @param date - date Object
   */
  stringifyDateToDayAndMonth(date: Date): string {
    return moment(date).format('MM-DD');
  }

  /**
   * Get month string from date object
   * @param date - date Object
   */
  stringifyDateToMonth(date: Date): string {
    return moment(date).format('MMMM');
  }

  /**
   * Converts a date to the string representation
   */
  today(): Date {
    return moment().startOf('day').toDate();
  }

  /**
   * Returns Date for the beginning of the current year
   */
  startOfYear(date?: Date): Date {
    return (date ? moment(date) : moment()).startOf('day').startOf('year').toDate();
  }

  /**
   * Switch date to the start of a particular day of month
   * @param date - date Object
   */
  dateToParticularDayOfMonth(date: Date, day: number): Date {
    return moment(date).startOf('month').startOf('day').set('date', day).toDate();
  }

  /**
   * Switch date to an end of a month
   * @param date - date Object
   */
  dateToEndOfMonth(date: Date): Date {
    return moment(date).endOf('month').toDate();
  }

  /**
   * Switch date to an end of a year
   * @param date - date Object
   */
  dateToEndOfYear(date: Date): Date {
    return moment(date).endOf('year').toDate();
  }

  getRefObjectName(id, refObjects) {
    if (id) {
      const refObject = refObjects?.find((item) => item.id === id);
      return refObject?.name || `${refObject.firstName}${refObject.lastName ? ` ${refObject.lastName}` : ''}`;
    }
    return null;
  }

  getPartnerName(id, partners) {
    if (id) {
      const partner = partners && partners.find((item) => item.id === id);
      return partner ? partner.company : null;
    }
    return null;
  }

  getUsersNames(ids, users): string {
    const usersArr = ids.map((id) => {
      const user = users.find((item) => item.id === id);
      return user && user.username;
    });
    return usersArr.join(', ');
  }

  getUsersEmails(ids, users): string {
    const usersArr = ids.map((id) => {
      const user = users.find((item) => item.id === id);
      return user && user.email;
    });
    return usersArr.join(', ');
  }

  filterByStatus(infoUnit, filterStatuses) {
    const infoUnitStatus = infoUnit.status;
    if (infoUnitStatus < InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER) {
      return filterStatuses.includes(LESS_PRE_ASCERTAINED_HAS_PARTNER_ID);
    }
    if (infoUnitStatus > InfoUnitStatus.ASCERTAINED && infoUnitStatus < InfoUnitStatus.PAID) {
      return filterStatuses.includes(LESS_PAID_STATUS_ID);
    }
    return filterStatuses.includes(infoUnitStatus);
  }

  filterArrayByArray(arr, arrFilter) {
    return arr.filter((el) => arrFilter.some((item) => item.id === el.id));
  }

  mapCategories(categories: Category[]): Category[] {
    return categories.map((category) => {
      const I18N_KEYS = {
        [Categories.INCOMING_INVOICE]: 'categoriesLabels.INCOMING_INVOICE',
        [Categories.OUTGOING_INVOICE]: 'categoriesLabels.OUTGOING_INVOICE',
        [Categories.CREDIT_CONTRACT]: 'categoriesLabels.CREDIT_CONTRACT',
        [Categories.DEBIT_CONTRACT]: 'categoriesLabels.DEBIT_CONTRACT',
        [Categories.IMPORTANT_DOCUMENT]: 'categoriesLabels.IMPORTANT_DOCUMENT',
      };

      return {
        ...category,
        label: this.translateService.instant(I18N_KEYS[category.name]),
        subCategories:
          category.name === Categories.CREDIT_CONTRACT || category.name === Categories.DEBIT_CONTRACT
            ? this.mapSubCategories(category.subCategories)
            : category.subCategories,
      };
    });
  }

  mapSubCategories(subCategories: Category[]): Category[] {
    return subCategories.map((subCategory) => {
      const I18N_KEYS = {
        LEASE_CONTRACT: 'categoriesLabels.LEASE_CONTRACT',
        SERVICE_CONTRACT: 'categoriesLabels.SERVICE_CONTRACT',
        PURCHASE_CONTRACT: 'categoriesLabels.PURCHASE_CONTRACT',
        WORK_CONTRACT: 'categoriesLabels.WORK_CONTRACT',
        LEASING_CONTRACT: 'categoriesLabels.LEASING_CONTRACT',
        LOAN_CONTRACT: 'categoriesLabels.LOAN_CONTRACT',
        OTHER_CONTRACT: 'categoriesLabels.OTHER_CONTRACT',
      };
      return {
        ...subCategory,
        label: this.translateService.instant(I18N_KEYS[subCategory.name] ?? ''),
      };
    });
  }

  getIconName(category, refObjectId, refObjects, status) {
    const categoryType = this.getCategory(category);
    const refObjectType = this.getRefObjectType(refObjectId, refObjects);
    const statusType = this.getStatusType(status);
    if (categoryType && refObjectType && statusType) {
      return `${categoryType}_${refObjectType}_${statusType}`;
    }
    return 'status_00';
  }

  getCategory(category) {
    // eslint-disable-next-line
    return category
      ? category === Categories.DEBIT_CONTRACT || category === Categories.CREDIT_CONTRACT
        ? 'CONTRACTS'
        : 'INVOICES'
      : null;
  }

  getRefObjectType(id, refObjects) {
    if (!id) {
      return null;
    }
    const refObject = refObjects && refObjects.find((item) => item.id === id);
    return refObject && refObject.nodeType;
  }

  getStatusType(status) {
    switch (true) {
      case status === InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER:
        return '01';
      case status > InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER && status <= InfoUnitStatus.ASCERTAINED:
        return '02';
      case status > InfoUnitStatus.ASCERTAINED && status < InfoUnitStatus.PAID:
        return '03';
      case status >= InfoUnitStatus.PAID:
        return '04';
      default:
        return '';
    }
  }

  handleTeapotError(callbackData: CallbackData) {
    const { webFormUri, callbackUuid } = callbackData;
    const url = `${webFormUri}?redirectUrl=${window.location.href}?callbackUuid=${callbackUuid}`;
    window.open(url, '_self');
  }

  sortCategoryAccounts(arr) {
    return [...arr]
      .sort((a, b) => a.position - b.position)
      .map((item) => {
        if (item.children && item.children.length) {
          this.sortCategoryAccounts(item.children);
        }
        return {
          ...item,
          children: item.children?.length ?? this.sortCategoryAccounts(item.children),
        };
      });
  }
}
