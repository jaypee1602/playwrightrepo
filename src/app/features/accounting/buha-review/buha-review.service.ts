import { Injectable } from '@angular/core';
import { BpaGraphqlResponse, BpaMonths } from '@app/shared/models/bpa.model';
import { Apollo } from 'apollo-angular';
import { map, Observable } from 'rxjs';
import { GET_SUSA } from '@app/features/accounting/buha-review/buha-review.queries';
import { SusaModel } from '@app/shared/models/buha.model';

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
}
