import { TranslateService } from '@ngx-translate/core';
import { Observable, from } from 'rxjs';
import { Injectable } from '@angular/core';
import moment, { Moment } from 'moment';
import { CallbackData, Categories, InfoUnitStatus } from '@app/core/models';
import { LESS_PAID_STATUS_ID } from '@app/constants';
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
   * Counts the number of decimal after the point
   * @@param value - value to check
   */
  countDecimals(value: number): number {
    if (Math.floor(value) === value) {
      return 0;
    }
    const stringValue = value.toString().split('.')[1];
    if (stringValue) {
      return value.toString().split('.')[1].length
        ? value.toString().split('.')[1].length
        : 0;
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

  ensureDateIsInString(date: string | Moment): string {
    if (date) {
      return typeof date === 'string' ? date : date.format('YYYY-MM-DD');
    }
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
    if (dateString) {
      return moment(dateString, 'YYY-MM-DDTHH:mm:ssZ').toLocaleString();
    }
  }

  /**
   * Converts a date to 'Mon Tue ...' format
   * @param dateString - ISO date string
   */
  stringToDateOfTheWeek(dateString: string): string {
    if (dateString) {
      return moment(dateString, 'YYY-MM-DDTHH:mm:ssZ').format('ddd');
    }
  }

  /**
   * Converts a date-time string to date only
   * @param dateString - ISO date string
   */
  stringToDateOnly(dateString: string): string {
    if (dateString) {
      return moment(dateString, 'YYY-MM-DDTHH:mm:ssZ').format('YYYY-MM-DD');
    }
  }

  /**
   * Converts a date-time string to date only
   * @param dateString - ISO date string
   */
  fullDateStringToDateOnly(dateString: string): string {
    if (dateString) {
      return moment(dateString, 'YYYY-MM-DDTHH:mm:ssZ').format('YYYY-MM-DD');
    }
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
    return moment(date)
      .startOf('day')
      .utcOffset(0, true)
      .format('YYYY-MM-DDTHH:mm:ssZ');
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
    return (date ? moment(date) : moment())
      .startOf('day')
      .startOf('year')
      .toDate();
  }

  /**
   * Switch date to the start of a particular day of month
   * @param date - date Object
   */
  dateToParticularDayOfMonth(date: Date, day: number): Date {
    return moment(date)
      .startOf('month')
      .startOf('day')
      .set('date', day)
      .toDate();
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
      const refObject = refObjects && refObjects.find((item) => item.id === id);
      return refObject
        ? refObject.name ||
            `${refObject.firstName}${
              refObject.lastName ? ` ${refObject.lastName}` : ''
            }`
        : null;
    }
  }

  getPartnerName(id, partners) {
    if (id) {
      const partner = partners && partners.find((item) => item.id === id);
      return partner ? partner.company : null;
    }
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
    if (
      infoUnitStatus === InfoUnitStatus.UPLOADED &&
      !(infoUnit.category && infoUnit.refObjectId)
    ) {
      return filterStatuses.includes(InfoUnitStatus.UPLOADED);
    }
    if (
      (infoUnitStatus > InfoUnitStatus.UPLOADED &&
        infoUnitStatus <= InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER) ||
      (infoUnitStatus === InfoUnitStatus.UPLOADED &&
        infoUnit.category &&
        infoUnit.refObjectId)
    ) {
      return filterStatuses.includes(
        InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER,
      );
    }
    if (
      infoUnitStatus > InfoUnitStatus.ASCERTAINED &&
      infoUnitStatus < InfoUnitStatus.PAID
    ) {
      return filterStatuses.includes(LESS_PAID_STATUS_ID);
    }
    if (infoUnitStatus >= InfoUnitStatus.PAID) {
      return filterStatuses.includes(InfoUnitStatus.PAID);
    }
    return filterStatuses.includes(infoUnitStatus);
  }

  filterArrayByArray(arr, arrFilter) {
    return arr.filter((el) => arrFilter.some((item) => item.id === el.id));
  }

  mapCategories(categories) {
    categories.forEach((category) => {
      switch (category.name) {
        case 'INCOMING_INVOICE':
          category.label = this.translateService.instant(
            'categoriesLabels.INCOMING_INVOICE',
          );
          break;
        case 'OUTGOING_INVOICE':
          category.label = this.translateService.instant(
            'categoriesLabels.OUTGOING_INVOICE',
          );
          break;
        case 'CREDIT_CONTRACT':
          category.label = this.translateService.instant(
            'categoriesLabels.CREDIT_CONTRACT',
          );
          category.subCategories = this.mapSubCategories(
            category.subCategories,
          );
          break;
        case 'DEBIT_CONTRACT':
          category.label = this.translateService.instant(
            'categoriesLabels.DEBIT_CONTRACT',
          );
          category.subCategories = this.mapSubCategories(
            category.subCategories,
          );
          break;
        default:
          category.label = '';
      }
    });
    return categories;
  }

  mapSubCategories(subCategories) {
    subCategories.forEach((subCategory) => {
      switch (subCategory.name) {
        case 'LEASE_CONTRACT':
          subCategory.label = this.translateService.instant(
            'categoriesLabels.LEASE_CONTRACT',
          );
          break;
        case 'SERVICE_CONTRACT':
          subCategory.label = this.translateService.instant(
            'categoriesLabels.SERVICE_CONTRACT',
          );
          break;
        case 'PURCHASE_CONTRACT':
          subCategory.label = this.translateService.instant(
            'categoriesLabels.PURCHASE_CONTRACT',
          );
          break;
        case 'WORK_CONTRACT':
          subCategory.label = this.translateService.instant(
            'categoriesLabels.WORK_CONTRACT',
          );
          break;
        case 'LEASING_CONTRACT':
          subCategory.label = this.translateService.instant(
            'categoriesLabels.LEASING_CONTRACT',
          );
          break;
        case 'LOAN_CONTRACT':
          subCategory.label = this.translateService.instant(
            'categoriesLabels.LOAN_CONTRACT',
          );
          break;
        case 'OTHER_CONTRACT':
          subCategory.label = this.translateService.instant(
            'categoriesLabels.OTHER_CONTRACT',
          );
          break;
        default:
          subCategory.label = '';
      }
    });
    return subCategories;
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
    return category
      ? category === Categories.DEBIT_CONTRACT ||
        category === Categories.CREDIT_CONTRACT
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
      case status <= InfoUnitStatus.PRE_ASCERTAINED_HAS_PARTNER:
        return '01';
      case status <= InfoUnitStatus.ASCERTAINED:
        return '02';
      case status < InfoUnitStatus.PAID:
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
    [...arr].sort((a, b) => a.position - b.position);
    for (const item of arr) {
      if (item.children && item.children.length) {
        this.sortCategoryAccounts(item.children);
      }
    }
  }

  compareObjects(value, other) {
    // Get the value type
    const type = Object.prototype.toString.call(value);
    // If the two objects are not the same type, return false
    if (type !== Object.prototype.toString.call(other)) {
      return false;
    }
    // If items are not an object or array, return false
    if (['[object Array]', '[object Object]'].indexOf(type) < 0) {
      return false;
    }
    // Compare the length of the length of the two items
    const valueLen =
      type === '[object Array]' ? value.length : Object.keys(value).length;
    const otherLen =
      type === '[object Array]' ? other.length : Object.keys(other).length;
    if (valueLen !== otherLen) {
      return false;
    }
    // Compare two items
    const compare = (item1, item2) => {
      // Get the object type
      const itemType = Object.prototype.toString.call(item1);

      // If an object or array, compare recursively
      if (['[object Array]', '[object Object]'].indexOf(itemType) >= 0) {
        if (!this.compareObjects(item1, item2)) {
          return false;
        }
      } else {
        // Otherwise, do a simple comparison
        // If the two items are not the same type, return false
        if (itemType !== Object.prototype.toString.call(item2)) {
          return false;
        }
        // Else if it's a function, convert to a string and compare
        // Otherwise, just compare
        if (itemType === '[object Function]') {
          if (item1.toString() !== item2.toString()) {
            return false;
          }
        } else if (item1 !== item2) {
          return false;
        }
      }
    };
    // Compare properties
    if (type === '[object Array]') {
      for (let i = 0; i < valueLen; i += 1) {
        if (compare(value[i], other[i]) === false) {
          return false;
        }
      }
    } else {
      for (const key in value) {
        if (value.hasOwnProperty(key)) {
          if (compare(value[key], other[key]) === false) {
            return false;
          }
        }
      }
    }
    // If nothing failed, return true
    return true;
  }
}
