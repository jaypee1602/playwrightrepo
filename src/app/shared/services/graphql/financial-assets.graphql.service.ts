import { Injectable } from '@angular/core';
import { Apollo, MutationResult, QueryRef, TypedDocumentNode } from 'apollo-angular';
import { catchError, map, Observable, of } from 'rxjs';
import {
  GET_FINANCIAL_ASSETS,
  GET_FINANCIAL_ASSET,
  CREATE_FINANCIAL_ASSET_VEHICLE,
  CREATE_FINANCIAL_ASSET_YACHT,
  CREATE_FINANCIAL_ASSET_REAL_ESTATE,
  CREATE_FINANCIAL_ASSET_PRECIOUS_METAL,
  CREATE_FINANCIAL_ASSET_ARTWORK,
  CREATE_FINANCIAL_ASSET_JEWELRY,
  CREATE_FINANCIAL_ASSET_OTHER,
  UPDATE_FINANCIAL_ASSET,
  ARCHIVE_FINANCIAL_ASSET,
  CREATE_FINANCIAL_ASSET_INVESTMENT_ACCOUNT,
  CREATE_FINANCIAL_ASSET_LOAN,
  CREATE_FINANCIAL_ASSET_BANK_ACCOUNT,
} from '@app/shared/grapql/financial-assets.query';
import { FinancialAssetTypeEnum } from '@app/shared/models';
import {
  FinancialAssetConnection,
  FinancialAssetSearchInput,
  StandardFinancialAsset,
  FinancialAssetCreateResponse,
  FinancialAssetUpdateResponse,
  FinancialAssetArchiveInput,
  FinancialAssetArchiveResponse,
  InstitutionalFinancialAsset,
  FinancialAsset,
  StandardFinancialAssetUpdateInput,
  InstitutionalFinancialAssetUpdateInput,
  AssetCategoryEnum,
} from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';

@Injectable({
  providedIn: 'root',
})
export class FinancialAssetsGraphqlService {
  constructor(private apollo: Apollo) {}

  public getFinancialAssetsQueryRef(
    searchInput: FinancialAssetSearchInput,
  ): QueryRef<{ financialAssets: FinancialAssetConnection }> {
    return this.apollo.watchQuery<{
      financialAssets: FinancialAssetConnection;
    }>({
      useInitialLoading: true,
      errorPolicy: 'ignore',
      fetchPolicy: 'no-cache',
      query: GET_FINANCIAL_ASSETS,
      variables: { searchInput },
    });
  }

  public getFinancialAssets(searchInput: FinancialAssetSearchInput): Observable<FinancialAssetConnection> {
    return this.apollo
      .watchQuery<{
        financialAssets: FinancialAssetConnection;
      }>({
        useInitialLoading: true,
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: GET_FINANCIAL_ASSETS,
        variables: { searchInput },
      })
      .valueChanges.pipe(
        map((res) => res.data.financialAssets),
        catchError((error) => {
          console.error(error);
          return of({ edges: [] } as FinancialAssetConnection);
        }),
      );
  }

  public createStandardFinancialAsset<T extends FinancialAssetTypeEnum>(
    asset: StandardFinancialAsset,
    assetTypeEnum: T,
  ): Observable<MutationResult<FinancialAssetCreateResponse<T>>> {
    let mutation: TypedDocumentNode<FinancialAssetCreateResponse<T>, { input: StandardFinancialAsset }>;

    switch (assetTypeEnum) {
      case FinancialAssetTypeEnum.VEHICLE:
        mutation = CREATE_FINANCIAL_ASSET_VEHICLE;
        break;
      case FinancialAssetTypeEnum.YACHT:
        mutation = CREATE_FINANCIAL_ASSET_YACHT;
        break;
      case FinancialAssetTypeEnum.JEWELRY:
        mutation = CREATE_FINANCIAL_ASSET_JEWELRY;
        break;
      case FinancialAssetTypeEnum.ARTWORK:
        mutation = CREATE_FINANCIAL_ASSET_ARTWORK;
        break;
      case FinancialAssetTypeEnum.PRECIOUS_METAL:
        mutation = CREATE_FINANCIAL_ASSET_PRECIOUS_METAL;
        break;
      case FinancialAssetTypeEnum.REAL_ESTATE:
        mutation = CREATE_FINANCIAL_ASSET_REAL_ESTATE;
        break;
      case FinancialAssetTypeEnum.OTHER:
        mutation = CREATE_FINANCIAL_ASSET_OTHER;
        break;
      default:
        throw new Error('Invalid asset type');
    }

    return this.apollo.mutate<FinancialAssetCreateResponse<T>>({
      mutation,
      variables: { input: asset },
    });
  }

  public createInstitutionalFinancialAsset<T extends FinancialAssetTypeEnum>(
    asset: InstitutionalFinancialAsset,
    assetTypeEnum: T,
  ): Observable<MutationResult<FinancialAssetCreateResponse<T>>> {
    let mutation: TypedDocumentNode<FinancialAssetCreateResponse<T>, { input: InstitutionalFinancialAsset }>;

    switch (assetTypeEnum) {
      case FinancialAssetTypeEnum.INVESTMENT_ACCOUNT:
        mutation = CREATE_FINANCIAL_ASSET_INVESTMENT_ACCOUNT;
        break;
      case FinancialAssetTypeEnum.LOAN:
        mutation = CREATE_FINANCIAL_ASSET_LOAN;
        break;
      case FinancialAssetTypeEnum.BANK_ACCOUNT:
        mutation = CREATE_FINANCIAL_ASSET_BANK_ACCOUNT;
        break;
      default:
        throw new Error('Invalid asset type');
    }
    return this.apollo.mutate<FinancialAssetCreateResponse<T>>({
      mutation,
      variables: { input: asset },
    });
  }

  public updateFinancialAsset(
    asset: StandardFinancialAssetUpdateInput | InstitutionalFinancialAssetUpdateInput,
  ): Observable<MutationResult<FinancialAssetUpdateResponse>> {
    return this.apollo.mutate<FinancialAssetUpdateResponse>({
      mutation: UPDATE_FINANCIAL_ASSET,
      variables: { input: asset },
    });
  }

  public getFinancialAsset(id: number): QueryRef<{ financialAsset: FinancialAsset }> {
    return this.apollo.watchQuery<{ financialAsset: FinancialAsset }>({
      query: GET_FINANCIAL_ASSET,
      variables: { id },
    });
  }

  public archiveFinancialAsset(
    input: FinancialAssetArchiveInput,
  ): Observable<MutationResult<FinancialAssetArchiveResponse>> {
    return this.apollo.mutate<FinancialAssetArchiveResponse>({
      mutation: ARCHIVE_FINANCIAL_ASSET,
      variables: { input },
    });
  }

  public getAssetCategory(asset: FinancialAsset): AssetCategoryEnum {
    const validTypes = [
      FinancialAssetTypeEnum.INVESTMENT_ACCOUNT,
      FinancialAssetTypeEnum.BANK_ACCOUNT,
      FinancialAssetTypeEnum.LOAN,
    ];
    if (validTypes.includes(FinancialAssetTypeEnum[asset.type])) {
      return AssetCategoryEnum.INSTITUTIONAL;
    }
    return AssetCategoryEnum.STANDARD;
  }
}
