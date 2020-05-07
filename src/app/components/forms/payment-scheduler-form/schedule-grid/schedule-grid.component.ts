import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatTableDataSource} from '@angular/material';
import {UtilsService} from '@app/core/services';
import { PaymentSchedule, Account } from '@app/core/models';
import {animate, state, style, transition, trigger} from '@angular/animations';

@Component({
  selector: 'do-schedule-grid',
  templateUrl: './schedule-grid.component.html',
  styleUrls: ['./schedule-grid.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({height: '0px', minHeight: '0'})),
      state('expanded', style({height: '*'})),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class ScheduleGridComponent implements OnInit {

  dataSource: any;
  displayedColumns = ['dayOfTheWeek', 'executionDateTime', 'amount', 'editColumn', 'deleteColumn'];
  selectedRowIndexes = [];
  selectedId: number;

  @Input() accounts: Account[];
  @Input() partnerId: number;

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

}
