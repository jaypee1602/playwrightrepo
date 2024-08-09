import { Injectable } from '@angular/core';
import { Apollo, QueryRef } from 'apollo-angular';
import { BANK_ACCOUNT_HISTORY_CHART, HISTORY_CHART, SECURITIES } from '@app/shared/grapql/securities.query';
import {
  BankAccountHistoryAggregationInput,
  SecuritiesNode,
  SecuritiesSearchInput,
} from '@app/shared/grapql/graphql-types/securities.type';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SecuritiesGraphqlService {
  private securitiesQueryRef: QueryRef<SecuritiesSearchInput>;

  private bankAccountHistoryAggregationInputQueryRef: QueryRef<BankAccountHistoryAggregationInput>;

  private securitiesHistoryAggregationInputQueryRef: QueryRef<BankAccountHistoryAggregationInput>;

  constructor(private apollo: Apollo) {}

  public getSecurities(params: SecuritiesSearchInput): Observable<SecuritiesNode[]> {
    return this.apollo
      .watchQuery<{
        securities: {
          edges: SecuritiesNode[];
        };
      }>({
        useInitialLoading: true,
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: SECURITIES,
        variables: {
          searchInput: params,
        },
      })
      .valueChanges.pipe(map((result) => result.data?.securities?.edges || []));
  }

  public bankAccountHistoryChart(
    params: BankAccountHistoryAggregationInput,
  ): QueryRef<BankAccountHistoryAggregationInput> {
    this.bankAccountHistoryAggregationInputQueryRef =
      this.apollo.watchQuery<BankAccountHistoryAggregationInput>({
        useInitialLoading: true,
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: BANK_ACCOUNT_HISTORY_CHART,
        variables: {
          input: params,
        },
      });

    return this.bankAccountHistoryAggregationInputQueryRef;
  }

  public securityHistoryChart(
    params: BankAccountHistoryAggregationInput,
  ): QueryRef<BankAccountHistoryAggregationInput> {
    this.securitiesHistoryAggregationInputQueryRef =
      this.apollo.watchQuery<BankAccountHistoryAggregationInput>({
        useInitialLoading: true,
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: HISTORY_CHART,
        variables: {
          input: params,
        },
      });

    return this.securitiesHistoryAggregationInputQueryRef;
  }
}
