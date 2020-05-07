import {Injectable} from '@angular/core';
import moment, { Moment } from 'moment';
import {CATEGORIES_LABELS} from '@app/constants';

@Injectable({
  providedIn: 'root'
})
export class UtilsService {

  constructor() {
  }


  ensureDateIsInString(date: string | Moment): string {
    if (date) {
      return typeof date === 'string' ? date : date.format('YYYY-MM-DD');
    }
  }

  /**
   * Converts a date to 'M/d/yy' format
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
   * Converts a date to the string representation
   * @param date - date Object
   */
  stringifyDate(date: Date): string {
    return moment(date).startOf('day').format('YYYY-MM-DDTHH:mm:ssZ');
  }

  /**
   * Converts a date to the string representation
   */
  today(): Date {
    return moment().startOf('day').toDate();
  }

  getRefObjectName(id, refObjects) {
    if (id) {
      const refObject = refObjects && refObjects.find(item => item.id === id);
      return refObject ?
        refObject.name ? refObject.name : refObject.firstName + ' ' + (refObject.lastName ? refObject.lastName : '') : null;
    }
  }

  getPartnerName(id, partners) {
    if (id) {
      const partner = partners && partners.find(item => item.id === id);
      return partner ? partner.name : null;
    }
  }

  filterArrayByArray(arr, arrFilter) {
    return arr.filter(el => arrFilter.some(item => item.id === el.id));
  }

  mapCategories(categories) {
    categories.forEach(category => {
      switch (category.name) {
        case 'INCOMING_INVOICE':
          category.label = CATEGORIES_LABELS.INCOMING_INVOICE;
          break;
        case 'OUTGOING_INVOICE':
          category.label = CATEGORIES_LABELS.OUTGOING_INVOICE;
          break;
        case 'CONTRACT':
          category.label = CATEGORIES_LABELS.CONTRACT;
          category.subCategories.forEach(subCategory => {
            switch (subCategory.name) {
              case 'LEASE_CONTRACT':
                subCategory.label = CATEGORIES_LABELS.LEASE_CONTRACT;
                break;
              case 'SERVICE_CONTRACT':
                subCategory.label = CATEGORIES_LABELS.SERVICE_CONTRACT;
                break;
              case 'PURCHASE_CONTRACT':
                subCategory.label = CATEGORIES_LABELS.PURCHASE_CONTRACT;
                break;
              case 'WORK_CONTRACT':
                subCategory.label = CATEGORIES_LABELS.WORK_CONTRACT;
                break;
              case 'LEASING_CONTRACT':
                subCategory.label = CATEGORIES_LABELS.LEASING_CONTRACT;
                break;
              case 'LOAN_CONTRACT':
                subCategory.label = CATEGORIES_LABELS.LOAN_CONTRACT;
                break;
              case 'OTHER_CONTRACT':
                subCategory.label = CATEGORIES_LABELS.OTHER_CONTRACT;
                break;
              default:
                subCategory.label = '';
            }
          });
          break;
        default:
          category.label = '';
      }
    });
    return categories;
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
    const valueLen = type === '[object Array]' ? value.length : Object.keys(value).length;
    const otherLen = type === '[object Array]' ? other.length : Object.keys(other).length;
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
      } else { // Otherwise, do a simple comparison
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
        } else {
          if (item1 !== item2) {
            return false;
          }
        }
      }
    };
    // Compare properties
    if (type === '[object Array]') {
      for (let i = 0; i < valueLen; i++) {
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
