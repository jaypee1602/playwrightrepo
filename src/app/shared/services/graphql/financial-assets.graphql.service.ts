import { Injectable } from '@angular/core';
import { Apollo, MutationResult, QueryRef, TypedDocumentNode } from 'apollo-angular';
import { map, Observable } from 'rxjs';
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
  CREATE_FINANCIAL_ASSET_COMPANY,
  CREATE_FINANCIAL_ASSET_CRYPTO_CURRENCY,
  CREATE_FINANCIAL_ASSET_RETIREMENT_PROVISION,
  ASSET_NAME_UNIQUE,
} from '@app/shared/grapql/graphql-queries/financial-assets.query';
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
  CompanyFinancialAsset,
  CryptoCurrencyFinancialAsset,
  RetirementProvisionFinancialAsset,
  RealEstateFinancialAsset,
  CompanyFinancialAssetUpdateInput,
  CryptoCurrencyFinancialAssetUpdateInput,
  RealEstateFinancialAssetUpdateInput,
  RetirementProvisionFinancialAssetUpdateInput,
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

  public getFinancialAssets(params): Observable<FinancialAssetConnection> {
    return this.apollo
      .watchQuery<{
        financialAssets: FinancialAssetConnection;
      }>({
        useInitialLoading: true,
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: GET_FINANCIAL_ASSETS,
        variables: {
          searchInput: { ...params },
        },
      })
      .valueChanges.pipe(map((result) => result.data?.financialAssets));
  }

  public getFinancialAssetsDropDown(params: FinancialAssetSearchInput): Observable<FinancialAssetConnection> {
    return this.apollo
      .watchQuery<{
        financialAssets: FinancialAssetConnection;
      }>({
        useInitialLoading: true,
        errorPolicy: 'ignore',
        fetchPolicy: 'no-cache',
        query: GET_FINANCIAL_ASSETS,
        variables: {
          searchInput: { ...params },
        },
      })
      .valueChanges.pipe(map((result) => result.data?.financialAssets));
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

  public createRealEstateFinancialAsset(
    asset: RealEstateFinancialAsset,
  ): Observable<MutationResult<FinancialAssetCreateResponse<FinancialAssetTypeEnum.REAL_ESTATE>>> {
    return this.apollo.mutate<FinancialAssetCreateResponse<FinancialAssetTypeEnum.REAL_ESTATE>>({
      mutation: CREATE_FINANCIAL_ASSET_REAL_ESTATE,
      variables: { input: asset },
    });
  }

  public createCompanyFinancialAsset(
    asset: CompanyFinancialAsset,
  ): Observable<MutationResult<FinancialAssetCreateResponse<FinancialAssetTypeEnum.PRIVATE_EQUITY>>> {
    return this.apollo.mutate<FinancialAssetCreateResponse<FinancialAssetTypeEnum.PRIVATE_EQUITY>>({
      mutation: CREATE_FINANCIAL_ASSET_COMPANY,
      variables: { input: asset },
    });
  }

  public createCryptoCurrencyFinancialAsset(
    asset: CryptoCurrencyFinancialAsset,
  ): Observable<MutationResult<FinancialAssetCreateResponse<FinancialAssetTypeEnum.CRYPTO_CURRENCY>>> {
    return this.apollo.mutate<FinancialAssetCreateResponse<FinancialAssetTypeEnum.CRYPTO_CURRENCY>>({
      mutation: CREATE_FINANCIAL_ASSET_CRYPTO_CURRENCY,
      variables: { input: asset },
    });
  }

  public createRetirementProvisionFinancialAsset(
    asset: RetirementProvisionFinancialAsset,
  ): Observable<MutationResult<FinancialAssetCreateResponse<FinancialAssetTypeEnum.RETIREMENT_PROVISION>>> {
    return this.apollo.mutate<FinancialAssetCreateResponse<FinancialAssetTypeEnum.RETIREMENT_PROVISION>>({
      mutation: CREATE_FINANCIAL_ASSET_RETIREMENT_PROVISION,
      variables: { input: asset },
    });
  }

  public updateFinancialAsset(
    asset:
      | StandardFinancialAssetUpdateInput
      | InstitutionalFinancialAssetUpdateInput
      | RealEstateFinancialAssetUpdateInput
      | CompanyFinancialAssetUpdateInput
      | CryptoCurrencyFinancialAssetUpdateInput
      | RetirementProvisionFinancialAssetUpdateInput,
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

  public assetNameUnique(name: string): Observable<boolean> {
    return this.apollo
      .watchQuery<{
        financialAssetNameUnique: boolean;
      }>({
        query: ASSET_NAME_UNIQUE,
        fetchPolicy: 'no-cache',
        variables: { name },
      })
      .valueChanges.pipe(map((result) => result.data.financialAssetNameUnique));
  }

  public getAssetCategory(asset: FinancialAsset): AssetCategoryEnum {
    const validInstitutionalTypes = [
      FinancialAssetTypeEnum.INVESTMENT_ACCOUNT,
      FinancialAssetTypeEnum.BANK_ACCOUNT,
      FinancialAssetTypeEnum.LOAN,
    ];
    if (validInstitutionalTypes.includes(FinancialAssetTypeEnum[asset.type])) {
      return AssetCategoryEnum.INSTITUTIONAL;
    }
    if (FinancialAssetTypeEnum[asset.type] === FinancialAssetTypeEnum.CRYPTO_CURRENCY) {
      return AssetCategoryEnum.CRYPTO_CURRENCY;
    }
    if (FinancialAssetTypeEnum[asset.type] === FinancialAssetTypeEnum.RETIREMENT_PROVISION) {
      return AssetCategoryEnum.RETIREMENT_PROVISION;
    }
    if (FinancialAssetTypeEnum[asset.type] === FinancialAssetTypeEnum.PRIVATE_EQUITY) {
      return AssetCategoryEnum.PRIVATE_EQUITY;
    }
    if (FinancialAssetTypeEnum[asset.type] === FinancialAssetTypeEnum.REAL_ESTATE) {
      return AssetCategoryEnum.REAL_ESTATE;
    }
    return AssetCategoryEnum.STANDARD;
  }
}
