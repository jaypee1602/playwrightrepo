import { Injectable } from '@angular/core';
import { GET_PARTNER_ACCOUNTING, GET_SUSA } from '@app/features/accounting/buha-review/buha-review.queries';
import { SusaModel } from '@app/shared/models/buha.model';
import { Apollo } from 'apollo-angular';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BuhaReviewService {
  constructor(private apollo: Apollo) {}

  getSusa(unitId: number | string, year: number | string): Observable<SusaModel> {
    return this.apollo
      .watchQuery<{ susa: SusaModel }>({
        query: GET_SUSA,
        fetchPolicy: 'no-cache',
        variables: {
          unitId,
          year,
        },
      })
      .valueChanges.pipe(map((result) => result.data.susa));
  }

  getPartnerAccounting(
    unitId: number | string,
    year: number | string,
    creditor: boolean,
  ): Observable<SusaModel> {
    return this.apollo
      .watchQuery<{ partnerAccounting: SusaModel }>({
        query: GET_PARTNER_ACCOUNTING,
        fetchPolicy: 'no-cache',
        variables: {
          unitId,
          year,
          creditor,
        },
      })
      .valueChanges.pipe(map((result) => result.data.partnerAccounting));
  }
}
