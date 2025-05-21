import { gql } from 'apollo-angular';

export const GET_SUSA = gql`
  query getSusa($unitId: ID!, $year: Int!) {
    susa(unitId: $unitId, year: $year) {
      unitId
      year
      accounts {
        accountNumber
        accountName
        values {
          month
          balance
        }
      }
    }
  }
`;

export const GET_PARTNER_ACCOUNTING = gql`
  query partnerAccounting($unitId: ID!, $year: Int!, $creditor: Boolean!) {
    partnerAccounting(unitId: $unitId, year: $year, creditor: $creditor) {
      unitId
      year
      accounts {
        accountNumber
        accountName
        values {
          month
          balance
        }
      }
    }
  }
`;

// Base fields for all levels
const CATEGORY_FIELDS = gql`
  fragment CategoryFields on BalanceSheetCategory {
    category {
      id
      name
      parentId
      position
    }
    months {
      month
      balance
    }
  }
`;

// Level 6 - Leaf level (no children)
export const CATEGORY_LEVEL_6 = gql`
  fragment CategoryLevel6 on BalanceSheetCategory {
    ...CategoryFields
  }
  ${CATEGORY_FIELDS}
`;

// Level 5
const CATEGORY_LEVEL_5 = gql`
  fragment CategoryLevel5 on BalanceSheetCategory {
    ...CategoryFields
    children {
      ...CategoryLevel6
    }
  }
  ${CATEGORY_FIELDS}
  ${CATEGORY_LEVEL_6}
`;

// Level 4
const CATEGORY_LEVEL_4 = gql`
  fragment CategoryLevel4 on BalanceSheetCategory {
    ...CategoryFields
    children {
      ...CategoryLevel5
    }
  }
  ${CATEGORY_FIELDS}
  ${CATEGORY_LEVEL_5}
`;

// Level 3
const CATEGORY_LEVEL_3 = gql`
  fragment CategoryLevel3 on BalanceSheetCategory {
    ...CategoryFields
    children {
      ...CategoryLevel4
    }
  }
  ${CATEGORY_FIELDS}
  ${CATEGORY_LEVEL_4}
`;

// Level 2
const CATEGORY_LEVEL_2 = gql`
  fragment CategoryLevel2 on BalanceSheetCategory {
    ...CategoryFields
    children {
      ...CategoryLevel3
    }
  }
  ${CATEGORY_FIELDS}
  ${CATEGORY_LEVEL_3}
`;

// Level 1
const CATEGORY_LEVEL_1 = gql`
  fragment CategoryLevel1 on BalanceSheetCategory {
    ...CategoryFields
    children {
      ...CategoryLevel2
    }
  }
  ${CATEGORY_FIELDS}
  ${CATEGORY_LEVEL_2}
`;

// Final query
export const BALANCE_SHEET = gql`
  query balanceSheet($unitId: ID!, $year: Int!) {
    balanceSheet(unitId: $unitId, year: $year) {
      categories {
        ...CategoryLevel1
      }
    }
  }
  ${CATEGORY_LEVEL_1}
`;

// Final query
export const PROFIT_AND_LOSS = gql`
  query profitAndLosses($unitId: ID!, $year: Int!) {
    profitAndLosses(unitId: $unitId, year: $year) {
      categories {
        ...CategoryLevel1
      }
    }
  }
  ${CATEGORY_LEVEL_1}
`;
