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
