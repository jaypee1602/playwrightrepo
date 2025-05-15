import { Component, Input } from '@angular/core';
import { TotalsDescriptor, AccountTotalsDescriptor } from '@app/shared/models';
import { MatTableDataSource } from '@angular/material/table';
import { UtilsService } from '@app/shared/services/local';
import { routesList } from '@app/shared/constants';
import { SusaAccountModel } from '@app/shared/models/buha.model';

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
  selector: 'do-buha-review-grid',
  templateUrl: './buha-review-grid.component.html',
  styleUrls: ['./buha-review-grid.component.scss'],
})
export class BuhaReviewGridComponent {
  dataSource: MatTableDataSource<TableValue>;

  displayedColumns: string[];

  displayedColumnsReset: string[];

  valuesList: TableValue[] = [];

  _datesList: DateListItem[];

  _datesListSaveToReset: DateListItem[];

  private _totals: (AccountTotalsDescriptor | TotalsDescriptor)[];

  private _totalsGraphQl: SusaAccountModel[];

  routesList = routesList;

  @Input() refObjectId: string | number;

  @Input() hideNames = false;

  @Input() showObValues = true;

  @Input() set totals(totals: (AccountTotalsDescriptor | TotalsDescriptor)[]) {
    if (totals) {
      this.valuesList = [];
      this._totals = totals;
      this.processTotals();
    }
  }
  @Input() set totalsGraphql(totals: SusaAccountModel[]) {
    if (totals) {
      this.valuesList = [];
      this._totalsGraphQl = totals;
      this.processTotalsNew();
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
      this._datesListSaveToReset = [...mappedList];
      this.displayedColumns = this.hideNames
        ? [...showObColumn, ...keysList, BuhaRewviewGridColumnNames.YEAR_END_BALANCE]
        : [
            BuhaRewviewGridColumnNames.ACCOUNT_NUMBER,
            BuhaRewviewGridColumnNames.NAME,
            ...showObColumn,
            ...keysList,
            BuhaRewviewGridColumnNames.YEAR_END_BALANCE,
          ];
      this.displayedColumnsReset = [...this.displayedColumns];
      if (!this._totalsGraphQl) {
        this.processTotals();
      }
    }
  }

  @Input() activeYear = this.utilsService.currentYearAsNumber();

  getGlobalLastActiveMonth(susaAccounts) {
    let lastMonth = -1;

    for (const account of susaAccounts) {
      const values = account.values;

      // Skip first (month OB) and last (month EB)
      for (let i = 1; i < values.length - 1; i++) {
        if (values[i].balance !== 0) {
          lastMonth = Math.max(lastMonth, values[i].month);
        }
      }
    }

    return lastMonth;
  }

  get startYearDate(): Date {
    return new Date(this.activeYear, 0, 1);
  }

  get endYearDate(): Date {
    return new Date(this.activeYear, 11, 31);
  }

  constructor(protected utilsService: UtilsService) {}

  private processTotals(totals = this._totals) {
    if (totals && this._datesList) {
      this._datesList.forEach((listItem) => {
        totals.forEach((total) => {
          const index = this.valuesList.findIndex((element) => element.name === total.displayName);
          const targetObject =
            index > -1
              ? { ...this.valuesList[index] }
              : {
                  name: total.displayName,
                  accountNumber: total.accountNumber,
                  obValue: total.obValue,
                  yearEndBalance: total.yearEndBalance,
                };
          targetObject[listItem.monthKey] = total.monthlyAmounts[listItem.monthKey];
          if (index > -1) {
            this.valuesList[index] = targetObject;
          } else {
            this.valuesList.push(targetObject);
          }
        });
      });
      this.initTable(this.valuesList);
    }
  }

  private processTotalsNew() {
    const lastActiveMonth = this.getGlobalLastActiveMonth(this._totalsGraphQl);
    // if there is 12 month try to hide columns according data from backend
    if (lastActiveMonth > -1) {
      this.displayedColumns.splice(lastActiveMonth + 3, 12 - lastActiveMonth);
      this._datesList.splice(lastActiveMonth);
    } else {
      // reset full months table
      this.displayedColumns = [...this.displayedColumnsReset];
      this._datesList = this._datesListSaveToReset;
      this.initTable([]);
      return;
    }
    if (!this._totalsGraphQl || !this._datesList) return;

    this._datesList.forEach((date, i) => {
      this._totalsGraphQl.forEach((total) => {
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

        item[date.monthKey] = values[i + 1].balance;
      });
    });
    this.initTable(this.valuesList);
  }

  initTable(data: TableValue[]): void {
    this.dataSource = new MatTableDataSource<TableValue>(data);
  }

  buildAccountSheetLink(unitId: number, accountId: number, month: number) {
    return `/accounting/account-sheets?unitId=${unitId}&accountId=${accountId}&month=${month}`;
  }
}
