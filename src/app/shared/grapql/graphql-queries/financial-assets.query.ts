import { gql, TypedDocumentNode } from 'apollo-angular';
import { FinancialAsset, FinancialAssetTypeEnum } from '../../models';
import {
  CompanyFinancialAsset,
  CompanyFinancialAssetUpdateInput,
  CryptoCurrencyFinancialAsset,
  CryptoCurrencyFinancialAssetUpdateInput,
  FinancialAssetArchiveInput,
  FinancialAssetArchiveResponse,
  FinancialAssetConnection,
  FinancialAssetCreateResponse,
  FinancialAssetSearchInput,
  FinancialAssetUpdateResponse,
  InstitutionalFinancialAsset,
  InstitutionalFinancialAssetUpdateInput,
  RealEstateFinancialAsset,
  RealEstateFinancialAssetUpdateInput,
  RetirementProvisionFinancialAsset,
  RetirementProvisionFinancialAssetUpdateInput,
  StandardFinancialAsset,
  StandardFinancialAssetUpdateInput,
} from '../graphql-types/financial-assets.graphql-type';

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
          originalMortgageAmount
          currentLoanBalance
          freeMortgageLien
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
  { input: RealEstateFinancialAsset }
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
      originalMortgageAmount
      currentLoanBalance
      freeMortgageLien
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

export const CREATE_FINANCIAL_ASSET_COMPANY: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum.PRIVATE_EQUITY>,
  { input: CompanyFinancialAsset }
> = gql`
  mutation createFinancialAssetPrivateEquity($input: FinancialAssetPrivateEquityCreateInput!) {
    createFinancialAssetPrivateEquity(input: $input) {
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

      shares
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_CRYPTO_CURRENCY: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum.CRYPTO_CURRENCY>,
  { input: CryptoCurrencyFinancialAsset }
> = gql`
  mutation createFinancialAssetCryptoCurrency($input: FinancialAssetCryptoCurrencyCreateInput!) {
    createFinancialAssetCryptoCurrency(input: $input) {
      id
      type
      name
      notes
      costCenter1Id
      unitId
      imageId
      archived

      acquisitionValue
      acquisitionDate

      wallet
      tokenAmount
      tokenValue
    }
  }
`;

export const CREATE_FINANCIAL_ASSET_RETIREMENT_PROVISION: TypedDocumentNode<
  FinancialAssetCreateResponse<FinancialAssetTypeEnum.RETIREMENT_PROVISION>,
  { input: RetirementProvisionFinancialAsset }
> = gql`
  mutation createFinancialAssetRetirementProvision($input: FinancialAssetRetirementProvisionCreateInput!) {
    createFinancialAssetRetirementProvision(input: $input) {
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

      provider
      maturityBenefit
      repurchaseValue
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
  {
    input:
      | StandardFinancialAssetUpdateInput
      | InstitutionalFinancialAssetUpdateInput
      | RealEstateFinancialAssetUpdateInput
      | CompanyFinancialAssetUpdateInput
      | CryptoCurrencyFinancialAssetUpdateInput
      | RetirementProvisionFinancialAssetUpdateInput;
  }
> = gql`
  mutation updateFinancialAsset($input: FinancialAssetUpdateInput!) {
    updateFinancialAsset(input: $input) {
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
      originalMortgageAmount
      currentLoanBalance
      freeMortgageLien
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

export const ASSET_NAME_UNIQUE = gql`
  query financialAssetNameUnique($name: String!) {
    financialAssetNameUnique(name: $name)
  }
`;
