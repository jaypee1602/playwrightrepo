import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { EntityActions, getTransactionAssignsIsLoading } from '@app/core/entities';
import { State } from '@app/core/store';
import { Store } from '@ngrx/store';
import { forkJoin, Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { RefObjectService } from '@app/core/services';
import { InfoUnitStatusString, PaymentInstance } from '@app/core/models';
import { PaymentInstanceService } from '@app/shared/services/paymentInstance/payment-instance.service';
import { MatchingFacadeService } from './matching-facade.service';

@Injectable({
  providedIn: 'root',
})
export class NotMatchedResolver implements Resolve<boolean> {
  constructor(
    private store: Store<State>,
    private refObjectService: RefObjectService,
    private matchingFacadeService: MatchingFacadeService,
    private paymentInstanceService: PaymentInstanceService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public resolve(): Observable<boolean> {
    const refObjectId = this.refObjectService.getLastStoredRefObjectId();
    this.loadMatchings();
    this.loadTransactionAssigns();
    this.loadPaidPaymentInstancesByRefObjectId(refObjectId);
    return forkJoin([
      this.store.select(getTransactionAssignsIsLoading).pipe(take(1)),
      this.paymentInstanceFacadeService.isPaymentInstancesLoading().pipe(take(1)),
    ]).pipe(map((values) => values.every((value) => value)));
  }

  public loadPaidPaymentInstancesByRefObjectId(refObjectId: number, page?: number, size?: number): void {
    const { PAID, PARTIALLY_MATCHED } = InfoUnitStatusString;
    this.paymentInstanceFacadeService.loadPaymentInstancesPaginationByRefObjectId({
      refObjectId,
      status: [PAID, PARTIALLY_MATCHED],
      page,
      size,
    });
  }

  public getPaidPaymentInstancesCounterByRefObjectId(refObjectId: number): Observable<PaymentInstance[]> {
    const { PAID, PARTIALLY_MATCHED } = InfoUnitStatusString;
    return this.paymentInstanceService.getPaymentInstancesByRefObjectId(refObjectId, [
      PAID,
      PARTIALLY_MATCHED,
    ]);
  }

  private loadMatchings(): void {
    this.matchingFacadeService.loadMatchings();
  }

  private loadTransactionAssigns(): void {
    this.store.dispatch(EntityActions.TransactionAssignsActions.LoadTransactionAssigns());
  }
}
