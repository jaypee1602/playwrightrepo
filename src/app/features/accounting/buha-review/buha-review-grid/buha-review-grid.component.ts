import { Component, Input, ViewChild } from '@angular/core';
import { TotalsDescriptor, AccountTotalsDescriptor } from '@app/core/models';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { UtilsService } from '@app/core/services';
import { routesList } from '@app/constants';

declare interface DateListItem {
  startDate: string;
  endDate: string;
  timeUnit: string;
  monthKey: string;
  endDateDayOnly: string;
  key: string;
}

@Component({
  selector: 'do-buha-review-grid',
  templateUrl: './buha-review-grid.component.html',
  styleUrls: ['./buha-review-grid.component.scss'],
})
export class BuhaReviewGridComponent {
  dataSource: any;

  displayedColumns: string[];

  valuesList: Array<{ [key: string]: number | string; name: string }> = [];

  _datesList: DateListItem[];

  private _totals: Array<AccountTotalsDescriptor | TotalsDescriptor>;

  routesList = routesList;

  @Input() hideNames = false;

  @Input() set totals(
    totals: Array<AccountTotalsDescriptor | TotalsDescriptor>,
  ) {
    if (totals) {
      this.valuesList = [];
      this._totals = totals;
      this.processTotals();
    }
  }

  @Input() set datesList(
    list: Array<{ startDate: string; monthKey: string; endDate: string }>,
  ) {
    if (list) {
      const mappedList = list.map(
        (item) =>
          ({
            ...item,
            key: item.startDate + item.endDate,
          } as DateListItem),
      );
      const keysList = mappedList.map((item) => item.key);

      this._datesList = mappedList;
      this.displayedColumns = this.hideNames
        ? [...keysList]
        : ['name', ...keysList];
      this.processTotals();
    }
  }

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(protected utilsService: UtilsService) {}

  private processTotals(totals = this._totals) {
    if (totals && this._datesList) {
      this._datesList.forEach((listItem) => {
        totals.forEach((total) => {
          const index = this.valuesList.findIndex(
            (element) => element.name === total.displayName,
          );
          const targetObject =
            index > -1
              ? { ...this.valuesList[index] }
              : { name: total.displayName };
          targetObject[listItem.monthKey] =
            total.monthlyAmounts[listItem.monthKey];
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

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.sort = this.sort;
  }
}
