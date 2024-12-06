import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { InfoUnitService, UtilsService } from '@app/shared/services/local';
import {
  Account,
  JournalEntry,
  Partner,
  CostCenter,
  JournalEntryStatus,
  JournalEntrySourceType,
  JournalEntryAccounting,
  PaymentInstance,
  ScheduledPayment,
  InfoUnitStatusString,
  PaymentInstanceStatusNumber,
} from '@app/shared/models';
import { animate, state, style, transition, trigger } from '@angular/animations';
import isEqual from 'lodash/isEqual';
import { SelectionModel } from '@angular/cdk/collections';
import { MAT_DATE_FORMATS } from '@angular/material/core';
import { DATE_FORMATS } from '@app/shared/constants';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'do-schedule-grid',
  templateUrl: './schedule-grid.component.html',
  styleUrls: ['./schedule-grid.component.scss'],
  providers: [{ provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS }],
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

  readonly InfoUnitStatusString = InfoUnitStatusString;

  dataSource: MatTableDataSource<ScheduledPayment>;

  displayedColumns: string[];

  today: Date = this.utilsService.today();

  showDots = false;

  nextSchedule: ScheduledPayment;

  expandedElement: string | null;

  selection = new SelectionModel<ScheduledPayment>(true, []);

  journalEntryToUpsert: Partial<JournalEntry>[];

  @Input() accounts: Account[];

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

  @Input() defaultCost1Id: number = null;

  @Input() defaultCost2Id: number = null;

  @Input() set scheduleItemsArray(scheduleItemsArray: ScheduledPayment[]) {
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
          this.nextSchedule = {} as ScheduledPayment;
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
        this.displayedColumns = ['select', 'editColumn', 'dueDate', 'accountName', 'serviceDates', 'amount'];
        this.showDots = false;
      }

      this.initTable(targetItemsArray);
    }
  }

  @Output() updateScheduleItem: EventEmitter<ScheduledPayment> = new EventEmitter();

  @Output() deleteScheduledPayments: EventEmitter<PaymentInstance[]> = new EventEmitter();

  @Output() isScheduledPaymentChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

  @Output() updateScheduledPaymentInstances: EventEmitter<FormGroup> = new EventEmitter<FormGroup>();

  constructor(
    private utilsService: UtilsService,
    private infoUnitService: InfoUnitService,
  ) {}

  handleEntryDateChange(schedule: ScheduledPayment, event: { value: Date }): void {
    // eslint-disable-next-line no-param-reassign
    schedule.$newDate = this.utilsService.stringifyDate(event.value);
    this.detectChanges(schedule);
  }

  save(schedule: ScheduledPayment): void {
    const newSchedule = {
      executionDateTime: schedule.$newDate ? schedule.$newDate : schedule.executionDateTime,
      journalEntries: schedule.$newValue ? schedule.$newValue : schedule.journalEntries,
    };
    this.updateScheduleItem.emit(newSchedule);
    // eslint-disable-next-line no-param-reassign
    schedule.$isChanged = false;
  }

  initTable(scheduledPayments: ScheduledPayment[]): void {
    const filteredSchedulePayments = scheduledPayments
      .filter(
        (schedulePayement) =>
          PaymentInstanceStatusNumber[schedulePayement.paymentInstanceStatus] <
          PaymentInstanceStatusNumber.PAYMENT_APPROVED,
      )
      .sort((a, b) => new Date(b.executionDateTime).getTime() - new Date(a.executionDateTime).getTime());

    this.dataSource = new MatTableDataSource<ScheduledPayment>(filteredSchedulePayments);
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
      bookingNote,
      belegfeld2,
      costCenter1Id,
      costCenter2Id,
      serviceDateStart,
      serviceDateEnd,
      preliminaryVatReturnDate,
      creditPositions,
      debitPositions,
    } = entry;

    return {
      bookingNote: bookingNote ?? '',
      belegfeld2: belegfeld2 ?? '',
      costCenter1Id,
      costCenter2Id,
      serviceDateStart,
      serviceDateEnd,
      preliminaryVatReturnDate,
      creditPositions: creditPositions.map(cleanUpPosition),
      debitPositions: debitPositions.map(cleanUpPosition),
    };
  }

  private detectChanges(schedule: ScheduledPayment) {
    const currJournalEntries = (schedule.journalEntries || []).map(this.cleanUpJournalEntry);
    const newJournalEntries = (schedule.$newValue || []).map(this.cleanUpJournalEntry);
    // eslint-disable-next-line prefer-destructuring
    this.journalEntryToUpsert = newJournalEntries;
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

  private populateScheduleAmount(schedule: ScheduledPayment) {
    return {
      ...schedule,
      $amount: schedule.journalEntries.find((item) => item.lineItemValues).lineItemValues.gross,
    };
  }

  journalEntryChangeHandler(newEntries: JournalEntry[], schedule: ScheduledPayment): void {
    if (newEntries) {
      // eslint-disable-next-line no-param-reassign
      schedule.$newValue = newEntries;
      this.detectChanges(schedule);
    }
  }

  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.filter((row) => this.canDelete(row.paymentInstanceStatus)).length;
    return numSelected === numRows;
  }

  masterToggle(): void {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }
    const dataToSelect = this.dataSource.data.filter((row) => this.canDelete(row.paymentInstanceStatus));
    this.selection.select(...dataToSelect);
  }

  deleteEntries(entries: PaymentInstance[]): void {
    this.deleteScheduledPayments.emit(entries);
    this.selection.clear();
  }

  canDelete(status: string): boolean {
    return !(
      status === InfoUnitStatusString.PAYMENT_APPROVED ||
      status === InfoUnitStatusString.PAID ||
      status === InfoUnitStatusString.PARTIALLY_MATCHED
    );
  }

  isDebit(category) {
    return this.infoUnitService.isDebtor(category);
  }
}
