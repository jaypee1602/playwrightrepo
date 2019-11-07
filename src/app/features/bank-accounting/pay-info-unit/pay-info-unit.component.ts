import {Component, OnDestroy, OnInit} from '@angular/core';
import {Observable, Subscription} from 'rxjs';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import * as actions from '../bank-accounting.actions';
import {InformationUnit, RefObject} from '@app/core/models';
import {getInfoUnitForPay, getIsLoadingInfoUnit} from '../bank-accounting.selectors';
import {getRefObjectsAll} from '@app/core/entities';

@Component({
  selector: 'do-pay-info-unit',
  templateUrl: './pay-info-unit.component.html'
})
export class PayInfoUnitComponent implements OnInit, OnDestroy {

  infoUnit: InformationUnit;
  refObjects$: Observable<RefObject[]>;
  isLoading$: Observable<boolean>;

  private subscription: Subscription = new Subscription();

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute
  ) {
    this.refObjects$ = this.store.select(getRefObjectsAll);
    this.isLoading$ = store.select(getIsLoadingInfoUnit);
    store.select(getInfoUnitForPay).subscribe(infoUnit => this.infoUnit = infoUnit);
    const routeSubscription = this.route.queryParams.subscribe( params => {
      if (params.id) {
        this.getInfoUnit(params.id);
      }
    });
    this.subscription.add(routeSubscription);
  }

  ngOnInit() {
  }

  getInfoUnit(id) {
    this.store.dispatch(actions.loadInformationUnit({id}));
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
