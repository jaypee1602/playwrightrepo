import { gql } from 'apollo-angular';

export const GET_BPA = gql`
  query getBusinessPerformanceAnalysis($unitId: ID!, $year: Int!) {
    getBusinessPerformanceAnalysis(unitId: $unitId, year: $year) {
      months {
        year
        month
        categories {
          keyFigure
          type
          name
          amount
          accountDetails {
            account
            amount
          }
        }
      }
    }
  }
`;
