import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { State } from '@app/core/store';
import { Store } from '@ngrx/store';
import { EntityActions } from '@app/core/entities';
import { TransactionStatus } from '@app/core/models';
import { MatchingFacadeService } from './matching-facade.service';

@Injectable({
  providedIn: 'root',
})
export class MatchedResolver implements Resolve<boolean> {
  constructor(
    private store: Store<State>,
    private matchingFacadeService: MatchingFacadeService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public resolve(): Observable<boolean> {
    this.store.dispatch(
      EntityActions.TransactionsActions.TransactionsLoad({
        bankAccountIds: [1],
        status: TransactionStatus?.MATCHED,
      }),
    );
    this.paymentInstanceFacadeService.loadPaymentInstances();
    this.matchingFacadeService.loadMatchings();
    return this.paymentInstanceFacadeService.isPaymentInstancesLoading().pipe(take(1));
  }
}
