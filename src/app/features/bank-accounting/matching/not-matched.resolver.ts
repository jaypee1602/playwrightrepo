import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { EntityActions, getTransactionAssignsIsLoading } from '@app/core/entities';
import { State } from '@app/core/store';
import { Store } from '@ngrx/store';
import { forkJoin, Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { RefObjectService } from '@app/core/services';
import { InfoUnitStatusString } from '@app/core/models';

@Injectable({
  providedIn: 'root',
})
export class NotMatchedResolver implements Resolve<boolean> {
  constructor(
    private store: Store<State>,
    private refObjectService: RefObjectService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public resolve(): Observable<boolean> {
    const refObjectId = this.refObjectService.getLastStoredRefObjectId();
    this.loadPaidPaymentInstancesByRefObjectId(refObjectId);
    this.store.dispatch(EntityActions.TransactionAssignsActions.LoadTransactionAssigns());
    return forkJoin([
      this.store.select(getTransactionAssignsIsLoading).pipe(take(1)),
      this.paymentInstanceFacadeService.isPaymentInstancesLoading().pipe(take(1)),
    ]).pipe(map((values) => values.every((value) => value)));
  }

  public loadPaidPaymentInstancesByRefObjectId(refObjectId: number): void {
    this.paymentInstanceFacadeService.loadPaymentInstancesByRefObjectId(
      refObjectId,
      InfoUnitStatusString.PAID,
    );
  }
}
