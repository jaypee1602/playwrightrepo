import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { PartnerService } from '@app/core/services';
import { RefObjectService } from '@app/core/services/ref-object.service';
import { JournalEntryFacadeService } from '@app/shared/services/journal-entry/journal-entry-facade.service';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { forkJoin, Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class BookingsReviewResolver implements Resolve<boolean> {
  constructor(
    private partnerService: PartnerService,
    private refObjectService: RefObjectService,
    private journalEntryFacadeService: JournalEntryFacadeService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public resolve(): Observable<boolean> {
    const refObjectId = this.refObjectService.getLastStoredRefObjectId();
    this.partnerService.loadPartners();
    this.journalEntryFacadeService.loadJournalEntries({});
    this.paymentInstanceFacadeService.loadPaymentInstancesByRefObjectId(refObjectId);
    return forkJoin([
      this.paymentInstanceFacadeService.isPaymentInstancesLoading().pipe(take(1)),
      this.journalEntryFacadeService.isJournalEntriesLoading().pipe(take(1)),
    ]).pipe(map((values) => values.every((value) => value)));
  }
}
