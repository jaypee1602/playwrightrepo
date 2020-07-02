import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatTableDataSource} from '@angular/material';
import {UtilsService} from '@app/core/services';
import { PaymentSchedule, Account, JournalEntry, Partner, CostCenter } from '@app/core/models';
import {animate, state, style, transition, trigger} from '@angular/animations';

interface PaymentScheduleAugmented extends PaymentSchedule {
  $expanded: boolean;
  $isChanged: boolean;
}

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
  selectedId: number;

  @Input() accounts: Account[];
  @Input() partner: Partner;
  @Input() taxAccounts: Account[];

  @Input()
  costCenters1: CostCenter[];

  @Input()
  costCenters2: CostCenter[];

  @Input()
  preliminaryVatReturnDate: { year: string; month: string; };

  @Input() set scheduleItemsArray(scheduleItemsArray: PaymentSchedule[]) {
    if (scheduleItemsArray) {
      this.initTable(scheduleItemsArray);
    }
  }

  @Output() updateScheduleItem: EventEmitter<PaymentSchedule> = new EventEmitter();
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

  save(schedule: PaymentSchedule) {
    this.updateScheduleItem.emit(schedule as PaymentSchedule);
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
  }

  journalEntryChangeHandler(newEntry: JournalEntry, schedule: PaymentScheduleAugmented) {
    if (newEntry) {
      const oldEntry = schedule.journalEntries[0]
        ? JSON.stringify(this.utilsService.removeEmptyFieldsFromObject(schedule.journalEntries[0]))
        : '';
      const newObject = schedule.journalEntries[0] ? Object.assign({}, schedule.journalEntries[0], newEntry) : {...newEntry};
      delete newObject.preliminaryVatReturnDate;

      const newAsAString = JSON.stringify(this.utilsService.removeEmptyFieldsFromObject(newObject));

      schedule.$isChanged = oldEntry !== '' ? oldEntry !== newAsAString : false;
      // TODO: fix objects structure inconsistency as new never equals to the old one
      // if (schedule.$isChanged) {
      //   setTimeout(() => {
      //     schedule.journalEntries[0] = newObject;
      //   }, 50);
      // }
    }
  }

}
