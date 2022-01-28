import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { UtilsService } from '@app/core/services';
import {
  ScheduledPayment,
  Account,
  JournalEntry,
  Partner,
  CostCenter,
  JournalEntryStatus,
  JournalEntrySourceType,
  JournalEntryAccounting,
} from '@app/core/models';
import { animate, state, style, transition, trigger } from '@angular/animations';
import isEqual from 'lodash/isEqual';
import { SelectionModel } from '@angular/cdk/collections';

interface ScheduledPaymentAugmented extends ScheduledPayment {
  $isChanged?: boolean;
  $amount?: number;
  $newDate?: string;
  $newValue?: JournalEntry[];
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
  readonly journalEntrySourceType = JournalEntrySourceType;

  readonly journalEntryStatus = JournalEntryStatus;

  dataSource: MatTableDataSource<ScheduledPaymentAugmented>;

  displayedColumns: string[];

  today: Date = this.utilsService.today();

  showDots = false;

  nextSchedule: ScheduledPaymentAugmented;

  expandedElement: ScheduledPaymentAugmented | null;

  selection = new SelectionModel<ScheduledPaymentAugmented>(true, []);

  scheduledPaymentsForApprove: ScheduledPaymentAugmented[] = [];

  amountForApprove: number | null = null;

  private _accounts: Account[];

  @Input()
  public get accounts(): Account[] {
    return this._accounts;
  }

  public set accounts(value: Account[]) {
    this._accounts = value;
  }

  @Input() partner: Partner | Partial<Partner>;

  @Input() accountFormName: 'gegenKonto' | 'konto' = 'konto';

  @Input() isApplicableForReverseCharge: boolean;

  @Input() selectedRefObjectId: number;

  @Input() selectedCategoryName: string;

  @Input() costCenters1: CostCenter[];

  @Input() costCenters2: CostCenter[];

  @Input() viewMode: 'default' | 'simple' | 'next-schedule' = 'default';

  @Input() disabled = false;

  @Input() preliminaryVatReturnDate: { year: string; month: string };

  @Input() documentDate: Date | string;

  @Input() accountingData: JournalEntryAccounting;

  @Input() defaultCost1: CostCenter = null;

  @Input() defaultCost2: CostCenter = null;

  @Input() set scheduleItemsArray(scheduleItemsArray: ScheduledPaymentAugmented[]) {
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
          this.nextSchedule = {} as ScheduledPaymentAugmented;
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
          'approvedColumn',
          'editColumn',
          'deleteColumn',
        ];
        this.showDots = false;
      }

      this.initTable(targetItemsArray);
    }
  }

  @Output() updateScheduleItem: EventEmitter<ScheduledPaymentAugmented> = new EventEmitter();

  @Output() approveScheduledPayments: EventEmitter<ScheduledPaymentAugmented[]> = new EventEmitter();

  @Output() deleteScheduledPayments: EventEmitter<ScheduledPaymentAugmented[]> = new EventEmitter();

  @Output() selectedAmountForApprove: EventEmitter<number> = new EventEmitter();

  @Output() isScheduledPaymentChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

  constructor(private utilsService: UtilsService) {}

  handleEntryDateChange(schedule: ScheduledPaymentAugmented, event: { value: Date }): void {
    // eslint-disable-next-line no-param-reassign
    schedule.$newDate = this.utilsService.stringifyDate(event.value);
    this.detectChanges(schedule);
  }

  save(schedule: ScheduledPaymentAugmented): void {
    const newSchedule = {
      executionDateTime: schedule.$newDate ? schedule.$newDate : schedule.executionDateTime,
      journalEntries: schedule.$newValue ? schedule.$newValue : schedule.journalEntries,
    };
    this.updateScheduleItem.emit(newSchedule);
    // eslint-disable-next-line no-param-reassign
    schedule.$isChanged = false;
  }

  initTable(scheduledPayments: ScheduledPaymentAugmented[]): void {
    this.dataSource = new MatTableDataSource<ScheduledPaymentAugmented>(scheduledPayments);
  }

  cleanUpJournalEntry(entry: JournalEntry): Partial<JournalEntry> | null {
    if (!entry) {
      return null;
    }

    const cleanUpPosition = (position) => {
      const { amount, bookingAccountId } = position;
      return { amount, bookingAccountId };
    };

    const {
      bookingNote1,
      bookingNote2,
      costCenter1Id,
      costCenter2Id,
      serviceDateStart,
      serviceDateEnd,
      preliminaryVatReturnDate,
      creditPositions,
      debitPositions,
    } = entry;

    return {
      bookingNote1: bookingNote1 ?? '',
      bookingNote2: bookingNote2 ?? '',
      costCenter1Id,
      costCenter2Id,
      serviceDateStart,
      serviceDateEnd,
      preliminaryVatReturnDate,
      creditPositions: creditPositions.map(cleanUpPosition),
      debitPositions: debitPositions.map(cleanUpPosition),
    };
  }

  private detectChanges(schedule: ScheduledPaymentAugmented) {
    const currJournalEntries = (schedule.journalEntries || []).map(this.cleanUpJournalEntry);
    const newJournalEntries = (schedule.$newValue || []).map(this.cleanUpJournalEntry);
    // eslint-disable-next-line no-param-reassign
    schedule.$isChanged = !isEqual(currJournalEntries, newJournalEntries);

    if (schedule.$newDate) {
      const oldDate = this.utilsService.fullDateStringToISODate(schedule.executionDateTime);
      const newDate = this.utilsService.fullDateStringToISODate(schedule.$newDate);
      // eslint-disable-next-line no-param-reassign
      schedule.$isChanged = schedule.$isChanged || oldDate !== newDate;
    }
    this.isScheduledPaymentChanged.emit(schedule.$isChanged);
  }

  private populateScheduleAmount(schedule: ScheduledPaymentAugmented) {
    return {
      ...schedule,
      $amount: schedule.journalEntries.reduce((acc, entry) => {
        const current = entry.debitPositions.reduce((accum, position) => accum + position.amount, 0);
        return current + acc;
      }, 0),
    };
  }

  journalEntryChangeHandler(newEntries: JournalEntry[], schedule: ScheduledPaymentAugmented): void {
    if (newEntries) {
      // eslint-disable-next-line no-param-reassign
      schedule.$newValue = newEntries;
      this.detectChanges(schedule);
    }
  }

  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  masterToggle(): void {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }
    this.selection.select(...this.dataSource.data);
  }

  deleteEntries(entries: ScheduledPaymentAugmented[]): void {
    this.deleteScheduledPayments.emit(entries);
    this.selection.clear();
  }

  approveEntries(): void {
    this.approveScheduledPayments.emit(this.scheduledPaymentsForApprove);
    this.scheduledPaymentsForApprove = [];
    this.selection.clear();
    this.setAmountForApprove(null);
  }

  changeSelected(): void {
    if (this.selection?.selected?.length) {
      this.scheduledPaymentsForApprove = this.selection.selected.filter((item) => !item.approved);
    } else {
      this.scheduledPaymentsForApprove = [];
    }
    const amount = this.scheduledPaymentsForApprove.reduce((curr, { $amount }) => curr + $amount, 0);
    this.setAmountForApprove(amount);
  }

  setAmountForApprove(amount: number | null): void {
    this.amountForApprove = amount;
    this.selectedAmountForApprove.emit(this.amountForApprove);
  }
}
