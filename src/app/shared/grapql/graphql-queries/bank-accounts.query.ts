import { gql } from 'apollo-angular';

export const BANK_ACCOUNTS = gql`
  query bankConnections($interval: BankAccountHistoryAggregationInterval) {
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
        aliasName
        accountNumber
        subAccountNumber
        inUse
        externalId
        status
        name
        currency
        changes(interval: $interval) {
          changesValue
          changesPercentage
          interval
        }
        updatedAt
      }
    }
  }
`;
