import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material/core';
import moment from 'moment';
import {DATE_FORMATS} from '@app/constants';

@Component({
  selector: 'do-details-registration-dates',
  templateUrl: './details-registration-dates.component.html',
  styleUrls: ['./details-registration-dates.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS},
  ]
})
export class DetailsRegistrationDatesComponent implements OnInit {

  minDate: Date;
  maxDate: Date;
  resubmissionDate: Date;

  currencyList = [
    { id: 1, name: 'EUR'}
  ];

  _formGroup: FormGroup;

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
    this.clearDates();
  }

  @Input() disabled: boolean;

  @Output() onFocusOut = new EventEmitter();

  constructor() {
  }

  ngOnInit() {
  }

  get formAccounting() {
    return this._formGroup.get('accounting') as FormGroup;
  }

  get formContract() {
    return this._formGroup.get('contract') as FormGroup;
  }

  changeDocumentDate(value) {
    if (!this.minDate && value && !(this.maxDate && this.maxDate < value)) {
      this.minDate = value;
      this.formAccounting.controls.serviceDateStart.patchValue(value);
    }
  }

  changeDueDate(value) {
    if (!this.formAccounting.value.documentDate) {
      this.formAccounting.controls.documentDate.patchValue(value);
      this.changeDocumentDate(value);
    }
  }

  changeTerminationDate() {
    this.resubmissionDate = null;
    this.formContract.controls.resubmissionDate.patchValue(null);
  }

  setMaxResubmissionDate(date) {
    if (date) {
      // max resubmissionDate = latestTerminationDate - 14 days
      return moment(date).subtract(14, 'd').format('YYYY-MM-DD');
    }
  }

  clearDates() {
    this.minDate = null;
    this.maxDate = null;
  }
}
