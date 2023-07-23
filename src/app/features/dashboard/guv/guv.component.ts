import { UtilsService } from '@app/shared/services/local';
import { Dictionary } from '@ngrx/entity';
import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { filter } from 'rxjs/operators';
import { loadGuvAccounts } from '@app/core/entities/refObjects/refObjects.actions';
import { TotalsDescriptor } from '@app/shared/models';
import { getGuvAccountTotals } from '@app/core/entities';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-guv',
  templateUrl: './guv.component.html',
  styleUrls: ['./guv.component.scss'],
})
export class GuvComponent implements OnInit {
  guvTotals: Dictionary<TotalsDescriptor> = {};

  currentGuvTotals: TotalsDescriptor[] = [];

  selectedRefObjectId: number;

  constructor(private store: Store<State>, private utils: UtilsService) {}

  ngOnInit(): void {
    this.store
      .select(getGuvAccountTotals)
      .pipe(
        filter((x) => !!x),
        untilDestroyed(this),
      )
      .subscribe((data) => {
        this.utils.sortCategoryAccounts(Object.values(data));
        this.guvTotals = data;
        this.selectCurrentTotals();
      });
  }

  private selectCurrentTotals() {
    this.currentGuvTotals = this.guvTotals[this.selectedRefObjectId]
      ? [this.guvTotals[this.selectedRefObjectId]]
      : this.currentGuvTotals;
  }

  handleSelectRefObject(refObjectId: number): void {
    if (this.selectedRefObjectId !== refObjectId) {
      this.selectedRefObjectId = refObjectId;
      this.store.dispatch(
        loadGuvAccounts({
          refObjectId,
          startDate: this.utils.dateToISODate(this.utils.startOfYear()),
          endDate: null,
        }),
      );
      this.selectCurrentTotals();
    }
  }
}
