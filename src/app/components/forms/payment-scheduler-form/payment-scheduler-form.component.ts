import { map } from 'rxjs/operators';
import {Component, Input, OnInit, EventEmitter, Output} from '@angular/core';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';
import {DATE_FORMATS} from '@app/constants';
import { RRule } from 'rrule';
import {PaymentSchedule, Account, Partner, CostCenter, JournalEntryAccounting} from '@app/core/models';
import {UtilsService} from '@app/core/services';
import { FormGroup, FormArray } from '@angular/forms';
import {FormService} from '@app/core/services';

@Component({
  selector: 'do-payment-scheduler-form',
  templateUrl: './payment-scheduler-form.component.html',
  styleUrls: ['./payment-scheduler-form.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS},
  ]
})
export class PaymentSchedulerFormComponent implements OnInit {

  today: Date = this.utilsService.today();
  startDate: Date = this.utilsService.today();
  endDate: Date;
  isValid = false;
  endDateMode = false;
  occurrences = 0;
  every = 1;
  activeTimeUnit: any = 'YEARLY';
  monthWeek = 1;
  activeWeekDays: string[] | '' = [];
  scheduledPayments: PaymentSchedule[] = [];
  newPositionsFormGroup: FormGroup;
  _preliminaryVatReturnDate;
  _documentDate;

  unitList = [
    { value: 'YEARLY', label: 'Year' },
    { value: 'MONTHLY', label: 'Month' },
    { value: 'WEEKLY', label: 'Week' }
  ];

  weeksList = [
    { value: 1, label: 'First' },
    { value: 2, label: 'Second' },
    { value: 3, label: 'Third' },
    { value: 4, label: 'Forth' },
    { value: -1, label: 'Last' },
  ];

  daysOfTheWeekList = [
    { value: 'SU', label: 'SU' },
    { value: 'MO', label: 'MO' },
    { value: 'TU', label: 'TU' },
    { value: 'WE', label: 'WE' },
    { value: 'TH', label: 'TH' },
    { value: 'FR', label: 'FR' },
    { value: 'SA', label: 'SA' }
  ];

  minDate: Date = new Date();
  maxDate: Date;

  _accountingData: JournalEntryAccounting;

  @Input() set accountingData(accounting: JournalEntryAccounting) {
    if (!accounting) {
      return;
    }

    this._accountingData = { ...accounting };

    const {serviceDateStart, serviceDateEnd} = accounting;
    if (serviceDateStart) {
      this.startDate = new Date(serviceDateStart);
      this.minDate = new Date(serviceDateStart);
    }
    if (serviceDateEnd) {
      this.endDate = new Date(serviceDateEnd);
    }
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

  // temporary solution to prevent test errors with numberInput
  // TODO: change the numberInput implementation to fix tests
  @Input()
  isTesting = false;

  @Input() taxAccounts: Account[];
  @Input() isRefObjectTypePerson: boolean;

  @Input() set preliminaryVatReturnDate(preliminaryVatReturnDate: any) {
    this.newPositionsFormGroup.patchValue({
      accounting: { preliminaryVatReturnDate }
    });

    this._preliminaryVatReturnDate = preliminaryVatReturnDate;
    this.formService.setAccountingData([{
      ...this.newPositionsFormGroup.value,
    }], this.newPositionsFormGroup, true);
  }

  @Input() set documentDate(documentDate: any) {
    this._documentDate = documentDate;

    this.newPositionsFormGroup.patchValue({
      accounting: { documentDate }
    });
  }

  @Input()
  set scheduledArray(scheduledPayments: PaymentSchedule[]) {
    if (scheduledPayments !== this.scheduledPayments) {
      this.scheduledPayments = scheduledPayments.map(schedule => {
        return { ...schedule, journalEntries: schedule.journalEntries.map(entry => {
          return {...entry, preliminaryVatReturnDate: this.getPreliminaryDateByExecutionDate(schedule.executionDateTime)};
        })};
      });

      // timeout is used to prevent the "expression has changed" error
      setTimeout(() => {
        this.scheduledModeToggled.emit(!!(scheduledPayments && scheduledPayments.length));
      }, 10);
    }
  }

  @Input()
  partner: Partner;

  @Output()
  paymentScheduled = new EventEmitter<PaymentSchedule[]>();

  @Output()
  scheduledModeToggled = new EventEmitter<boolean>();

  constructor(
    private utilsService: UtilsService,
    private formService: FormService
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

    this.isValid = this.activeTimeUnit === 'YEARLY';

    if (this.activeTimeUnit !== 'YEARLY') {
      this.isValid = this.activeWeekDays.length > 0;
    }

  }

  createSchedule() {
    const ruleObject: any = {
      freq: RRule[this.activeTimeUnit],
      interval: this.every,
      dtstart: new Date(this.startDate),
    };

    if (this.endDateMode) {
      ruleObject.until = this.endDate;
    } else {
      // adding extra occurrence to correctly calculate the endDate
      ruleObject.count = this.occurrences + 1;
    }

    if (this.activeTimeUnit === 'WEEKLY') {
      const daysArray = Array.isArray(this.activeWeekDays) ? this.activeWeekDays : [this.activeWeekDays];
      ruleObject.byweekday = daysArray.map(dayName => RRule[dayName]);
    }

    if (this.activeTimeUnit === 'MONTHLY') {
      if (typeof this.activeWeekDays === 'string') {
        ruleObject.byweekday = RRule[this.activeWeekDays].nth(this.monthWeek);
      }
    }

    const rule = new RRule(ruleObject);
    const datesArray = rule.all();
    const ISOdatesArray = datesArray.map(date => this.utilsService.stringifyDate(date));

    const scheduledPayments = ISOdatesArray.map(executionDateTime => ({
      journalEntries: this.formService.getAccountingData(this.newPositionsFormGroup.value, this.partner, 'UPV_SCHEDULED_PAYMENTS'),
      executionDateTime
    }));

    scheduledPayments.forEach((item, index) => {
      item.journalEntries.forEach(entry => {
        const serviceDateStart = this.utilsService.fullDateStringToDateOnly(item.executionDateTime);
        entry.serviceDateStart = serviceDateStart;

        const evaluateDates = position => {
          position.serviceDateStart = serviceDateStart;
          if (!this.endDateMode) {
            if (index < scheduledPayments.length - 1) {
              position.serviceDateEnd = this.utilsService.fullDateStringToDateOnly(scheduledPayments[index + 1].executionDateTime);
            }
          } else {
            position.serviceDateEnd = this.utilsService.fullDateStringToDateOnly(this.utilsService.stringifyDate(this.endDate));
          }
        };

        entry.creditPositions.forEach(evaluateDates);
        entry.debitPositions.forEach(evaluateDates);
        // setting preliminaryVatReturnDate to the schedule's executionDateTime
        entry.preliminaryVatReturnDate = this.getPreliminaryDateByExecutionDate(item.executionDateTime);
      });
    });

    // removing extra occurrence
    if (!this.endDateMode) {
      scheduledPayments.pop();
    }

    const target = scheduledPayments
      .map(item => this.utilsService.removeEmptyFieldsFromObject(item) as PaymentSchedule);
    this.paymentScheduled.emit(target);
  }

  private getPreliminaryDateByExecutionDate(dateString: string) {
    return this.utilsService.dateOnlyStringToYearAndMonth(
      this.utilsService.fullDateStringToDateOnly(dateString)
    );
  }

  // we need to use it to remove all extra fields provided byu schedule-grid from PaymentSchedule objects
  private scheduleItemSanitizer({ id, journalEntries, executionDateTime }): PaymentSchedule {
    return { id, journalEntries, executionDateTime };
  }

  removeSchedule() {
    this.scheduledPayments = [];
    this.paymentScheduled.emit([]);
  }

  handleUpdateScheduleItem(item) {
    const index = this.scheduledPayments.findIndex(scheduled => scheduled.journalEntries[0].id === item.journalEntries[0].id);
    const newArray = this.scheduledPayments.map(this.scheduleItemSanitizer);
    newArray[index] = item;
    this.paymentScheduled.emit(newArray);
  }

  onTimeUnitChange(e) {
    this.activeWeekDays = [];
    this.validate();
  }

  onDayChange(e) {
    this.validate();
  }

  private patchStartDate() {
    const value = this.newPositionsFormGroup.value;
    value.positions = value.positions.map(position => ({ ...position, serviceDateStart: this.startDate }));

    this.newPositionsFormGroup.patchValue(value);
  }

  handleStartDateChange(e) {
    this.minDate = e.value;
    this.patchStartDate();
  }

  onScheduledChange() {
    this.scheduledModeToggled.emit(this.scheduled);
  }

  handleScheduledPaymentDelete(scheduledPayment: PaymentSchedule) {
    this.scheduledPayments = this.scheduledPayments.filter(payment => payment !== scheduledPayment);
    this.paymentScheduled.emit(this.scheduledPayments.map(this.scheduleItemSanitizer));
  }
}
