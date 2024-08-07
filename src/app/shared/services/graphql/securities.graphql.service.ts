import { Injectable } from '@angular/core';
import { Apollo, QueryRef } from 'apollo-angular';
import { BANK_ACCOUNT_HISTORY_CHART, SECURITIES } from '@app/shared/grapql/securities.query';
import {
  BankAccountHistoryAggregationInput,
  SecuritiesSearchInput,
} from '@app/shared/grapql/graphql-types/securities.type';

@Injectable({
  providedIn: 'root',
})
export class SecuritiesGraphqlService {
  private securitiesQueryRef: QueryRef<SecuritiesSearchInput>;

  private bankAccountHistoryAggregationInputQueryRef: QueryRef<BankAccountHistoryAggregationInput>;

  constructor(private apollo: Apollo) {}

  public getSecurities(params: SecuritiesSearchInput): QueryRef<SecuritiesSearchInput> {
    this.securitiesQueryRef = this.apollo.watchQuery<SecuritiesSearchInput>({
      useInitialLoading: true,
      errorPolicy: 'ignore',
      fetchPolicy: 'no-cache',
      query: SECURITIES,
      variables: {
        input: params,
      },
    });

    return this.securitiesQueryRef;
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
}
