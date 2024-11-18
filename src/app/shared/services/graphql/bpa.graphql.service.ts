import { Injectable } from '@angular/core';
import { GET_BPA } from '@app/shared/grapql/graphql-queries/bpa.query';
import { BpaGraphqlResponse, BpaMonths } from '@app/shared/models/bpa.model';
import { Apollo } from 'apollo-angular';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BpaGraphqlService {
  constructor(private apollo: Apollo) {}

  getBpa(unitId: number | string, year: number | string): Observable<BpaMonths[]> {
    return this.apollo
      .watchQuery<{ getBusinessPerformanceAnalysis: BpaGraphqlResponse }>({
        query: GET_BPA,
        fetchPolicy: 'no-cache',
        variables: {
          unitId,
          year,
        },
      })
      .valueChanges.pipe(map((result) => result.data.getBusinessPerformanceAnalysis.months));
  }
}
