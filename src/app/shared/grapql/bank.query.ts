import { gql } from 'apollo-angular';

export const BANK_CONNECTIONS = gql`
  query bankConnections {
    bankConnections {
      id
      name
      updateStatus
      categorizationStatus
      bankId
      bank {
        id
        name
        bic
        blz
        location
        city
        popularity
        isTestBank
        icon
      }
      bankAccounts {
        id
        connectionId
        unitId
        type
        iban
        balance
        overdraft
        overdraftLimit
        availableFunds
        externalId
        status
        name
        currency
      }
    }
  }
`;
