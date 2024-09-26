import { gql, TypedDocumentNode } from 'apollo-angular';
import { FinancialAsset, FinancialAssetTypeEnum } from '../models';
import {
  FinancialAssetArchiveInput,
  FinancialAssetArchiveResponse,
  FinancialAssetConnection,
  FinancialAssetCreateResponse,
  FinancialAssetSearchInput,
  FinancialAssetUpdateResponse,
  InstitutionalFinancialAsset,
  InstitutionalFinancialAssetUpdateInput,
  StandardFinancialAsset,
  StandardFinancialAssetUpdateInput,
} from './graphql-types/financial-assets.graphql-type';

export const GET_FINANCIAL_ASSETS: TypedDocumentNode<
  { financialAssets: FinancialAssetConnection },
  { searchInput: FinancialAssetSearchInput }
> = gql`
  query financialAssets($searchInput: FinancialAssetSearchInput!) {
    financialAssets(searchInput: $searchInput) {
      edges {
        cursor
        node {
          id
          type
          name
          notes
          costCenter1Id
          unitId
          imageId
          archived

          marketValue
          acquisitionValue
          acquisitionDate
          location

          yearOfConstruction
          surfaceArea
          numberOfResidentialUnits

          wallet
          tokenAmount
          tokenValue

          provider
          maturityBenefit
          repurchaseValue

          shares

          totalCost

          imageUrl
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;

export const GET_FINANCIAL_ASSET: TypedDocumentNode<{ financialAsset: FinancialAsset }, { id: number }> = gql`
  query financialAsset($id: ID!) {
    financialAsset(id: $id) {
      id
      type
      name
      notes
      costCenter1Id
      unitId
      imageId
      archived

      marketValue
      acquisitionValue
      acquisitionDate
      location

      yearOfConstruction
      surfaceArea
      numberOfResidentialUnits

      wallet
      tokenAmount
      tokenValue

      provider
      maturityBenefit
      repurchaseValue

      shares

      totalCost

      imageUrl
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_VEHICLE: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum>,
  { input: StandardFinancialAsset }
> = gql`
  mutation createFinancialAssetVehicle($input: FinancialAssetVehicleCreateInput!) {
    createFinancialAssetVehicle(input: $input) {
      id
      type
      name
      notes
      costCenter1Id
      unitId
      imageId
      archived

      marketValue
      acquisitionValue
      acquisitionDate
      location

      yearOfConstruction
      surfaceArea
      numberOfResidentialUnits

      wallet
      tokenAmount
      tokenValue

      provider
      maturityBenefit
      repurchaseValue

      shares

      totalCost

      imageUrl
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_YACHT: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum>,
  { input: StandardFinancialAsset }
> = gql`
  mutation createFinancialAssetYacht($input: FinancialAssetYachtCreateInput!) {
    createFinancialAssetYacht(input: $input) {
      id
      type
      name
      notes
      costCenter1Id
      unitId
      imageId
      archived

      marketValue
      acquisitionValue
      acquisitionDate
      location

      yearOfConstruction
      surfaceArea
      numberOfResidentialUnits

      wallet
      tokenAmount
      tokenValue

      provider
      maturityBenefit
      repurchaseValue

      shares

      totalCost

      imageUrl
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_JEWELRY: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum>,
  { input: StandardFinancialAsset }
> = gql`
  mutation createFinancialAssetJewelry($input: FinancialAssetJewelryCreateInput!) {
    createFinancialAssetJewelry(input: $input) {
      id
      type
      name
      notes
      costCenter1Id
      unitId
      imageId
      archived

      marketValue
      acquisitionValue
      acquisitionDate
      location

      yearOfConstruction
      surfaceArea
      numberOfResidentialUnits

      wallet
      tokenAmount
      tokenValue

      provider
      maturityBenefit
      repurchaseValue

      shares

      totalCost

      imageUrl
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_ARTWORK: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum>,
  { input: StandardFinancialAsset }
> = gql`
  mutation createFinancialAssetArtwork($input: FinancialAssetArtworkCreateInput!) {
    createFinancialAssetArtwork(input: $input) {
      id
      type
      name
      notes
      costCenter1Id
      unitId
      imageId
      archived

      marketValue
      acquisitionValue
      acquisitionDate
      location

      yearOfConstruction
      surfaceArea
      numberOfResidentialUnits

      wallet
      tokenAmount
      tokenValue

      provider
      maturityBenefit
      repurchaseValue

      shares

      totalCost

      imageUrl
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_PRECIOUS_METAL: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum>,
  { input: StandardFinancialAsset }
> = gql`
  mutation createFinancialAssetPreciousMetal($input: FinancialAssetPreciousMetalCreateInput!) {
    createFinancialAssetPreciousMetal(input: $input) {
      id
      type
      name
      notes
      costCenter1Id
      unitId
      imageId
      archived

      marketValue
      acquisitionValue
      acquisitionDate
      location

      yearOfConstruction
      surfaceArea
      numberOfResidentialUnits

      wallet
      tokenAmount
      tokenValue

      provider
      maturityBenefit
      repurchaseValue

      shares

      totalCost

      imageUrl
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_REAL_ESTATE: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum>,
  { input: StandardFinancialAsset }
> = gql`
  mutation createFinancialAssetRealEstate($input: FinancialAssetRealEstateCreateInput!) {
    createFinancialAssetRealEstate(input: $input) {
      id
      type
      name
      notes
      costCenter1Id
      unitId
      imageId
      archived

      marketValue
      acquisitionValue
      acquisitionDate
      location

      yearOfConstruction
      surfaceArea
      numberOfResidentialUnits

      wallet
      tokenAmount
      tokenValue

      provider
      maturityBenefit
      repurchaseValue

      shares

      totalCost

      imageUrl
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_CRYPTO_CURRENCY = gql`
  mutation createFinancialAssetCryptoCurrency($input: FinancialAssetCryptoCurrencyCreateInput!) {
    createFinancialAssetCryptoCurrency(input: $input) {
      id
      unitId
      name
      acquisitionValue
      acquisitionDate
      notes
      wallet
      tokenAmount
      tokenValue
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_RETIREMENT_PROVISION = gql`
  mutation createFinancialAssetRetirementProvision($input: FinancialAssetRetirementProvisionCreateInput!) {
    createFinancialAssetRetirementProvision(input: $input) {
      id
      unitId
      name
      acquisitionValue
      acquisitionDate
      notes
      maturityBenefit
      repurchaseValue
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_COMPANY = gql`
  mutation createFinancialAssetCompany($input: FinancialAssetCompanyCreateInput!) {
    createFinancialAssetCompany(input: $input) {
      id
      unitId
      name
      marketValue
      acquisitionValue
      acquisitionDate
      location
      notes
      shares
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_LOAN: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum>,
  { input: InstitutionalFinancialAsset }
> = gql`
  mutation createFinancialAssetLoan($input: FinancialAssetLoanCreateInput!) {
    createFinancialAssetLoan(input: $input) {
      id
      type
      name
      notes
      costCenter1Id
      unitId
      imageId
      archived

      marketValue
      acquisitionValue
      acquisitionDate
      location

      yearOfConstruction
      surfaceArea
      numberOfResidentialUnits

      wallet
      tokenAmount
      tokenValue

      provider
      maturityBenefit
      repurchaseValue

      shares

      totalCost

      imageUrl
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_BANK_ACCOUNT: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum>,
  { input: InstitutionalFinancialAsset }
> = gql`
  mutation createFinancialAssetBankAccount($input: FinancialAssetBankAccountCreateInput!) {
    createFinancialAssetBankAccount(input: $input) {
      id
      type
      name
      notes
      costCenter1Id
      unitId
      imageId
      archived

      marketValue
      acquisitionValue
      acquisitionDate
      location

      yearOfConstruction
      surfaceArea
      numberOfResidentialUnits

      wallet
      tokenAmount
      tokenValue

      provider
      maturityBenefit
      repurchaseValue

      shares

      totalCost

      imageUrl
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_INVESTMENT_ACCOUNT: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum>,
  { input: InstitutionalFinancialAsset }
> = gql`
  mutation createFinancialAssetInvestmentAccount($input: FinancialAssetInvestmentAccountCreateInput!) {
    createFinancialAssetInvestmentAccount(input: $input) {
      id
      type
      name
      notes
      costCenter1Id
      unitId
      imageId
      archived

      marketValue
      acquisitionValue
      acquisitionDate
      location

      yearOfConstruction
      surfaceArea
      numberOfResidentialUnits

      wallet
      tokenAmount
      tokenValue

      provider
      maturityBenefit
      repurchaseValue

      shares

      totalCost

      imageUrl
    }
  }
`;
export const CREATE_FINANCIAL_ASSET_OTHER: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum>,
  { input: StandardFinancialAsset }
> = gql`
  mutation createFinancialAssetOther($input: FinancialAssetOtherCreateInput!) {
    createFinancialAssetOther(input: $input) {
      id
      type
      name
      notes
      costCenter1Id
      unitId
      imageId
      archived

      marketValue
      acquisitionValue
      acquisitionDate
      location

      yearOfConstruction
      surfaceArea
      numberOfResidentialUnits

      wallet
      tokenAmount
      tokenValue

      provider
      maturityBenefit
      repurchaseValue

      shares

      totalCost

      imageUrl
    }
  }
`;

export const UPDATE_FINANCIAL_ASSET: TypedDocumentNode<
  FinancialAssetUpdateResponse,
  { input: StandardFinancialAssetUpdateInput | InstitutionalFinancialAssetUpdateInput }
> = gql`
  mutation updateFinancialAsset($input: FinancialAssetUpdateInput!) {
    updateFinancialAsset(input: $input) {
      id
      unitId
      name
      imageId
      type
      marketValue
      acquisitionValue
      acquisitionDate
      location
      notes
    }
  }
`;

export const ARCHIVE_FINANCIAL_ASSET: TypedDocumentNode<
  FinancialAssetArchiveResponse,
  { input: FinancialAssetArchiveInput }
> = gql`
  mutation archiveFinancialAsset($input: FinancialAssetArchiveInput!) {
    archiveFinancialAsset(input: $input) {
      id
    }
  }
`;
