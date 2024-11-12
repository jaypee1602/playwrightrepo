import { Injectable } from '@angular/core';
import { Apollo, QueryRef } from 'apollo-angular';
import { MatchingConnection } from '@app/shared/grapql/graphql-types';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { MATCHING_MONTHS, MATCHINGS } from '@app/shared/grapql/graphql-queries/matching.query';

@Injectable({
  providedIn: 'root',
})
export class MatchingGraphqlService {
  private matchingQueryRef: QueryRef<{ matchings: MatchingConnection }>;

  constructor(private apollo: Apollo) {}

  public getMatching(params): QueryRef<{ matchings: MatchingConnection }> {
    this.matchingQueryRef = this.apollo.watchQuery<{
      matchings: MatchingConnection;
    }>({
      useInitialLoading: true,
      errorPolicy: 'ignore',
      fetchPolicy: 'no-cache',
      query: MATCHINGS,
      variables: {
        input: {
          ...params,
        },
      },
    });

    return this.matchingQueryRef;
  }

  getMatchingMonths(unitId: string): Observable<string[]> {
    return this.apollo
      .watchQuery<{ matchingMonths: string[] }>({
        query: MATCHING_MONTHS,
        fetchPolicy: 'no-cache',
        variables: {
          unitId,
        },
      })
      .valueChanges.pipe(map((result) => result.data.matchingMonths || []));
  }
}
