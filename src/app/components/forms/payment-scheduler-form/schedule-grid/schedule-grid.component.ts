import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatTableDataSource} from '@angular/material';
import {UtilsService} from '@app/core/services';
import {PaymentSchedule} from '@app/core/models';

@Component({
  selector: 'do-schedule-grid',
  templateUrl: './schedule-grid.component.html',
  styleUrls: ['./schedule-grid.component.scss'],
})
export class ScheduleGridComponent implements OnInit {

  dataSource: any;
  displayedColumns = ['dayOfTheWeek', 'executionDateTime', 'amount', 'editColumn', 'deleteColumn'];
  selectedRowIndexes = [];
  selectedId: number;

  @Input() set scheduleItemsArray(scheduleItemsArray: PaymentSchedule[]) {
    if (scheduleItemsArray) {
      this.initTable(scheduleItemsArray);
    }
  }

  @Output() editScheduleItem: EventEmitter<PaymentSchedule> = new EventEmitter();
  @Output() deleteScheduleItem: EventEmitter<PaymentSchedule> = new EventEmitter();

  constructor(
    private utilsService: UtilsService
  ) {
  }

  ngOnInit() {
  }

  stringToDateFormatter(date: string): string {
    return this.utilsService.stringToDateFormatter(date);
  }

  stringToDayFormatter(date: string): string {
    return this.utilsService.stringToDateOfTheWeek(date);
  }

  deleteEntry(entry: PaymentSchedule) {
    this.deleteScheduleItem.emit(entry);
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
  }

  onItemClickHandler(e, item) {
  }

}
