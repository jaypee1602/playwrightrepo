import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {UtilsService} from '@app/core/services';
import {PaymentSchedule, Account, JournalEntry, Partner, CostCenter, JournalEntryStatus, JournalEntrySourceType} from '@app/core/models';
import {animate, state, style, transition, trigger} from '@angular/animations';
import {isEqual} from 'lodash';

interface PaymentScheduleAugmented extends PaymentSchedule {
  $isChanged?: boolean;
  $amount?: number;
  $accountName?: string;
  $newDate?: string;
  $newValue?: JournalEntry;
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
  displayedColumns: string[];
  selectedId: number;
  today: Date = this.utilsService.today();
  showDots = false;
  journalEntryStatus = JournalEntryStatus;
  journalEntrySourceType = JournalEntrySourceType;
  nextSchedule: PaymentScheduleAugmented;
  expandedElement: PaymentScheduleAugmented | null;
  private _scheduleItemsArray: PaymentScheduleAugmented[];

  private _accounts: Account[];
  @Input()
  public get accounts(): Account[] {
    return this._accounts;
  }
  public set accounts(value: Account[]) {
    this._accounts = value;
    if (value && value.length) {
      this.populateScheduleAccount();
    }
  }
  @Input() partner: Partner;
  @Input() taxAccounts: Account[];
  @Input() isRefObjectTypePerson: boolean;

  @Input()
  costCenters1: CostCenter[];

  @Input()
  viewMode: 'default' | 'simple' | 'next-schedule' = 'default';

  @Input()
  disabled = false;

  @Input()
  costCenters2: CostCenter[];

  @Input()
  preliminaryVatReturnDate: { year: string; month: string; };

  @Input()
  documentDate: any;

  @Input() set scheduleItemsArray(scheduleItemsArray: PaymentScheduleAugmented[]) {
    if (scheduleItemsArray) {
      if (this.viewMode === 'next-schedule') {
        const now = Date.now();
        // FIXME: dirty hack to get rid of 'object is not extensible' errors (see PaymentScheduleAugmented interface)
        const nextSchedule = JSON.parse(JSON.stringify(scheduleItemsArray))
          .filter(schedule => this.utilsService.dateStringToMilliseconds(schedule.executionDateTime) > now)
          .sort((a, b) =>
            this.utilsService.dateStringToMilliseconds(a.executionDateTime) -
            this.utilsService.dateStringToMilliseconds(b.executionDateTime)
          )[0];

        if (nextSchedule) {
          this.populateScheduleAmount(nextSchedule);
          this.nextSchedule = {
            ...nextSchedule,
            executionDateTime: this.utilsService.fullDateStringToDateOnly(nextSchedule.executionDateTime)
          };
        }
        return;
      }

      const targetItemsArray = [...scheduleItemsArray];
      if (this.viewMode === 'simple') {
        this.displayedColumns = ['executionDateTime', 'amount'];
        if (scheduleItemsArray.length > 10) {
          targetItemsArray.length = 10;
          this.showDots = true;
        } else {
          this.showDots = false;
        }
        targetItemsArray.forEach(this.populateScheduleAmount);
      } else {
        targetItemsArray.forEach(this.populateScheduleAmount);
        this.populateScheduleAccount(targetItemsArray);
        this.displayedColumns = ['executionDateTime', 'accountName', 'amount', 'bookingText', 'editColumn', 'deleteColumn'];
        this.showDots = false;
      }

      this._scheduleItemsArray = targetItemsArray;
      this.initTable(targetItemsArray);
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

  handleEntryDateChange(schedule: PaymentScheduleAugmented, event) {
    schedule.$newDate = this.utilsService.stringifyDate(event.value);
    this.detectChanges(schedule);
  }

  deleteEntry(entry: PaymentSchedule) {
    this.deleteScheduleItem.emit(entry);
  }

  save(schedule: PaymentScheduleAugmented) {
    const newSchedule = {
      executionDateTime: schedule.$newDate ? schedule.$newDate : schedule.executionDateTime,
      journalEntries: schedule.$newValue ? [schedule.$newValue] : schedule.journalEntries
    };
    this.updateScheduleItem.emit(newSchedule as PaymentSchedule);
    schedule.$isChanged = false;
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
  }

  cleanUpJournalEntry(entry: JournalEntry) {
    const cleanUpPosition = position => {
      const positionCopy = {...position};
      delete positionCopy.id;
      delete positionCopy.credit;
      delete positionCopy.created;
      delete positionCopy.uuid;
      return positionCopy;
    };
    const copy = {...entry};

    copy.creditPositions = copy.creditPositions || [];
    copy.debitPositions = copy.debitPositions || [];

    copy.creditPositions = copy.creditPositions.map(cleanUpPosition);
    copy.debitPositions = copy.debitPositions.map(cleanUpPosition);

    delete copy.preliminaryVatReturnDate;
    delete copy.documentDate;

    return this.utilsService.removeEmptyFieldsFromObject(copy);
  }

  private detectChanges(schedule: PaymentScheduleAugmented) {
    setTimeout(() => {
      schedule.$isChanged = !isEqual(this.cleanUpJournalEntry(schedule.journalEntries[0]), this.cleanUpJournalEntry(schedule.$newValue));
      if (schedule.$newDate) {
        const oldDate = this.utilsService.fullDateStringToDateOnly(schedule.executionDateTime);
        schedule.$isChanged = schedule.$isChanged || oldDate !== this.utilsService.fullDateStringToDateOnly(schedule.$newDate);
      }
    });
  }

  private populateScheduleAmount(schedule: PaymentScheduleAugmented) {
    schedule.$amount = schedule.journalEntries.reduce((acc, entry) => {
      const current = entry.debitPositions.reduce((accum, position) => accum + position.amount, 0);
      return current + acc;
    }, 0);
  }

  private populateScheduleAccount(scheduledItems: PaymentScheduleAugmented[] = this._scheduleItemsArray) {
    if (!this.accounts || !scheduledItems) {
      return;
    }

    scheduledItems.forEach(schedule => {
      const accountId = schedule.journalEntries[0].debitPositions[0].bookingAccountId;
      const account = (this.accounts || []).find(acc => acc.id === accountId);
      schedule.$accountName = account ? account.name : '';
    });
    this.initTable(scheduledItems);
  }

  journalEntryChangeHandler(newEntry: JournalEntry, schedule: PaymentScheduleAugmented) {
    if (newEntry) {
      schedule.$newValue = this.utilsService.removeEmptyFieldsFromObject(newEntry) as JournalEntry;
      this.detectChanges(schedule);
    }
  }

}
