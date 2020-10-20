import { UtilsService } from '@app/core/services';
import {Dictionary} from '@ngrx/entity';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Subscription} from 'rxjs';
import {filter} from 'rxjs/operators';
import {loadGuvAccounts} from '@app/core/entities/refObjects/refObjects.actions';
import {TotalsDescriptor} from '@app/core/models/refObject.model';

import { getGuvAccountTotals } from '@app/core/entities';

@Component({
  selector: 'do-guv',
  templateUrl: './guv.component.html',
  styleUrls: ['./guv.component.scss']
})
export class GuvComponent implements OnInit, OnDestroy {

  private subscription: Subscription = new Subscription();
  guvTotals: Dictionary<TotalsDescriptor> = {};
  currentGuvTotals: TotalsDescriptor[] = [];
  selectedRefObjectId: number;


  constructor(
    private store: Store<State>,
    private utils: UtilsService
  ) {}

  ngOnInit() {
    const accountsTotalsSubscription = this.store.select(getGuvAccountTotals)
      .pipe(filter(x => !!x))
      .subscribe(data => {
        this.guvTotals = data;
        this.selectCurrentTotals();
      });
    this.subscription.add(accountsTotalsSubscription);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  private selectCurrentTotals() {
    this.currentGuvTotals = this.guvTotals[this.selectedRefObjectId]
    ? [this.guvTotals[this.selectedRefObjectId]]
    : this.currentGuvTotals;
  }

  handleSelectRefObject(refObjectId) {
    if (this.selectedRefObjectId !== refObjectId) {
      this.selectedRefObjectId = refObjectId;
      this.store.dispatch(loadGuvAccounts({
        refObjectId,
        startDate: this.utils.dateToString(this.utils.startOfYear()),
        endDate: null
      }));
      this.selectCurrentTotals();
    }
  }

}
