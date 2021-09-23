import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UtilsService } from '@app/core/services';
import { TranslateService } from '@ngx-translate/core';

interface Quota {
  [yearMonth: string]: number;
}
interface QuotaItems {
  [year: string]: QuotaItem;
}
interface QuotaItem {
  year: number;
  yearQuota: string | number;
  monthsQuota: { [key: string]: number };
}

@Component({
  selector: 'do-unit-quotas',
  templateUrl: './unit-quotas.component.html',
  styleUrls: ['./unit-quotas.component.scss'],
})
export class UnitQuotasComponent {
  quotaPerYearList = [
    {
      name: '0%',
      value: 0,
    },
    {
      name: '100%',
      value: 100,
    },
    {
      name: this.translateService.instant('labels.custom'),
      value: 'custom',
    },
  ];

  items: QuotaItems = {};

  selectedYear = this.utilsService.currentYearAsNumber();

  isChecked = false;

  @Input() set quotas(quotas: Quota) {
    if (quotas && Object.keys(quotas).length !== 0) {
      this.setQuotas(quotas);
    } else {
      this.setInitQuotas();
    }
  }

  @Output() changeQuotas = new EventEmitter();

  constructor(private utilsService: UtilsService, private translateService: TranslateService) {}

  private setInitQuotas(year = this.selectedYear) {
    this.items[year] = {
      year,
      yearQuota: null,
      monthsQuota: {
        '01': null,
        '02': null,
        '03': null,
        '04': null,
        '05': null,
        '06': null,
        '07': null,
        '08': null,
        '09': null,
        '10': null,
        '11': null,
        '12': null,
      },
    };
  }

  private setQuotas(quotas) {
    const obj = {};
    // group into ngModel structure
    Object.entries(quotas).forEach(([date, quota]) => {
      const [year, month] = date.split('-');
      if (!obj[year]) obj[year] = {};
      if (!obj[year].monthsQuota) obj[year].monthsQuota = {};
      obj[year].year = +year;
      if (date.includes(year)) {
        obj[year].monthsQuota[month] = quota;
      }
    });
    // set yearQuota after grouping
    Object.entries(obj).forEach(([year, quotaItem]) => {
      const { monthsQuota } = quotaItem as QuotaItem;
      const monthsLength = Object.keys(monthsQuota).length;
      if (monthsLength === 12) {
        const monthsValues = Object.values(monthsQuota);
        const monthValue = monthsValues[0];
        const allEqual = monthsValues.every((value) => value === monthValue);
        obj[year].yearQuota = allEqual && (monthValue === 0 || monthValue === 100) ? monthValue : 'custom';
      } else if (monthsLength < 12) {
        obj[year].yearQuota = 'custom';
      } else {
        obj[year].yearQuota = null;
      }
    });

    this.items = { ...obj };

    // set item for selected year if it was cleared by selection mat-option with null value
    if (this.selectedYear && !this.items[this.selectedYear]) {
      this.setInitQuotas(this.selectedYear);
    }
  }

  private getQuotas() {
    const filteredQuotas = Object.values(this.items).filter(
      (item: QuotaItem) => item.yearQuota !== null && item.yearQuota !== undefined,
    );
    const quotas = {};
    if (filteredQuotas && filteredQuotas.length) {
      filteredQuotas.forEach((item: QuotaItem) => {
        Object.entries(item.monthsQuota).forEach(([key, value]) => {
          if (value !== null && value !== undefined) {
            quotas[`${item.year}-${key}`] = value;
          }
        });
      });
    }
    return quotas;
  }

  onChangeYear(year: number): void {
    this.items[year] = {
      year,
      yearQuota: this.setYearQuota(year),
      monthsQuota: {
        '01': this.setMonthQuotaById(year, '01'),
        '02': this.setMonthQuotaById(year, '02'),
        '03': this.setMonthQuotaById(year, '03'),
        '04': this.setMonthQuotaById(year, '04'),
        '05': this.setMonthQuotaById(year, '05'),
        '06': this.setMonthQuotaById(year, '06'),
        '07': this.setMonthQuotaById(year, '07'),
        '08': this.setMonthQuotaById(year, '08'),
        '09': this.setMonthQuotaById(year, '09'),
        '10': this.setMonthQuotaById(year, '10'),
        '11': this.setMonthQuotaById(year, '11'),
        '12': this.setMonthQuotaById(year, '12'),
      },
    };
    this.selectedYear = year;
  }

  selectYearQuota(yearQuota: string, year: string): void {
    this.setMonthsQuotaByYearQuota(yearQuota, year);
    if (yearQuota !== 'custom') {
      this.changeQuotas.emit(this.getQuotas());
    }
  }

  changeCustomMonthQuota(): void {
    setTimeout(() => this.changeQuotas.emit(this.getQuotas()));
  }

  setYearQuota(year: number): string | number {
    return this.items[year] ? this.items[year].yearQuota ?? this.items[year].yearQuota : null;
  }

  setMonthQuotaById(year: number, id: string): number {
    return this.items[year] ? this.items[year].monthsQuota[id] ?? this.items[year].monthsQuota[id] : null;
  }

  private setMonthsQuotaByYearQuota(yearQuota, year: string): void {
    const quota = yearQuota === 'custom' ? null : yearQuota;
    this.items[year].monthsQuota = {
      '01': quota,
      '02': quota,
      '03': quota,
      '04': quota,
      '05': quota,
      '06': quota,
      '07': quota,
      '08': quota,
      '09': quota,
      '10': quota,
      '11': quota,
      '12': quota,
    };
  }
}
