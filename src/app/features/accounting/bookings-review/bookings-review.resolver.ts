import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { PartnerService } from '@app/shared/services/local';
import { RefObjectService } from '@app/shared/services/local/ref-object.service';
import { JournalEntryFacadeService, PaymentInstanceFacadeService } from '@app/shared/services/facade';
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
