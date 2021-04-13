import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Moment } from 'moment';
import { MatDatepicker } from '@angular/material/datepicker';
import { DateTypes } from '@app/core/models';
import { DATE_TYPES, FilterNames } from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-date-types',
  templateUrl: './date-types.component.html',
  styleUrls: ['./date-types.component.scss'],
})
export class DateTypesComponent {
  dateForm = new FormGroup({
    dateType: new FormControl(DateTypes.serviceDateEnd),
    fromDate: new FormControl(),
    toDate: new FormControl(),
  });

  filterValues = {
    [FilterNames.statusId]: '',
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null,
  };

  dateTypes = DATE_TYPES;

  @Input() set selectedDate(selectedDate: { fromDate: any; toDate: any }) {
    const { fromDate, toDate } = selectedDate;
    if (fromDate && toDate) {
      this.dateForm.controls.fromDate.patchValue(fromDate);
      this.dateForm.controls.toDate.patchValue(toDate);
    }
  }

  @Output() filterChange = new EventEmitter<any>();

  @Output() dateTypeChange = new EventEmitter<DateTypes>();

  constructor() {
    this.filterDateSubscription();
  }

  selectDateType(dateType) {
    this.dateTypeChange.emit(dateType);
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
    this.dateForm
      .get([FilterNames.fromDate])
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((fromDateValue) => {
        this.filterValues = {
          ...this.filterValues,
          fromDate: fromDateValue ? new Date(fromDateValue) : null,
        };
        this.filterChange.emit(this.filterValues);
      });
    this.dateForm
      .get([FilterNames.toDate])
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe((toDateValue) => {
        this.filterValues = {
          ...this.filterValues,
          toDate: toDateValue ? new Date(toDateValue) : null,
        };
        this.filterChange.emit(this.filterValues);
      });
  }
}
