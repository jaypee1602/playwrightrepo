import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { DateTypes } from '@app/shared/models';
import { DATE_TYPES, FilterNames } from '@app/shared/constants';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { DateAdapter, MAT_DATE_LOCALE } from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { LocalStoreService } from '@app/shared/services/local';
import { STORED_LANGUAGE } from '@app/shared/constants/store.constants';

interface FilterValue {
  [FilterNames.statusId]: string;
  [FilterNames.fromDate]: Date | string;
  [FilterNames.toDate]: Date | string;
}

const storeService = new LocalStoreService();
const appLang = storeService.getPersisted(STORED_LANGUAGE);

@Component({
  selector: 'do-date-types',
  templateUrl: './date-types.component.html',
  styleUrls: ['./date-types.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_LOCALE, useValue: appLang },
  ],
})
export class DateTypesComponent {
  public dateForm = new FormGroup({
    dateType: new FormControl(DateTypes.preliminaryVatReturnDate),
    fromDate: new FormControl(),
    toDate: new FormControl(),
  });

  public filterValues: FilterValue = {
    [FilterNames.statusId]: '',
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null,
  };

  public dateTypes = DATE_TYPES;

  @Input() set selectedDate(selectedDate: { fromDate: Date; toDate: Date }) {
    const { fromDate, toDate } = selectedDate;
    if (fromDate && toDate) {
      this.dateForm.controls.fromDate.patchValue(fromDate);
      this.dateForm.controls.toDate.patchValue(toDate);
    }
  }

  @Output() public filterChange = new EventEmitter<FilterValue>();

  @Output() public dateTypeChange = new EventEmitter<DateTypes>();

  public selectDateType(dateType: DateTypes): void {
    this.dateTypeChange.emit(dateType);
    this.clearDateFilters();
  }

  public startDateChange(event: MatDatepickerInputEvent<DateTypes>): void {
    this.filterValues = {
      ...this.filterValues,
      fromDate: event?.value ? new Date(event?.value) : null,
    };
    this.onFilterValues(this.filterValues);
  }

  public endDateChange(event: MatDatepickerInputEvent<DateTypes>): void {
    this.filterValues = {
      ...this.filterValues,
      toDate: event?.value ? new Date(event?.value) : null,
    };
    this.onFilterValues(this.filterValues);
  }

  private onFilterValues(filterValues: FilterValue): void {
    this.filterChange.emit(filterValues);
  }

  private clearDateFilters(): void {
    this.filterChange.emit(null);
    this.dateForm.controls.fromDate.patchValue(null);
    this.dateForm.controls.toDate.patchValue(null);
  }
}
