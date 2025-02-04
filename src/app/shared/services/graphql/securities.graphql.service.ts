import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import {
  BANK_ACCOUNT_HISTORY_CHART,
  HISTORY_CHART,
  HISTORY_CHART2,
  SECURITIES,
} from '@app/shared/grapql/graphql-queries/securities.query';
import {
  BankAccountHistoryAggregationInput,
  DepotChartType,
  SecuritiesNode,
  SecuritiesSearchInput,
  StockDataForSecurity,
  StockDataForSecurityInput,
} from '@app/shared/grapql/graphql-types/securities.type';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SecuritiesGraphqlService {
  constructor(private apollo: Apollo) {}

  public getSecurities(params: SecuritiesSearchInput, interval): Observable<SecuritiesNode[]> {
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
          interval,
        },
      })
      .valueChanges.pipe(map((result) => result.data?.securities?.edges || []));
  }

  public bankAccountHistoryChart(params: BankAccountHistoryAggregationInput): Observable<DepotChartType[]> {
    return this.apollo
      .watchQuery<{
        bankAccountHistoryChart: DepotChartType[];
      }>({
        useInitialLoading: true,
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: BANK_ACCOUNT_HISTORY_CHART,
        variables: {
          input: params,
        },
      })
      .valueChanges.pipe(map((result) => result.data?.bankAccountHistoryChart || []));
  }

  public securityHistoryChart(params: BankAccountHistoryAggregationInput): Observable<DepotChartType[]> {
    return this.apollo
      .watchQuery<{
        securitiesHistoryChart: DepotChartType[];
      }>({
        useInitialLoading: true,
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: HISTORY_CHART,
        variables: {
          input: params,
        },
      })
      .valueChanges.pipe(map((result) => result.data?.securitiesHistoryChart || []));
  }

  public stockDataForSecurities(params: StockDataForSecurityInput): Observable<StockDataForSecurity> {
    return this.apollo
      .watchQuery<{
        stockDataForSecurities: StockDataForSecurity;
      }>({
        useInitialLoading: true,
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: HISTORY_CHART2,
        variables: {
          input: params,
        },
      })
      .valueChanges.pipe(map((result) => result.data?.stockDataForSecurities));
  }
}
