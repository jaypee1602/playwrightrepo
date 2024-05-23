import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { StatusFilter } from '@app/shared/models';

@UntilDestroy()
@Component({
  selector: 'do-bookings-review-filter',
  templateUrl: './bookings-review-filter.component.html',
  styleUrls: ['./bookings-review-filter.component.scss'],
})
export class BookingsReviewFilterComponent implements OnInit {
  @Output() public filterStatus = new EventEmitter();

  public formFilter: FormGroup;

  constructor(private formBuilder: FormBuilder) {}

  public ngOnInit(): void {
    this.formFilter = this.createFormFilter(this.formBuilder);
    this.onFiltersChanges(this.formFilter);
  }

  public setActiveFilter(filterName: 'CREATED' | 'REVIEWED' | 'EXPORTED', eventEmit = true): void {
    this.formFilter.controls[filterName].setValue(true);
    this.onFilterStatus(this.formFilter.value, eventEmit);
  }

  private onFiltersChanges(formFilter: FormGroup): void {
    formFilter.valueChanges.pipe(untilDestroyed(this)).subscribe((values) => this.onFilterStatus(values));
  }

  private onFilterStatus(filters: StatusFilter, eventEmit = true): void {
    const result = Object.keys(filters).filter((k) => filters[k]);
    if (eventEmit) {
      this.filterStatus.emit(result);
    }
  }

  private createFormFilter(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      CREATED: [true],
      REVIEWED: [false],
      EXPORTED: [false],
    });
  }
}
