import { loadGuvAccounts } from './../../../core/entities/refObjects/refObjects.actions';
import { TotalsDescriptor } from './../../../core/models/refObject.model';
import {Component, EventEmitter, OnDestroy, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Subscription} from 'rxjs';
import {map, filter} from 'rxjs/operators';

import { getGuvAccountTotalsByRefObjectId } from '@app/core/entities';

@Component({
  selector: 'do-guv',
  templateUrl: './guv.component.html',
  styleUrls: ['./guv.component.scss']
})
export class GuvComponent implements OnInit, OnDestroy {

  @Output() onRemoveWidget = new EventEmitter();

  private subscription: Subscription = new Subscription();
  guvTotals: Array<TotalsDescriptor> = [];
  selectedRefObjectId: number;


  constructor(
    private store: Store<State>,
  ) {}

  ngOnInit() {
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  handleSelectRefObject(refObjectId) {
    if (this.selectedRefObjectId !== refObjectId) {
      if (this.selectedRefObjectId) {
        this.subscription.unsubscribe();
      }
      this.selectedRefObjectId = refObjectId;
      this.store.dispatch(loadGuvAccounts({ refObjectId, startDate: null, endDate: null }));

      const accountsTotalsSubscription = this.store.select(getGuvAccountTotalsByRefObjectId, refObjectId)
        .pipe(filter(x => !!x))
        .subscribe(data => {
          this.guvTotals = [data];
        });

      this.subscription.add(accountsTotalsSubscription);
    }
  }

}
