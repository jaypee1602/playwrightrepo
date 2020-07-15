import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {TotalsDescriptor} from '@app/core/models';
import {MatSort, MatTableDataSource} from '@angular/material';
import {ConfirmDialogService, UtilsService} from '@app/core/services';
import {Dictionary} from '@ngrx/entity';
import {routesList} from '@app/constants';

declare interface DateListItem {
  startDate: string;
  endDate: string;
  timeUnit: string;
  endDateDayOnly: string;
  key: string;
}

@Component({
  selector: 'do-buha-review-grid',
  templateUrl: './buha-review-grid.component.html',
  styleUrls: ['./buha-review-grid.component.scss']
})
export class BuhaReviewGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];
  selectedRowIndex = -1;
  valuesList: Array<{[key: string]: number | string; name: string}> = [];

  _datesList: DateListItem[];
  private _totals: Dictionary<TotalsDescriptor>;

  routesList: any;

  @Input() hideMonth = false;

  @Input() set totals(totals: Dictionary<TotalsDescriptor>) {
    if (totals) {
      this.valuesList = [];
      this._totals = totals;
      this.proccessTotals();
    }
  }

  @Input() set datesList(list: Array<{startDate: string, endDate: string}>) {
    if (list) {
      const mapedList = list.map(item => {
        const startDateObject = this.utilsService.dateStringToObject(item.startDate);
        const endDateObject = this.utilsService.dateStringToObject(item.endDate);

        return {
          ...item,
          timeUnit: this.utilsService.stringifyDateToMonth(startDateObject),
          endDateDayOnly: this.utilsService.stringifyDateToDayAndMonth(endDateObject),
          key: item.startDate + item.endDate
        } as DateListItem;
      });
      const keysList = mapedList.map(item => item.key);

      this._datesList = mapedList;
      this.displayedColumns = ['name', ...keysList];
      this.proccessTotals();
    }
  }

  // @Output() onSelectForEdit = new EventEmitter<ReviewItem>();

  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor(
    protected utilsService: UtilsService
  ) {
    this.routesList = routesList;
  }

  ngOnInit() {
  }

  private proccessTotals(totals = this._totals) {
    if (totals && this._datesList) {
      this._datesList.forEach(listItem => {
        if (totals[listItem.key]) {
          const { value } = totals[listItem.key];
          const totalsNames = Object.keys(value);

          totalsNames.forEach(name => {
            const index = this.valuesList.findIndex(element => element.name === name);
            const targetObject = index > -1 ? { ...this.valuesList[index] } : { name };
            targetObject[listItem.key] = value[name];
            if (index > -1) {
              this.valuesList[index] = targetObject;
            } else {
              this.valuesList.push(targetObject);
            }
          });
        }
      });
      this.initTable(this.valuesList);
    }
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
  }

}
