import { Dictionary } from '@ngrx/entity';
import { loadGuvAccounts } from './../../../core/entities/refObjects/refObjects.actions';
import { TotalsDescriptor } from './../../../core/models/refObject.model';
import {Component, EventEmitter, OnDestroy, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Subscription} from 'rxjs';
import {map, filter} from 'rxjs/operators';

import { getGuvAccountTotals } from '@app/core/entities';

@Component({
  selector: 'do-guv',
  templateUrl: './guv.component.html',
  styleUrls: ['./guv.component.scss']
})
export class GuvComponent implements OnInit, OnDestroy {

  @Output() onRemoveWidget = new EventEmitter();

  private subscription: Subscription = new Subscription();
  guvTotals: Dictionary<TotalsDescriptor> = {};
  currentGuvTotals: TotalsDescriptor[] = [];
  selectedRefObjectId: number;


  constructor(
    private store: Store<State>,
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
      this.store.dispatch(loadGuvAccounts({ refObjectId, startDate: null, endDate: null }));
      this.selectCurrentTotals();
    }
  }

}
