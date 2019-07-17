import { Injectable } from '@angular/core';
import * as moment from 'moment';

@Injectable({
  providedIn: 'root'
})
export class UtilsService {

  constructor() { }

  /**
   * Converts a date to 'M/d/yy' format
   * @param dateString
   */
  stringToDateFormatter(dateString: string): string {
    return moment(dateString, 'YYY-MM-DDTHH:mm:ssZ').toDate().toLocaleDateString();
  }
}
