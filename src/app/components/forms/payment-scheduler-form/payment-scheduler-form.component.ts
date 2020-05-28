import {Component, Input, OnInit, EventEmitter, Output} from '@angular/core';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';
import {DATE_FORMATS} from '@app/constants';
import { RRule } from 'rrule';
import { PaymentSchedule, Account, JournalEntry } from '@app/core/models';
import {UtilsService} from '@app/core/services';
import {FormGroup} from '@angular/forms';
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
  occurences = 0;
  every = 1;
  activeTimeUnit: any = 'YEARLY';
  monthWeek = 1;
  activeWeekDays: string[] | '' = [];
  scheduledPayments: PaymentSchedule[] = [];
  newPositionsFormGroup: FormGroup;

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

  @Input()
  isLoading = false;

  @Input()
  accounts: Account[] = [];

  @Input()
  disabled: boolean;

  @Input()
  scheduled = false;

  // temporary solution to preven test errors with numberInput
  // TODO: change the numberInput implementation to fix tests
  @Input()
  isTesting = false;

  @Input()
  partnerId: number = null;

  @Output()
  paymentScheduled = new EventEmitter<PaymentSchedule[]>();

  @Output()
  scheduledModeToggled = new EventEmitter<boolean>();

  constructor(
    private utilsService: UtilsService,
    private formService: FormService
  ) {}

  ngOnInit() {
    this.newPositionsFormGroup = this.formService.getBlankDetailsForm(true);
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
    } else if (!(this.occurences > 0)) {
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
      // adding extra occurence to correctly calculate the endDate
      ruleObject.count = this.occurences + 1;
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
      journalEntries: this.formService.getAccountingData(this.newPositionsFormGroup.value, this.partnerId, 'UPV_SCHEDULED_PAYMENTS'),
      executionDateTime,
      amount: 0
    }));

    scheduledPayments.forEach((item, index) => {
      item.journalEntries.forEach(entry => {
        const evaluateDates = position => {
          position.serviceDateStart = item.executionDateTime;
          if (!this.endDateMode) {
            if (index < scheduledPayments.length - 1) {
              position.serviceDateEnd = scheduledPayments[index + 1].executionDateTime;
            }
          } else {
            position.serviceDateEnd = this.utilsService.stringifyDate(this.endDate);
          }
        };

        entry.creditPositions.forEach(evaluateDates);
        entry.debitPositions.forEach(evaluateDates);
      });
    });

    // removing extra occurence
    if (!this.endDateMode) {
      scheduledPayments.pop();
    }
    this.scheduledPayments = scheduledPayments;
    this.paymentScheduled.emit(scheduledPayments);
  }

  removeSchedule() {
    this.scheduledPayments = [];
    this.paymentScheduled.emit([]);
  }

  onTimeUnitChange(e) {
    this.activeWeekDays = [];
    this.validate();
  }

  onDayChange(e) {
    this.validate();
  }

  onScheduledChange() {
    this.scheduledModeToggled.emit(this.scheduled);
  }

  handleScheduledPaymentDelete(scheduledPayment: PaymentSchedule) {
    this.scheduledPayments = this.scheduledPayments.filter(payment => payment !== scheduledPayment);
  }
}
