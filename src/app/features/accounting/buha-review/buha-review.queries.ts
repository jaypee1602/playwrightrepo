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
