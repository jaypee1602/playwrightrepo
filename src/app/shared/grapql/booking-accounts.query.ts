import { gql } from 'apollo-angular';

export const GET_BOOKING_ACCOUNTS_FOR_UNIT = gql`
  query getAccountsForUnit($unitId: ID!) {
    bookingAccountsForUnit(unitId: $unitId) {
      id
      name
      number
      type
      categoryId
      position
      isBookable
      isAutomatic
      isCompatibleWithTxAssign
      compatibleTaxScenarios {
        possibleTaxTypes
        possibleVatTypes
      }
      accountGroupForEnterpriseUnit
      accountGroupForPersonUnit
      accountGroupForRealEstateUnit
    }
  }
`;
