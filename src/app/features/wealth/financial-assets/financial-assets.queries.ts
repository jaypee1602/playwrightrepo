import { DocumentCategory } from '@app/shared/grapql/graphql-types';
import {
  FinancialAssetSearchInput,
  PageContext,
} from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import { gql, TypedDocumentNode } from 'apollo-angular';
import {
  FinancialAssetCreateItem,
  FinancialAssetCreateResponse,
  FinancialAssetItem,
  FinancialAssetOverviewItems,
  FinancialAssetUpdateData,
} from './financial-assets.interface';

export const financialAssetsQuery: TypedDocumentNode<
  { financialAssets: FinancialAssetOverviewItems },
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
          unitId

          imageUrl

          marketValue
          acquisitionValue
          acquisitionDate
          originalMortgageAmount
          currentLoanBalance
          # freeMortgageLien
          location

          wallet
          tokenAmount
          tokenValue

          provider
          maturityBenefit
          repurchaseValue

          shares

          totalCost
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

export const financialAssetQuery: TypedDocumentNode<
  { financialAsset: FinancialAssetItem },
  {
    id: number;
    documentsInput: {
      category: DocumentCategory;
      pageContext: PageContext;
    };
  }
> = gql`
  query financialAsset($id: ID!, $documentsInput: DocumentSearchInput) {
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
      originalMortgageAmount
      currentLoanBalance
      # freeMortgageLien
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

      documents(searchInput: $documentsInput) {
        edges {
          node {
            id
            fileMeta {
              id
              name
              contentType
              fileKey
              location
            }
          }
        }
      }
    }
  }
`;

export const financialAssetNameCheckQuery = gql`
  query financialAssetNameUnique($name: String!) {
    financialAssetNameUnique(name: $name)
  }
`;

export const createFinancialAssetVehicleMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  {
    input: Pick<
      FinancialAssetCreateItem,
      'name' | 'unitId' | 'notes' | 'marketValue' | 'acquisitionValue' | 'acquisitionDate' | 'location'
    >;
  }
> = gql`
  mutation createFinancialAssetVehicle($input: FinancialAssetVehicleCreateInput!) {
    createFinancialAssetVehicle(input: $input) {
      id
    }
  }
`;

export const createFinancialAssetYachtMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  {
    input: Pick<
      FinancialAssetCreateItem,
      'name' | 'unitId' | 'notes' | 'marketValue' | 'acquisitionValue' | 'acquisitionDate' | 'location'
    >;
  }
> = gql`
  mutation createFinancialAssetYacht($input: FinancialAssetYachtCreateInput!) {
    createFinancialAssetYacht(input: $input) {
      id
    }
  }
`;

export const createFinancialAssetJewelryMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  {
    input: Pick<
      FinancialAssetCreateItem,
      'name' | 'unitId' | 'notes' | 'marketValue' | 'acquisitionValue' | 'acquisitionDate' | 'location'
    >;
  }
> = gql`
  mutation createFinancialAssetJewelry($input: FinancialAssetJewelryCreateInput!) {
    createFinancialAssetJewelry(input: $input) {
      id
    }
  }
`;

export const createFinancialAssetArtworkMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  {
    input: Pick<
      FinancialAssetCreateItem,
      'name' | 'unitId' | 'notes' | 'marketValue' | 'acquisitionValue' | 'acquisitionDate' | 'location'
    >;
  }
> = gql`
  mutation createFinancialAssetArtwork($input: FinancialAssetArtworkCreateInput!) {
    createFinancialAssetArtwork(input: $input) {
      id
    }
  }
`;

export const createFinancialAssetPreciousMetalMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  {
    input: Pick<
      FinancialAssetCreateItem,
      'name' | 'unitId' | 'notes' | 'marketValue' | 'acquisitionValue' | 'acquisitionDate' | 'location'
    >;
  }
> = gql`
  mutation createFinancialAssetPreciousMetal($input: FinancialAssetPreciousMetalCreateInput!) {
    createFinancialAssetPreciousMetal(input: $input) {
      id
    }
  }
`;

export const createFinancialAssetLoanMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  { input: Pick<FinancialAssetCreateItem, 'name' | 'unitId' | 'notes' | 'marketValue' | 'provider'> }
> = gql`
  mutation createFinancialAssetLoan($input: FinancialAssetLoanCreateInput!) {
    createFinancialAssetLoan(input: $input) {
      id
    }
  }
`;

export const createFinancialAssetBankAccountMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  { input: Pick<FinancialAssetCreateItem, 'name' | 'unitId' | 'notes' | 'marketValue' | 'provider'> }
> = gql`
  mutation createFinancialAssetBankAccount($input: FinancialAssetBankAccountCreateInput!) {
    createFinancialAssetBankAccount(input: $input) {
      id
    }
  }
`;

export const createFinancialAssetInvestmentAccountMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  {
    input: Pick<
      FinancialAssetCreateItem,
      'name' | 'unitId' | 'notes' | 'marketValue' | 'acquisitionValue' | 'provider'
    >;
  }
> = gql`
  mutation createFinancialAssetInvestmentAccount($input: FinancialAssetInvestmentAccountCreateInput!) {
    createFinancialAssetInvestmentAccount(input: $input) {
      id
    }
  }
`;

export const createFinancialAssetCryptoCurrencyMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  {
    input: Pick<
      FinancialAssetCreateItem,
      | 'name'
      | 'unitId'
      | 'notes'
      | 'acquisitionValue'
      | 'acquisitionDate'
      | 'wallet'
      | 'tokenAmount'
      | 'tokenValue'
    >;
  }
> = gql`
  mutation createFinancialAssetCryptoCurrency($input: FinancialAssetCryptoCurrencyCreateInput!) {
    createFinancialAssetCryptoCurrency(input: $input) {
      id
    }
  }
`;

export const createFinancialAssetRealEstateMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  {
    input: Pick<
      FinancialAssetCreateItem,
      | 'name'
      | 'unitId'
      | 'notes'
      | 'marketValue'
      | 'acquisitionValue'
      | 'acquisitionDate'
      | 'location'
      | 'yearOfConstruction'
      | 'surfaceArea'
      | 'numberOfResidentialUnits'
      | 'originalMortgageAmount'
      | 'currentLoanBalance'
    >;
  }
> = gql`
  mutation createFinancialAssetRealEstate($input: FinancialAssetRealEstateCreateInput!) {
    createFinancialAssetRealEstate(input: $input) {
      id
    }
  }
`;

export const createFinancialAssetPrivateEquityMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  {
    input: Pick<
      FinancialAssetCreateItem,
      | 'name'
      | 'unitId'
      | 'notes'
      | 'marketValue'
      | 'acquisitionValue'
      | 'acquisitionDate'
      | 'location'
      | 'shares'
    >;
  }
> = gql`
  mutation createFinancialAssetPrivateEquity($input: FinancialAssetPrivateEquityCreateInput!) {
    createFinancialAssetPrivateEquity(input: $input) {
      id
    }
  }
`;

export const createFinancialAssetRetirementProvisionMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  {
    input: Pick<
      FinancialAssetCreateItem,
      | 'name'
      | 'unitId'
      | 'notes'
      | 'marketValue'
      | 'acquisitionValue'
      | 'acquisitionDate'
      | 'provider'
      | 'maturityBenefit'
      | 'repurchaseValue'
    >;
  }
> = gql`
  mutation createFinancialAssetRetirementProvision($input: FinancialAssetRetirementProvisionCreateInput!) {
    createFinancialAssetRetirementProvision(input: $input) {
      id
    }
  }
`;

export const createFinancialAssetOtherMutation: TypedDocumentNode<
  FinancialAssetCreateResponse,
  {
    input: Pick<
      FinancialAssetCreateItem,
      'name' | 'unitId' | 'notes' | 'marketValue' | 'acquisitionValue' | 'acquisitionDate' | 'location'
    >;
  }
> = gql`
  mutation createFinancialAssetOther($input: FinancialAssetOtherCreateInput!) {
    createFinancialAssetOther(input: $input) {
      id
    }
  }
`;

export const updateFinancialAssetMutation: TypedDocumentNode<
  { updateFinancialAsset: FinancialAssetItem },
  { input: FinancialAssetUpdateData }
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

export const archiveFinancialAssetMutation: TypedDocumentNode<
  { archiveFinancialAsset: FinancialAssetItem },
  { input: { id: number } }
> = gql`
  mutation archiveFinancialAsset($input: FinancialAssetArchiveInput!) {
    archiveFinancialAsset(input: $input) {
      id
    }
  }
`;
