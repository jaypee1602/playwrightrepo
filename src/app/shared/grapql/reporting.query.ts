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

export const WEALTH_REPORT = gql`
  query wealthReport($input: ID!) {
    wealthReport(id: $input) {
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
  }
`;

export const WEALTH_REPORT_URL = gql`
  query wealthReportUrl($input: ID!) {
    wealthReportUrl(id: $input)
  }
`;

export const CREATE_WEALTH_REPORT_MUTATION = gql`
  mutation createWealthReport($input: WealthReportCreateInput!) {
    createWealthReport(input: $input) {
      id
      name
      multipleUnits
      unitIds
      accountIds
      assetIds
      completed
    }
  }
`;

export const UPDATE_WEALTH_REPORT_MUTATION = gql`
  mutation updateWealthReport($input: WealthReportUpdateInput!) {
    updateWealthReport(input: $input) {
      id
      name
      multipleUnits
      unitIds
      accountIds
      assetIds
      completed
    }
  }
`;

export const DELETE_WEALTH_REPORT_MUTATION = gql`
  mutation deleteWealthReport($input: ID!) {
    deleteWealthReport(id: $input) {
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
  }
`;
