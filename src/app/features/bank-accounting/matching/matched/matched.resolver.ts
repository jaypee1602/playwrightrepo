import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';

import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { State } from '@app/core/store';
import { Store } from '@ngrx/store';
import { EntityActions } from '@app/core/entities';
import { InfoUnitStatusString, TransactionStatus } from '@app/core/models';
import { RefObjectService } from '@app/core/services';
import { MAX_ELEMENTS_SIZE } from '@app/constants';
import { MatchingFacadeService } from '../matching-facade.service';

@Injectable({
  providedIn: 'root',
})
export class MatchedResolver implements Resolve<boolean> {
  constructor(
    private store: Store<State>,
    private refObjectService: RefObjectService,
    private matchingFacadeService: MatchingFacadeService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public resolve(): Observable<boolean> {
    const refObjectId = this.refObjectService.getLastStoredRefObjectId();
    this.transactionsLoadByRefObjectBankAccountIds();
    this.loadPaymentInstancesByRefObjectId(refObjectId);
    this.loadMatchings();
    return this.paymentInstanceFacadeService.isPaymentInstancesLoading().pipe(take(1));
  }

  public loadMatchings(): void {
    this.matchingFacadeService.loadMatchings();
  }

  public loadPaymentInstancesByRefObjectId(refObjectId: number): void {
    const { PARTIALLY_MATCHED, MATCHED } = InfoUnitStatusString;
    this.paymentInstanceFacadeService.loadPaymentInstancesByRefObjectId(refObjectId, [
      MATCHED,
      PARTIALLY_MATCHED,
    ]);
  }

  public transactionsLoadByRefObjectBankAccountIds(bankAccountIds?: any): void {
    this.store.dispatch(
      EntityActions.TransactionsActions.TransactionsLoadByRefObjectBankAccountIds({
        bankAccountIds,
        status: TransactionStatus?.MATCHED,
        size: MAX_ELEMENTS_SIZE,
        page: 0,
      }),
    );
  }
}
