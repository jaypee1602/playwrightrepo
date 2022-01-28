import { Component, Input, OnInit, EventEmitter, Output } from '@angular/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { DATE_FORMATS } from '@app/constants';
import { RRule } from 'rrule';
import {
  ScheduledPayment,
  Account,
  Partner,
  CostCenter,
  JournalEntryAccounting,
  JournalEntrySourceType,
} from '@app/core/models';
import { UtilsService, FormService } from '@app/core/services';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'do-payment-scheduler-form',
  templateUrl: './payment-scheduler-form.component.html',
  styleUrls: ['./payment-scheduler-form.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS },
  ],
})
export class PaymentSchedulerFormComponent implements OnInit {
  readonly SCHEDULED_PAYMENTS_SOURCE_TYPE = JournalEntrySourceType.UPV_SCHEDULED_PAYMENTS;

  today: Date = this.utilsService.today();

  startDate: Date = this.utilsService.today();

  endDate: Date;

  isValid = false;

  endDateMode = false;

  occurrences = 0;

  every = 1;

  activeDueDateDay = 1;

  scheduledPayments: ScheduledPayment[] = [];

  newPositionsFormGroup: FormGroup;

  _preliminaryVatReturnDate;

  _documentDate;

  schedule: Array<{ executionDate: Date; bookingDate: Date }> = null;

  timeSpansList = [
    { value: 1, label: '1 Month' },
    { value: 3, label: '3 Month' },
    { value: 6, label: '6 Month' },
    { value: 12, label: '12 Month' },
  ];

  dueDateDay = [
    { value: 1, label: 'First' },
    { value: 15, label: '15th' },
    { value: 31, label: 'Last' },
  ];

  minDate: Date = new Date();

  maxDate: Date;

  executionDate: Date;

  secondExecutionDate: Date;

  lastExecutionDate: Date;

  secondBookingDate: Date;

  lastBookingDate: Date;

  _accountingData: JournalEntryAccounting;

  @Input() set accountingData(accounting: JournalEntryAccounting) {
    if (!accounting) {
      return;
    }

    this._accountingData = { ...accounting };

    const { serviceDateStart, serviceDateEnd, dueDate } = accounting;
    if (serviceDateStart) {
      this.startDate = new Date(serviceDateStart);
      this.minDate = new Date(serviceDateStart);
    }
    if (serviceDateEnd) {
      this.endDate = new Date(serviceDateEnd);
    }
    if (dueDate) {
      this.executionDate = new Date(dueDate);
    }

    this.endDateMode = !!serviceDateEnd;
    this.preCalculateSchedule();
  }

  @Input() isLoading = false;

  @Input() accounts: Account[] = [];

  @Input() disabled: boolean;

  @Input() accountFormName: 'gegenKonto' | 'konto' = 'konto';

  @Input() isInScheduledPaymentMode = false;

  @Input() costCenters1: CostCenter[];

  @Input() costCenters2: CostCenter[];

  @Input() defaultCost1: CostCenter = null;

  @Input() defaultCost2: CostCenter = null;

  @Input() selectedRefObjectId: number;

  @Input() selectedCategoryName: string;

  @Input() set preliminaryVatReturnDate(preliminaryVatReturnDate: { year: string; month: string }) {
    this.newPositionsFormGroup.patchValue({
      accounting: { preliminaryVatReturnDate },
    });

    this._preliminaryVatReturnDate = preliminaryVatReturnDate;
  }

  @Input() set documentDate(documentDate: Date | string) {
    this._documentDate = documentDate;

    this.newPositionsFormGroup.patchValue({
      accounting: { documentDate },
    });
  }

  @Input() set scheduledArray(scheduledPayments: ScheduledPayment[]) {
    this.scheduledPayments = scheduledPayments.map((schedule) => ({
      ...schedule,
      journalEntries: schedule.journalEntries.map((entry) => ({
        ...entry,
        preliminaryVatReturnDate: this.getPreliminaryDateByExecutionDate(schedule.executionDateTime),
      })),
    }));
  }

  @Input() partner: Partner | Partial<Partner>;

  @Input() isApplicableForReverseCharge: boolean;

  @Output() paymentScheduled = new EventEmitter<Partial<ScheduledPayment>[]>();

  @Output() scheduledModeToggled = new EventEmitter<boolean>();

  @Output() isScheduledPaymentChanged = new EventEmitter<boolean>();

  @Output() selectedAmountForApprove: EventEmitter<number> = new EventEmitter();

  constructor(private utilsService: UtilsService, private formService: FormService) {
    this.newPositionsFormGroup = this.formService.getBlankDetailsForm(this.SCHEDULED_PAYMENTS_SOURCE_TYPE);
    this.patchStartDate();
  }

  ngOnInit(): void {
    this.validate();
  }

  validate(): void {
    this.isValid = false;

    // checking that end conditions are met
    if (this.endDateMode) {
      if (!this.endDate) return;
    } else if (this.occurrences <= 0) return;

    if (!this.schedule || !this.schedule.length) {
      return;
    }

    this.isValid = true;
  }

  private populateScheduleDates() {
    if (!this.schedule?.length) return;

    this.secondExecutionDate = this.schedule[1] ? this.schedule[1].executionDate : null;
    this.lastExecutionDate = this.schedule[this.schedule.length - 1].executionDate;
    this.secondBookingDate = this.schedule[1] ? this.schedule[1].bookingDate : null;
    this.lastBookingDate = this.schedule[this.schedule.length - 1].bookingDate;
  }

  private aggregateScheduleDates() {
    if (this.schedule?.length) {
      return;
    }
    if (this.schedule[1]) {
      this.schedule[1].executionDate = this.secondExecutionDate
        ? this.secondExecutionDate
        : this.schedule[1].executionDate;
      this.schedule[1].bookingDate = this.secondBookingDate
        ? this.secondBookingDate
        : this.schedule[1].bookingDate;
    }
    this.schedule[this.schedule.length - 1].executionDate = this.lastExecutionDate
      ? this.lastExecutionDate
      : this.schedule[this.schedule.length - 1].executionDate;
    this.schedule[this.schedule.length - 1].bookingDate = this.lastBookingDate
      ? this.lastBookingDate
      : this.schedule[this.schedule.length - 1].bookingDate;
  }

  handleExecutionDateChange(type: 'start' | 'second' | 'last'): void {
    // no overlapping dates
    if (!this.schedule || (this.schedule && this.schedule.length > 1) || type === 'second') {
      return;
    }
    if (type === 'start' && this.schedule.length === 1) {
      this.lastExecutionDate = this.executionDate;
    }
  }

  private resetScheduleDates() {
    this.secondExecutionDate = null;
    this.lastExecutionDate = null;
    this.secondBookingDate = null;
    this.lastBookingDate = null;
  }

  preCalculateSchedule(): void {
    if (!this.endDateMode && !this.occurrences) {
      this.schedule = null;
      this.resetScheduleDates();
      return;
    }

    const ruleObject = {
      freq: RRule.MONTHLY,
      interval: this.every,
      dtstart: new Date(this.startDate),
      until: null,
      count: null,
    };

    if (this.endDateMode) {
      ruleObject.until = this.endDate;
    } else {
      ruleObject.count = this.occurrences;
    }

    const rule = new RRule(ruleObject);
    const datesArray = rule.all();
    this.schedule = datesArray.map((date) => {
      return {
        bookingDate: this.utilsService.dateToParticularDayOfMonth(date, 10),
        executionDate:
          this.activeDueDateDay > 15
            ? this.utilsService.dateToEndOfMonth(date)
            : this.utilsService.dateToParticularDayOfMonth(date, this.activeDueDateDay),
      };
    });
    this.populateScheduleDates();
    if (this.endDateMode) {
      this.occurrences = this.schedule.length;
    }
  }

  createSchedule(): void {
    this.aggregateScheduleDates();

    const ISODatesArray = this.schedule.map((date) => {
      return {
        executionDateTime: this.utilsService.stringifyJSDate(date.executionDate),
        bookingDate: this.utilsService.stringifyJSDate(date.bookingDate),
      };
    });

    let scheduledPayments: Partial<ScheduledPayment>[] = ISODatesArray.map(({ executionDateTime }) => ({
      journalEntries: this.formService.getAccountingData(
        this.newPositionsFormGroup.value,
        this.SCHEDULED_PAYMENTS_SOURCE_TYPE,
        this.selectedRefObjectId,
        this.partner,
        this.accountFormName !== 'konto',
        this.selectedCategoryName,
      ),
      executionDateTime,
    }));

    scheduledPayments = scheduledPayments.map((item, index) => {
      const { bookingDate } = ISODatesArray[index];
      const newItem = { ...item };
      newItem.journalEntries = newItem.journalEntries.map((entry) => {
        const serviceDateStart = this.utilsService.fullDateStringToISODate(bookingDate);
        const executionDateString = this.utilsService.fullDateStringToISODate(item.executionDateTime);

        const evaluateDates = (position) => {
          const newPosition = { ...position, serviceDateStart };
          if (!this.endDateMode) {
            if (index < scheduledPayments.length - 1) {
              newPosition.serviceDateEnd = executionDateString;
            }
          } else {
            newPosition.serviceDateEnd = this.utilsService.fullDateStringToISODate(
              this.utilsService.stringifyJSDate(this.endDate),
            );
          }
          return newPosition;
        };

        return {
          ...entry,
          serviceDateStart,
          documentDate: executionDateString,
          creditPositions: entry.creditPositions.map(evaluateDates),
          debitPositions: entry.debitPositions.map(evaluateDates),
          // setting preliminaryVatReturnDate to the schedule's executionDateTime
          preliminaryVatReturnDate: this.getPreliminaryDateByExecutionDate(item.executionDateTime),
        };
      });
      return this.utilsService.removeEmptyFieldsFromObject(newItem);
    });

    const oldSchedule = this.scheduledPayments.length ? this.scheduledPayments : [];
    this.paymentScheduled.emit([...oldSchedule, ...scheduledPayments]);
  }

  private getPreliminaryDateByExecutionDate(dateString: string) {
    return this.utilsService.dateOnlyStringToYearAndMonth(
      this.utilsService.fullDateStringToISODate(dateString),
    );
  }

  // we need to use it to remove all extra fields provided byu schedule-grid from ScheduledPayment objects
  private scheduleItemSanitizer({ id, journalEntries, executionDateTime, approved }): ScheduledPayment {
    return { id, journalEntries, executionDateTime, approved };
  }

  removeSchedule(): void {
    this.scheduledPayments = [];
    this.paymentScheduled.emit([]);
  }

  handleUpdateScheduleItem(item: ScheduledPayment): void {
    const index = this.scheduledPayments.findIndex(
      (scheduledPayment) => scheduledPayment.journalEntries[0].id === item.journalEntries[0].id,
    );
    const newArray = this.scheduledPayments.map(this.scheduleItemSanitizer);
    newArray[index] = item;
    this.paymentScheduled.emit(newArray);
  }

  onTimeUnitChange(): void {
    this.preCalculateSchedule();
    this.validate();
  }

  onDueDateDayChange(): void {
    this.preCalculateSchedule();
    this.validate();
  }

  private patchStartDate() {
    const { value } = this.newPositionsFormGroup;
    value.positions = value.positions.map((position) => ({
      ...position,
      serviceDateStart: this.startDate,
    }));

    this.newPositionsFormGroup.patchValue(value);
  }

  handleStartDateChange(e: { value: Date }): void {
    this.minDate = e.value;
    this.patchStartDate();
    if (this.schedule.length === 1) {
      this.lastBookingDate = this.startDate;
    }
  }

  onScheduledChange(): void {
    this.scheduledModeToggled.emit(!this.isInScheduledPaymentMode);
  }

  onDeleteScheduledPayments(scheduledPayments: ScheduledPayment[]): void {
    const payments = this.scheduledPayments
      .filter((payment) => !scheduledPayments?.some((deletePayment) => deletePayment?.id === payment?.id))
      .map(this.scheduleItemSanitizer);
    this.paymentScheduled.emit(payments);
  }

  onApproveScheduledPayments(scheduledPayments: ScheduledPayment[]): void {
    const scheduledPaymentsApproveIds = scheduledPayments.map((item) => item.id);
    const mappedScheduledPayments = this.scheduledPayments.map(this.scheduleItemSanitizer).map((item) => {
      if (scheduledPaymentsApproveIds.includes(item.id)) {
        return {
          ...item,
          approved: true,
        };
      }
      return item;
    });

    this.paymentScheduled.emit(mappedScheduledPayments);
  }
}
