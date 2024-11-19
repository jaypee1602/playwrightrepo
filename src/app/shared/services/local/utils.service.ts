import { Validators, AbstractControl } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';
import { from, Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { DateTime } from 'luxon';
import {
  Categories,
  Category,
  RefObject,
  Partner,
  User,
  InformationUnit,
  NodeTypeIds,
  InfoUnitStatusString,
  InfoUnitStatusNumber,
} from '@app/shared/models';
import { LESS_PAID_STATUS_ID, LESS_PRE_ASCERTAINED_HAS_PARTNER_ID } from '@app/shared/constants';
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
  removeEmptyFieldsFromObject(source: unknown): unknown {
    if (!source) {
      return null;
    }
    const keys = Object.keys(source);
    const target = {};
    keys.forEach((key) => {
      const current = source[key];
      if (this.exitSource(current)) {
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

  private exitSource(current) {
    return current || current === 0 || typeof current === 'boolean';
  }

  /**
   * Make current field required if other field with provided name value unset
   * @@param name - name of other field
   */
  getConditionalRequiredValidator(name: string): Validators | null {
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
  saveStringAsFile(str: string, fileName: string): Observable<unknown> {
    return from(
      new Promise((resolve) => {
        const blob = new Blob([str], { type: 'text/plain;charset=utf-8' });
        saveAs(blob, fileName);
        resolve(true);
      }),
    );
  }

  /**
   * Download provided Zip as a file
   */
  saveZipFile(blob: Blob, fileName: string): Observable<unknown> {
    return from(
      new Promise((resolve) => {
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

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  ensureDateIsInString(date): string {
    if (date === null) {
      return null;
    }
    return typeof date === 'string' ? date : date.format('YYYY-MM-DD');
  }

  /**
   * Converts a date string to Date object
   * @@param dateString - ISO date string
   */
  dateStringToObject(dateString: string): Date {
    return DateTime.fromISO(dateString).toJSDate();
  }

  /**
   * Converts a date string to milliseconds value
   * @@param dateString - ISO date string
   */
  dateStringToMilliseconds(dateString: string): number {
    return DateTime.fromISO(dateString).toMillis();
  }

  /**
   * Converts a date to ISO date format
   * @param date - Date object
   */
  dateToISODate(date: Date): string {
    return DateTime.fromJSDate(date).toISODate();
  }

  /**
   * Converts a date to 'yyyy-MM' format
   * @param date - Date object
   */
  dateToStringOfYearAndMonth(date: Date): string {
    return DateTime.fromJSDate(date).toFormat('yyyy-MM');
  }

  /**
   * Converts a date to 'yyyy-MM-DD' format
   * @param date - Date object
   */
  dateToStringOfYearAndMonthAndDay(date: string | Date): string {
    if (!date) {
      return null;
    }
    return typeof date === 'string'
      ? DateTime.fromISO(date).toFormat('yyyy-MM-dd')
      : DateTime.fromJSDate(new Date(date)).toFormat('yyyy-MM-dd');
  }

  /**
   * Get current year as number
   */
  currentYearAsNumber(): number {
    return DateTime.now().year;
  }

  /**
   * Converts a year number to date
   * @param year - number
   */
  yearNumberToDate(year: number): Date {
    return DateTime.fromObject({ year }).toJSDate();
  }

  /**
   * Converts a date-time string to date only
   * @param dateString - ISO date string
   */
  fullDateStringToISODate(dateString: string): string {
    if (!dateString) {
      throw new TypeError('dateString argument is required');
    }
    return DateTime.fromISO(dateString).toISODate();
  }

  /**
   * Converts a date to Year and month with leading zero
   * @param dateString - ISO date string
   * return YYYY-MM leading with zero
   */
  dateYearMonthLeadingZero(dateString: Date): string {
    const date = new Date(dateString);
    const month = date.getMonth() + 1;
    const year = date.getFullYear();
    const monthZero = month.toString().padStart(2, '0');
    return dateString ? `${year}-${monthZero}` : null;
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
  stringifyJSDate(date: Date): string {
    return DateTime.fromJSDate(date).toUTC(0, { keepLocalTime: true }).toFormat("yyyy-MM-dd'T'HH:mm:ssZZ");
  }

  /**
   * Check date type and converts a date to the string representation and sets time and zone to zero
   */
  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  stringifyDate(date): string {
    if (date === null) {
      return null;
    }
    const stringISODate = typeof date === 'string' ? date : date.format('YYYY-MM-DD');
    return DateTime.fromISO(stringISODate)
      .toUTC(0, { keepLocalTime: true })
      .toFormat("yyyy-MM-dd'T'HH:mm:ssZZ");
  }

  /**
   * Returns today's Date
   */
  today(): Date {
    return DateTime.now().startOf('day').toJSDate();
  }

  /**
   * Returns Date for the beginning of the current year
   */
  startOfYear(date?: Date): Date {
    return (date ? DateTime.fromJSDate(date) : DateTime.now()).startOf('day').startOf('year').toJSDate();
  }

  /**
   * Returns Date for the ending of the current year
   */
  endOfYear(date?: Date): Date {
    return (date ? DateTime.fromJSDate(date) : DateTime.now()).endOf('day').endOf('year').toJSDate();
  }

  /**
   * Switch date to the start of a particular day of month
   * @param date - date Object
   * @param day - number
   */
  dateToParticularDayOfMonth(date: Date, day: number): Date {
    return DateTime.fromJSDate(date).startOf('month').startOf('day').set({ day }).toJSDate();
  }

  /**
   * Switch date to an end of a month
   * @param date - date Object
   */
  dateToEndOfMonth(date: Date): Date {
    return DateTime.fromJSDate(date).endOf('month').toJSDate();
  }

  /**
   * Switch date to an end of a year
   * @param date - date Object
   */
  dateToEndOfYear(date: Date): Date {
    return DateTime.fromJSDate(date).endOf('year').toJSDate();
  }

  getRefObjectName(id: number, refObjects: RefObject[]): string {
    if (id) {
      const refObject = refObjects?.find((item) => item.id === id);
      return (
        refObject?.name || `${refObject?.firstName}${refObject?.lastName ? ` ${refObject.lastName}` : ''}`
      );
    }
    return null;
  }

  getPartnerName(id: number, partners: Partner[]): string {
    if (id) {
      const partner = partners?.find((item) => item.id === id);
      return partner ? partner.company : null;
    }
    return null;
  }

  getUsersNames(ids: number[], users: User[]): string {
    const usersArr = ids.map((id) => {
      const user = users.find((item) => item.id === id);
      return user?.username;
    });
    return usersArr.join(', ');
  }

  getUsersEmails(ids: number[], users: User[]): string {
    const usersArr = ids.map((id) => {
      const user = users.find((item) => item.id === id);
      return user?.email;
    });
    return usersArr.join(', ');
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  filterByStatus(infoUnit: InformationUnit, filterStatuses): void {
    const { status } = infoUnit;
    if (InfoUnitStatusNumber[status] < InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER) {
      return filterStatuses.includes(LESS_PRE_ASCERTAINED_HAS_PARTNER_ID);
    }
    if (
      InfoUnitStatusNumber[status] > InfoUnitStatusNumber.ASCERTAINED &&
      InfoUnitStatusNumber[status] < InfoUnitStatusNumber.PAID
    ) {
      return filterStatuses.includes(LESS_PAID_STATUS_ID);
    }
    return filterStatuses.includes(status);
  }

  filterArrayByArray(arr: InformationUnit[], arrFilter: InformationUnit[]): InformationUnit[] {
    return arr.filter((el) => arrFilter.some((item) => item.id === el.id));
  }

  mapCategories(categories: Category[]): Category[] {
    return categories.map((category) => {
      const I18N_KEYS = {
        [Categories.INCOMING_INVOICE]: 'categoriesLabels.INCOMING_INVOICE',
        [Categories.OUTGOING_INVOICE]: 'categoriesLabels.OUTGOING_INVOICE',
        [Categories.COST_CONTRACT]: 'categoriesLabels.COST_CONTRACT',
        [Categories.REVENUE_CONTRACT]: 'categoriesLabels.REVENUE_CONTRACT',
        [Categories.IMPORTANT_DOCUMENT]: 'categoriesLabels.IMPORTANT_DOCUMENT',
      };

      return {
        ...category,
        label: this.translateService.instant(I18N_KEYS[category.name]),
        subCategories: category.subCategories?.length
          ? this.mapSubCategories(category.subCategories)
          : category.subCategories,
      };
    });
  }

  mapSubCategories(subCategories: Category[]): Category[] {
    return subCategories.map((subCategory) => {
      const generateSubCategoryLabel = (categoryName) => `categoriesLabels.${categoryName}`;
      const subLabelKey = generateSubCategoryLabel(`${subCategory.name}_SUB`);

      return {
        ...subCategory,
        subLabel:
          subLabelKey !== this.translateService.instant(subLabelKey)
            ? this.translateService.instant(subLabelKey)
            : '',

        label: this.translateService.instant(generateSubCategoryLabel(subCategory.name)),
      };
    });
  }

  getIconName(
    category: string,
    refObjectId: number,
    refObjects: RefObject[],
    status: InfoUnitStatusString,
  ): string {
    const categoryType = this.getCategory(category);
    const refObjectType = this.getRefObjectType(refObjectId, refObjects);
    const statusType = this.getStatusType(status);
    if (categoryType && refObjectType && statusType) {
      return `${categoryType}_${refObjectType}_${statusType}`;
    }
    return 'status_00';
  }

  getCategory(category: string): string | null {
    // eslint-disable-next-line
    if (category) {
      return category === Categories.REVENUE_CONTRACT || category === Categories.COST_CONTRACT
        ? 'CONTRACTS'
        : 'INVOICES';
    }
    return null;
  }

  public isCategoryNegativeAmount(category: Categories) {
    return category === Categories.COST_CONTRACT || category === Categories.INCOMING_INVOICE;
  }

  getRefObjectType(id: number, refObjects: RefObject[]): NodeTypeIds | null {
    if (!id) {
      return null;
    }
    const refObject = refObjects?.find((item) => item.id === id);
    return refObject?.nodeType;
  }

  getStatusType(status: InfoUnitStatusString): string {
    switch (true) {
      case status === InfoUnitStatusString.PRE_ASCERTAINED_HAS_PARTNER:
        return '01';
      case InfoUnitStatusNumber[status] > InfoUnitStatusNumber.PRE_ASCERTAINED_HAS_PARTNER &&
        InfoUnitStatusNumber[status] <= InfoUnitStatusNumber.ASCERTAINED:
        return '02';
      case InfoUnitStatusNumber[status] > InfoUnitStatusNumber.ASCERTAINED &&
        InfoUnitStatusNumber[status] < InfoUnitStatusNumber.PAID:
        return '03';
      case InfoUnitStatusNumber[status] >= InfoUnitStatusNumber.PAID:
        return '04';
      default:
        return '';
    }
  }

  handleTeapotError(callbackData: { webFormUri; callbackUuid }): void {
    const { webFormUri, callbackUuid } = callbackData;
    const url = `${webFormUri}?redirectUrl=${window.location.href}?callbackUuid=${callbackUuid}`;
    window.open(url, '_self');
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  sortCategoryAccounts(arr): unknown[] {
    return [...arr]
      .sort((a, b) => a.position - b.position)
      .map((item) => {
        if (item?.children?.length) {
          this.sortCategoryAccounts(item.children);
        }
        return {
          ...item,
          children: item.children?.length ?? this.sortCategoryAccounts(item.children),
        };
      });
  }

  dateToISOString(date: Date, isFullDate?: boolean): string {
    if (!date) {
      return null;
    }
    const isoString = new Date(date)?.toISOString();
    return isFullDate ? isoString.substring(0, 10) : isoString.substring(0, 7);
  }

  // DWA-973
  isNegativeAmount(informationUnitCategory) {
    return (
      informationUnitCategory === Categories.COST_CONTRACT ||
      informationUnitCategory === Categories.INCOMING_INVOICE
    );
  }
}
