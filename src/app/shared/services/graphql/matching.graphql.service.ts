import { Injectable } from '@angular/core';
import { Apollo, QueryRef } from 'apollo-angular';
import { MatchingConnection } from '@app/shared/grapql/graphql-types';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  DOCUMENT_ASSIGN,
  MATCHING_MONTHS,
  MATCHINGS,
} from '@app/shared/grapql/graphql-queries/matching.query';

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

  public getDocumentAssign(params): QueryRef<{ matchings: MatchingConnection }> {
    this.matchingQueryRef = this.apollo.watchQuery<{
      matchings: MatchingConnection;
    }>({
      useInitialLoading: true,
      errorPolicy: 'ignore',
      fetchPolicy: 'no-cache',
      query: DOCUMENT_ASSIGN,
      variables: {
        input: {
          ...params,
        },
      },
    });

    return this.matchingQueryRef;
  }

  refetchMatching() {
    return this.matchingQueryRef.refetch();
  }

  getMatchingMonths(unitId: string, withoutTransactions = false): Observable<string[]> {
    return this.apollo
      .watchQuery<{ matchingMonths: string[] }>({
        query: MATCHING_MONTHS,
        fetchPolicy: 'no-cache',
        variables: {
          unitId,
          withoutTransactions,
        },
      })
      .valueChanges.pipe(map((result) => result.data.matchingMonths || []));
  }
}
