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

export const GET_GENERAL_BOOKING_ACCOUNTS = gql`
  query generalBookingAccounts {
    generalBookingAccounts {
      id
      number
      name
      isBookable
    }
  }
`;
