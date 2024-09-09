import { gql } from 'apollo-angular';

export const WEALTH_REPORTS = gql`
  query wealthReports($searchInput: WealthReportSearchInput) {
    wealthReports(searchInput: $searchInput) {
      edges {
        node {
          id
          createdAt
          updatedAt
          uuid
          name
          multipleUnits
          createdByUserId
          completed
          unitIds
          accountIds
          assetIds
        }
        cursor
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
