import { gql } from 'apollo-angular';

export const FINANCIAL_ASSETS = gql`
  query searchFinancialAsset($searchInput: FinancialAssetSearchInput) {
    financialAssets(searchInput: $searchInput) {
      edges {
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
        }
      }
    }
  }
`;
