import { Component, input, Input } from '@angular/core';
import { TotalsDescriptor, AccountTotalsDescriptor } from '@app/shared/models';
import { MatTableDataSource } from '@angular/material/table';
import { UtilsService } from '@app/shared/services/local';
import { routesList } from '@app/shared/constants';
import { BpaMonths } from '@app/shared/models/bpa.model';
import { SusaAccountModel, SusaModel } from '@app/shared/models/buha.model';

declare interface DateListItem {
  startDate: string;
  endDate: string;
  timeUnit: string;
  monthKey: string;
  endDateDayOnly: string;
  key: string;
}

declare interface TableValue {
  [key: string]: number | string;
  name: string;
}

enum BuhaRewviewGridColumnNames {
  ACCOUNT_NUMBER = 'accountNumber',
  NAME = 'name',
  OB_VALUE = 'obValue',
  YEAR_END_BALANCE = 'yearEndBalance',
}

@Component({
  selector: 'do-susa-review-grid',
  templateUrl: './susa-review-grid.component.html',
  styleUrls: ['./susa-review-grid.component.scss'],
})
export class SusaReviewGridComponent {
  dataSource: MatTableDataSource<TableValue>;

  displayedColumns: string[];

  valuesList: TableValue[] = [];

  _datesList: DateListItem[];

  private _totals: SusaAccountModel[];

  routesList = routesList;

  @Input() refObjectId: string | number;

  @Input() hideNames = false;

  @Input() showObValues = true;

  @Input() set totals(totals: SusaAccountModel[]) {
    if (totals) {
      this.valuesList = [];
      this._totals = totals;
      this.processTotals();
    }
  }

  @Input() set datesList(list: { startDate: string; monthKey: string; endDate: string }[]) {
    if (list) {
      const mappedList = list.map(
        (item) =>
          ({
            ...item,
            key: item.startDate + item.endDate,
          }) as DateListItem,
      );
      const keysList = mappedList.map((item) => item.key);
      const showObColumn = this.showObValues ? [BuhaRewviewGridColumnNames.OB_VALUE] : [];
      this._datesList = mappedList;
      this.displayedColumns = this.hideNames
        ? [...showObColumn, ...keysList, BuhaRewviewGridColumnNames.YEAR_END_BALANCE]
        : [
            BuhaRewviewGridColumnNames.ACCOUNT_NUMBER,
            BuhaRewviewGridColumnNames.NAME,
            ...showObColumn,
            ...keysList,
            BuhaRewviewGridColumnNames.YEAR_END_BALANCE,
          ];
      this.processTotals();
    }
  }

  @Input() activeYear = this.utilsService.currentYearAsNumber();

  get startYearDate(): Date {
    return new Date(this.activeYear, 0, 1);
  }

  get endYearDate(): Date {
    return new Date(this.activeYear, 11, 31);
  }

  constructor(protected utilsService: UtilsService) {}

  private processTotals(totals = this._totals) {
    console.warn('totals', totals);
    console.warn('this._datesList', this._datesList);

    if (!totals || !this._datesList) return;

    this._datesList.forEach((date, i) => {
      totals.forEach((total) => {
        const { accountName, accountNumber, values } = total;
        let item = this.valuesList.find((v) => v.name === accountName);

        if (!item) {
          item = {
            name: accountName,
            accountNumber,
            obValue: values[0].balance,
            yearEndBalance: values[13].balance,
          };
          this.valuesList.push(item);
        }

        item[date.monthKey] = values[i].balance;
      });
    });

    console.warn('valuesList', this.valuesList);
    this.initTable(this.valuesList);
  }

  initTable(data: TableValue[]): void {
    this.dataSource = new MatTableDataSource<TableValue>(data);
  }

  buildAccountSheetLink(unitId: number, accountId: number, month: number) {
    return `/accounting/account-sheets?unitId=${unitId}&accountId=${accountId}&month=${month}`;
  }
}

// function getMonthsWithBalance(susa) {
//   const monthsWithBalance = new Set();
//
//   susa.accounts.forEach(account => {
//     account.values.forEach(value => {
//       if (value.balance !== 0) {
//         monthsWithBalance.add(value.month);
//       }
//     });
//   });
//
//   // Return sorted array of months
//   return Array.from(monthsWithBalance).sort((a, b) => a - b);
// }
