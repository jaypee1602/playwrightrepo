import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
// in progress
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
    this.submitFilters(this.formFilter);
  }

  private submitFilters(formFilter: FormGroup): void {
    formFilter.valueChanges.pipe(untilDestroyed(this)).subscribe((values) => this.filterStatus.emit(values));
  }

  private createFormFilter(formBuilder: FormBuilder): FormGroup {
    return formBuilder.group({
      review: [true],
      reviewed: [false],
      exported: [false],
    });
  }
}
