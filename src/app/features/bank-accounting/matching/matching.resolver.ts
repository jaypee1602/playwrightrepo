import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { EntityActions } from '@app/core/entities';
import { State } from '@app/core/store';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { MatchingFacadeService } from './matching-facade.service';

@Injectable({
  providedIn: 'root',
})
export class MatchingResolver implements Resolve<boolean> {
  constructor(
    private store: Store<State>,
    private matchingFacadeService: MatchingFacadeService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public resolve(): Observable<boolean> {
    this.matchingFacadeService.loadMatchings();
    // move to TransactionAssignsActionsFacadeService
    this.store.dispatch(EntityActions.TransactionAssignsActions.LoadTransactionAssigns());
    return this.paymentInstanceFacadeService.isPaymentInstancesLoading().pipe(take(1));
  }
}
