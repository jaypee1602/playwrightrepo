import { Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { FINANCIAL_ASSETS } from '@app/shared/grapql/financial-assets.query';
import { Observable } from 'rxjs';
import { FinancialAssetConnection } from '@app/shared/grapql/graphql-types/financial-assets.type';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class FinancialAssetsGraphqlService {
  constructor(private apollo: Apollo) {}

  public getFinancialAssets(params): Observable<FinancialAssetConnection> {
    return this.apollo
      .watchQuery<{
        financialAssets: FinancialAssetConnection;
      }>({
        useInitialLoading: true,
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: FINANCIAL_ASSETS,
        variables: {
          searchInput: { ...params },
        },
      })
      .valueChanges.pipe(map((result) => result.data?.financialAssets));
  }
}
