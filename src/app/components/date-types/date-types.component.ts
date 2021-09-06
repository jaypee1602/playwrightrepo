import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { DateTypes } from '@app/core/models';
import { DATE_TYPES, FilterNames } from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatDatepicker } from '@angular/material/datepicker';

interface FilterValue {
  [FilterNames.statusId]: string;
  [FilterNames.fromDate]: Date | string;
  [FilterNames.toDate]: Date | string;
}

@UntilDestroy()
@Component({
  selector: 'do-date-types',
  templateUrl: './date-types.component.html',
})
export class DateTypesComponent {
  dateForm = new FormGroup({
    dateType: new FormControl(DateTypes.serviceDateEnd),
    fromDate: new FormControl(),
    toDate: new FormControl(),
  });

  filterValues: FilterValue = {
    [FilterNames.statusId]: '',
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null,
  };

  dateTypes = DATE_TYPES;

  @Input() set selectedDate(selectedDate: { fromDate: Date; toDate: Date }) {
    const { fromDate, toDate } = selectedDate;
    if (fromDate && toDate) {
      this.dateForm.controls.fromDate.patchValue(fromDate);
      this.dateForm.controls.toDate.patchValue(toDate);
    }
  }

  @Output() filterChange = new EventEmitter<FilterValue>();

  @Output() dateTypeChange = new EventEmitter<DateTypes>();

  constructor() {
    this.filterDateSubscription();
  }

  selectDateType(dateType: DateTypes): void {
    this.dateTypeChange.emit(dateType);
    this.clearDateFilters();
  }

  clearDateFilters(): void {
    this.dateForm.controls.fromDate.patchValue(null);
    this.dateForm.controls.toDate.patchValue(null);
  }

  chosenMonthHandlerFromDate(date: string, datepicker: MatDatepicker<Date>): void {
    this.dateForm.controls.fromDate.patchValue(date);
    datepicker.close();
  }

  // @types/luxon
  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  chosenMonthHandlerToDate(date, datepicker: MatDatepicker<Date>): void {
    this.dateForm.controls.toDate.patchValue(date.endOf('month'));
    datepicker.close();
  }

  filterDateSubscription(): void {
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
