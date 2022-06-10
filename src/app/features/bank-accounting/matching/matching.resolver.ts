import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { EntityActions } from '@app/core/entities';
import { PaymentInstanceFacadeService } from '@app/core/services/paymentInstance/payment-instance-facade.service';
import { State } from '@app/core/store';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class MatchingResolver implements Resolve<any> {
  constructor(
    private store: Store<State>,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public resolve(): Observable<boolean> {
    this.store.dispatch(EntityActions.MatchingsActions.LoadMatchings());
    this.store.dispatch(EntityActions.TransactionAssignsActions.LoadTransactionAssigns());
    return this.paymentInstanceFacadeService.isPaymentInstancesLoading().pipe(take(1));
  }
}
