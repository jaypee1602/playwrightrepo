import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { UtilsService } from '@app/core/services';
import {
  PaymentSchedule,
  Account,
  JournalEntry,
  Partner,
  CostCenter,
  JournalEntryStatus,
  JournalEntrySourceType,
  InformationUnit,
} from '@app/core/models';
import { animate, state, style, transition, trigger } from '@angular/animations';
import isEqual from 'lodash/isEqual';
import { SelectionModel } from '@angular/cdk/collections';

interface PaymentScheduleAugmented extends PaymentSchedule {
  $isChanged?: boolean;
  $amount?: number;
  $newDate?: string;
  $newValue?: JournalEntry;
}

@Component({
  selector: 'do-schedule-grid',
  templateUrl: './schedule-grid.component.html',
  styleUrls: ['./schedule-grid.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class ScheduleGridComponent {
  readonly SOURCE_TYPE = JournalEntrySourceType.UPV_SCHEDULED_PAYMENTS;

  dataSource: MatTableDataSource<PaymentScheduleAugmented>;

  displayedColumns: string[];

  selectedId: number;

  today: Date = this.utilsService.today();

  showDots = false;

  journalEntryStatus = JournalEntryStatus;

  journalEntrySourceType = JournalEntrySourceType;

  nextSchedule: PaymentScheduleAugmented;

  expandedElement: PaymentScheduleAugmented | null;

  schedules: PaymentScheduleAugmented[];

  selection = new SelectionModel<PaymentScheduleAugmented>(true, []);

  private _accounts: Account[];

  @Input()
  public get accounts(): Account[] {
    return this._accounts;
  }

  public set accounts(value: Account[]) {
    this._accounts = value;
  }

  @Input() partner: Partner;

  @Input() accountFormName: 'gegenKonto' | 'konto' = 'konto';

  @Input() isApplicableForReverseCharge: boolean;

  @Input() selectedRefObjectId: number;

  @Input() selectedCategoryName: string;

  @Input()
  costCenters1: CostCenter[];

  @Input()
  viewMode: 'default' | 'simple' | 'next-schedule' = 'default';

  @Input()
  disabled = false;

  @Input()
  costCenters2: CostCenter[];

  @Input()
  preliminaryVatReturnDate: { year: string; month: string };

  @Input()
  documentDate: Date | string;

  @Input() set scheduleItemsArray(scheduleItemsArray: PaymentScheduleAugmented[]) {
    if (scheduleItemsArray) {
      if (this.viewMode === 'next-schedule') {
        const now = Date.now();
        const nextSchedule = scheduleItemsArray
          .filter((schedule) => this.utilsService.dateStringToMilliseconds(schedule.executionDateTime) > now)
          .sort(
            (a, b) =>
              this.utilsService.dateStringToMilliseconds(a.executionDateTime) -
              this.utilsService.dateStringToMilliseconds(b.executionDateTime),
          )[0];

        if (nextSchedule) {
          this.nextSchedule = {
            ...this.populateScheduleAmount(nextSchedule),
            executionDateTime: this.utilsService.fullDateStringToISODate(nextSchedule.executionDateTime),
          };
        } else {
          // Clear nextSchedule when switching between infoUnits
          this.nextSchedule = {} as PaymentScheduleAugmented;
        }
        return;
      }

      let targetItemsArray = [...scheduleItemsArray];
      if (this.viewMode === 'simple') {
        this.displayedColumns = ['executionDateTime', 'amount'];
        if (scheduleItemsArray.length > 10) {
          targetItemsArray.length = 10;
          this.showDots = true;
        } else {
          this.showDots = false;
        }
        targetItemsArray = targetItemsArray.map(this.populateScheduleAmount);
      } else {
        targetItemsArray = targetItemsArray.map(this.populateScheduleAmount);
        this.displayedColumns = [
          'select',
          'executionDateTime',
          'accountName',
          'amount',
          'bookingText',
          'editColumn',
          'deleteColumn',
        ];
        this.showDots = false;
      }

      this.initTable(targetItemsArray);
    }
  }

  @Output()
  updateScheduleItem: EventEmitter<PaymentSchedule> = new EventEmitter();

  @Output()
  editScheduleItem: EventEmitter<PaymentSchedule> = new EventEmitter();

  @Output()
  deleteScheduleItem: EventEmitter<PaymentSchedule[]> = new EventEmitter();

  @Output() changedPaymentSheduler: EventEmitter<boolean> = new EventEmitter<boolean>();

  constructor(private utilsService: UtilsService) {}

  handleEntryDateChange(schedule: PaymentScheduleAugmented, event: { value: Date }): void {
    // eslint-disable-next-line no-param-reassign
    schedule.$newDate = this.utilsService.stringifyDate(event.value);
    this.detectChanges(schedule);
  }

  deleteEntry(entry: PaymentSchedule | PaymentSchedule[]): void {
    this.deleteScheduleItem.emit(Array.isArray(entry) ? entry : [entry]);
    this.selection.clear();
  }

  save(schedule: PaymentScheduleAugmented): void {
    const newSchedule = {
      executionDateTime: schedule.$newDate ? schedule.$newDate : schedule.executionDateTime,
      journalEntries: schedule.$newValue ? [schedule.$newValue] : schedule.journalEntries,
    };
    this.updateScheduleItem.emit(newSchedule as PaymentSchedule);
    // eslint-disable-next-line no-param-reassign
    schedule.$isChanged = false;
  }

  initTable(data: PaymentScheduleAugmented[]): void {
    this.schedules = data;
    this.dataSource = new MatTableDataSource<PaymentScheduleAugmented>(data);
  }

  cleanUpJournalEntry(entry: JournalEntry): InformationUnit {
    const cleanUpPosition = (position) => {
      const positionCopy = { ...position };
      delete positionCopy.id;
      delete positionCopy.credit;
      delete positionCopy.created;
      delete positionCopy.uuid;
      return positionCopy;
    };
    const copy = { ...entry };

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
      // eslint-disable-next-line no-param-reassign
      schedule.$isChanged = !isEqual(
        this.cleanUpJournalEntry(schedule.journalEntries[0]),
        this.cleanUpJournalEntry(schedule.$newValue),
      );
      if (schedule.$newDate) {
        const oldDate = this.utilsService.fullDateStringToISODate(schedule.executionDateTime);
        // eslint-disable-next-line no-param-reassign
        schedule.$isChanged =
          schedule.$isChanged || oldDate !== this.utilsService.fullDateStringToISODate(schedule.$newDate);
      }

      this.onChangedPaymentScheduler();
    });
  }

  private populateScheduleAmount(schedule: PaymentScheduleAugmented) {
    return {
      ...schedule,
      $amount: schedule.journalEntries.reduce((acc, entry) => {
        const current = entry.debitPositions.reduce((accum, position) => accum + position.amount, 0);
        return current + acc;
      }, 0),
    };
  }

  private onChangedPaymentScheduler(): void {
    const unsavedPaymentSchedules = this.schedules.filter((val) => val.$isChanged);
    this.changedPaymentSheduler.emit(!!unsavedPaymentSchedules.length);
  }

  journalEntryChangeHandler(newEntry: JournalEntry, schedule: PaymentScheduleAugmented): void {
    if (newEntry) {
      // eslint-disable-next-line no-param-reassign
      schedule.$newValue = this.utilsService.removeEmptyFieldsFromObject(newEntry) as JournalEntry;
      this.detectChanges(schedule);
    }
  }

  public isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  public masterToggle(): void {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.dataSource.data);
  }

  public deleteEntries(): void {
    this.deleteEntry(this.selection.selected);
  }
}
