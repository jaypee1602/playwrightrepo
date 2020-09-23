import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {FormControl, FormGroup} from '@angular/forms';
import {DateTypes, FilterNames} from '@app/core/models';
import {DATE_TYPES} from '@app/constants';
import {Moment} from 'moment';
import {MatDatepicker} from '@angular/material';
import {Subscription} from 'rxjs';

@Component({
  selector: 'do-date-types',
  templateUrl: './date-types.component.html',
  styleUrls: ['./date-types.component.scss']
})
export class DateTypesComponent implements OnInit, OnDestroy {

  private subscription: Subscription = new Subscription();

  dateForm = new FormGroup({
    dateType: new FormControl(DateTypes.serviceDateEnd),
    fromDate: new FormControl(),
    toDate: new FormControl(),
  });

  filterValues = {
    [FilterNames.statusId]: '',
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null
  };

  dateTypes = DATE_TYPES;

  @Input() set selectedDate(selectedDate: {fromDate: any, toDate: any}) {
    const {fromDate, toDate} = selectedDate;
    if (fromDate && toDate) {
      this.dateForm.controls.fromDate.patchValue(fromDate);
      this.dateForm.controls.toDate.patchValue(toDate);
    }
  }

  @Output() onFilter = new EventEmitter<any>();
  @Output() onChangeDateType = new EventEmitter<DateTypes>();

  constructor() {
    this.filterDateSubscription();
  }

  ngOnInit() {
  }

  selectDateType(dateType) {
    this.onChangeDateType.emit(dateType);
    this.clearDateFilters();
  }

  clearDateFilters() {
    this.dateForm.controls.fromDate.patchValue(null);
    this.dateForm.controls.toDate.patchValue(null);
  }

  chosenMonthHandlerFromDate(date: Moment, datepicker: MatDatepicker<Moment>) {
    this.dateForm.controls.fromDate.patchValue(date);
    datepicker.close();
  }

  chosenMonthHandlerToDate(date: Moment, datepicker: MatDatepicker<Moment>) {
    this.dateForm.controls.toDate.patchValue(date.endOf('month'));
    datepicker.close();
  }

  filterDateSubscription() {
    const fromDateSubscription = this.dateForm.get([FilterNames.fromDate]).valueChanges.subscribe(fromDateValue => {
      this.filterValues = {...this.filterValues, fromDate: fromDateValue ? new Date(fromDateValue) : null};
      this.onFilter.emit(this.filterValues);
    });
    const toDateSubscription = this.dateForm.get([FilterNames.toDate]).valueChanges.subscribe(toDateValue => {
      this.filterValues = {...this.filterValues, toDate: toDateValue ? new Date(toDateValue) : null};
      this.onFilter.emit(this.filterValues);
    });
    this.subscription.add(fromDateSubscription).add(toDateSubscription);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
