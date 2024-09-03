import { gql } from 'apollo-angular';

export const SECURITIES = gql`
  query search($searchInput: SecuritiesSearchInput, $interval: BankAccountHistoryAggregationInterval) {
    securities(searchInput: $searchInput) {
      edges {
        node {
          id
          finapiId
          accountId
          name
          isin
          wkn
          quote
          quoteCurrency
          quoteType
          quoteDate
          quantityNominal
          quantityNominalType
          marketValue
          marketValueCurrency
          entryQuote
          entryQuoteCurrency
          profitOrLossValue
          profitOrLossPercentage
          changes(interval: $interval) {
            changesValue
            changesPercentage
            interval
          }
        }
      }
    }
  }
`;
export const HISTORY_CHART = gql`
  query getHistoryChart($input: SecuritiesHistoryAggregationInput!) {
    securitiesHistoryChart(input: $input) {
      value
      date
      interval
    }
  }
`;

export const BANK_ACCOUNT_HISTORY_CHART = gql`
  query BankAccountHistoryChartData($input: BankAccountHistoryAggregationInput!) {
    bankAccountHistoryChart(input: $input) {
      value
      date
      interval
      accountId
    }
  }
`;
