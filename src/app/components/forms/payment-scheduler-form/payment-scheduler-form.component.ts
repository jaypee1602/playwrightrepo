import { Component, Input, OnInit, EventEmitter, Output } from '@angular/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
} from '@angular/material/core';
import { DATE_FORMATS } from '@app/constants';
import { RRule } from 'rrule';
import {
  PaymentSchedule,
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
  today: Date = this.utilsService.today();

  startDate: Date = this.utilsService.today();

  endDate: Date;

  isValid = false;

  endDateMode = false;

  occurrences = 0;

  every = 1;

  activeDueDateDay = 1;

  scheduledPayments: PaymentSchedule[] = [];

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

  @Input()
  isLoading = false;

  @Input()
  accounts: Account[] = [];

  @Input()
  disabled: boolean;

  @Input()
  scheduled = false;

  @Input()
  costCenters1: CostCenter[];

  @Input()
  costCenters2: CostCenter[];

  @Input()
  defaultCost1: CostCenter = null;

  @Input()
  defaultCost2: CostCenter = null;

  @Input() taxAccounts: Account[];

  @Input() selectedRefObjectId: number;

  @Input() set preliminaryVatReturnDate(preliminaryVatReturnDate: any) {
    this.newPositionsFormGroup.patchValue({
      accounting: { preliminaryVatReturnDate },
    });

    this._preliminaryVatReturnDate = preliminaryVatReturnDate;
    this.formService.setAccountingData(
      [
        {
          ...this.newPositionsFormGroup.value,
        },
      ],
      this.newPositionsFormGroup,
      true,
    );
  }

  @Input() set documentDate(documentDate: any) {
    this._documentDate = documentDate;

    this.newPositionsFormGroup.patchValue({
      accounting: { documentDate },
    });
  }

  @Input()
  set scheduledArray(scheduledPayments: PaymentSchedule[]) {
    this.scheduledPayments = scheduledPayments.map((schedule) => ({
      ...schedule,
      journalEntries: schedule.journalEntries.map((entry) => ({
        ...entry,
        preliminaryVatReturnDate: this.getPreliminaryDateByExecutionDate(
          schedule.executionDateTime,
        ),
      })),
    }));
  }

  @Input()
  partner: Partner;

  @Output()
  paymentScheduled = new EventEmitter<PaymentSchedule[]>();

  @Output()
  scheduledModeToggled = new EventEmitter<boolean>();

  constructor(
    private utilsService: UtilsService,
    private formService: FormService,
  ) {
    this.newPositionsFormGroup = this.formService.getBlankDetailsForm(true);
    this.patchStartDate();
  }

  ngOnInit() {
    this.validate();
  }

  // TODO: check if it's needed
  onDeleteJournalEntry(e) {
    console.log(e);
  }

  validate() {
    this.isValid = false;

    // checking that end conditions are met
    if (this.endDateMode) {
      if (!this.endDate) {
        return;
      }
    } else if (!(this.occurrences > 0)) {
      return;
    }
    if (!this.schedule || !this.schedule.length) {
      return;
    }

    this.isValid = true;
  }

  private populateScheduleDates() {
    if (!this.schedule && this.schedule.length) {
      return;
    }
    this.secondExecutionDate = this.schedule[1]
      ? this.schedule[1].executionDate
      : null;
    this.lastExecutionDate = this.schedule[
      this.schedule.length - 1
    ].executionDate;
    this.secondBookingDate = this.schedule[1]
      ? this.schedule[1].bookingDate
      : null;
    this.lastBookingDate = this.schedule[this.schedule.length - 1].bookingDate;
  }

  private aggregateScheduleDates() {
    if (!this.schedule && this.schedule.length) {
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
    this.schedule[this.schedule.length - 1].executionDate = this
      .lastExecutionDate
      ? this.lastExecutionDate
      : this.schedule[this.schedule.length - 1].executionDate;
    this.schedule[this.schedule.length - 1].bookingDate = this.lastBookingDate
      ? this.lastBookingDate
      : this.schedule[this.schedule.length - 1].bookingDate;
  }

  handleExecutionDateChange(type: 'start' | 'second' | 'last') {
    // no overlapping dates
    if (
      !this.schedule ||
      (this.schedule && this.schedule.length > 1) ||
      type === 'second'
    ) {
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

  preCalculateSchedule() {
    if (!this.endDateMode && !this.occurrences) {
      this.schedule = null;
      this.resetScheduleDates();
      return;
    }

    const ruleObject: any = {
      freq: RRule.MONTHLY,
      interval: this.every,
      dtstart: new Date(this.startDate),
    };

    if (this.endDateMode) {
      ruleObject.until = this.endDate;
    } else {
      ruleObject.count = this.occurrences;
    }

    const rule = new RRule(ruleObject);
    const datesArray = rule.all();
    this.schedule = datesArray.map((date) => {
      this.utilsService.dateToEndOfMonth(date);
      return {
        bookingDate: this.utilsService.dateToParticularDayOfMonth(date, 1),
        executionDate:
          this.activeDueDateDay > 15
            ? this.utilsService.dateToEndOfMonth(date)
            : this.utilsService.dateToParticularDayOfMonth(
                date,
                this.activeDueDateDay,
              ),
      };
    });
    this.populateScheduleDates();
    if (this.endDateMode) {
      this.occurrences = this.schedule.length;
    }
  }

  createSchedule() {
    this.aggregateScheduleDates();

    const ISOdatesArray = this.schedule.map((date) => ({
      executionDateTime: this.utilsService.stringifyDate(date.executionDate),
      bookingDate: this.utilsService.stringifyDate(date.bookingDate),
    }));

    const scheduledPayments = ISOdatesArray.map(({ executionDateTime }) => ({
      journalEntries: this.formService.getAccountingData(
        this.newPositionsFormGroup.value,
        this.partner,
        JournalEntrySourceType.UPV_SCHEDULED_PAYMENTS,
      ),
      executionDateTime,
    }));

    scheduledPayments.forEach((item, index) => {
      const { bookingDate } = ISOdatesArray[index];
      item.journalEntries.forEach((entry) => {
        const serviceDateStart = this.utilsService.fullDateStringToDateOnly(
          bookingDate,
        );
        // eslint-disable-next-line no-param-reassign
        entry.serviceDateStart = serviceDateStart;
        const executionDateString = this.utilsService.fullDateStringToDateOnly(
          item.executionDateTime,
        );

        const evaluateDates = (position) => {
          // eslint-disable-next-line no-param-reassign
          position.serviceDateStart = serviceDateStart;
          if (!this.endDateMode) {
            if (index < scheduledPayments.length - 1) {
              // eslint-disable-next-line no-param-reassign
              position.serviceDateEnd = executionDateString;
            }
          } else {
            // eslint-disable-next-line no-param-reassign
            position.serviceDateEnd = this.utilsService.fullDateStringToDateOnly(
              this.utilsService.stringifyDate(this.endDate),
            );
          }
        };

        entry.creditPositions.forEach(evaluateDates);
        entry.debitPositions.forEach(evaluateDates);
        // setting preliminaryVatReturnDate to the schedule's executionDateTime
        // eslint-disable-next-line no-param-reassign
        entry.preliminaryVatReturnDate = this.getPreliminaryDateByExecutionDate(
          item.executionDateTime,
        );
        // eslint-disable-next-line no-param-reassign
        entry.documentDate = executionDateString;
      });
    });

    const target = scheduledPayments.map(
      (item) =>
        this.utilsService.removeEmptyFieldsFromObject(item) as PaymentSchedule,
    );
    const oldSchedule =
      this.scheduledPayments && this.scheduledPayments.length
        ? this.scheduledPayments
        : [];
    this.paymentScheduled.emit([...oldSchedule, ...target]);
  }

  private getPreliminaryDateByExecutionDate(dateString: string) {
    return this.utilsService.dateOnlyStringToYearAndMonth(
      this.utilsService.fullDateStringToDateOnly(dateString),
    );
  }

  // we need to use it to remove all extra fields provided byu schedule-grid from PaymentSchedule objects
  private scheduleItemSanitizer({
    id,
    journalEntries,
    executionDateTime,
  }): PaymentSchedule {
    return { id, journalEntries, executionDateTime };
  }

  removeSchedule() {
    this.scheduledPayments = [];
    this.paymentScheduled.emit([]);
  }

  handleUpdateScheduleItem(item) {
    const index = this.scheduledPayments.findIndex(
      (scheduled) =>
        scheduled.journalEntries[0].id === item.journalEntries[0].id,
    );
    const newArray = this.scheduledPayments.map(this.scheduleItemSanitizer);
    newArray[index] = item;
    this.paymentScheduled.emit(newArray);
  }

  onTimeUnitChange(e) {
    this.preCalculateSchedule();
    this.validate();
  }

  onDueDateDayChange(e) {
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

  handleStartDateChange(e) {
    this.minDate = e.value;
    this.patchStartDate();
    if (this.schedule.length === 1) {
      this.lastBookingDate = this.startDate;
    }
  }

  onScheduledChange() {
    this.scheduledModeToggled.emit(!this.scheduled);
  }

  handleScheduledPaymentDelete(scheduledPayment: PaymentSchedule) {
    this.scheduledPayments = this.scheduledPayments.filter(
      (payment) => payment.id !== scheduledPayment.id,
    );
    this.paymentScheduled.emit(
      this.scheduledPayments.map(this.scheduleItemSanitizer),
    );
  }
}
