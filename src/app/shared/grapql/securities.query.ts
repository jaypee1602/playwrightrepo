import { gql } from 'apollo-angular';

export const SECURITIES = gql`
  query search($input: SecuritiesSearchInput) {
    securities(searchInput: $input) {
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
        }
      }
    }
  }
`;
export const BANK_ACCOUNT_HISTORY_CHART = gql`
  query BankAccountHistoryChartData($input: BankAccountHistoryAggregationInput!) {
    bankAccountHistoryChart(input: $input) {
      value
      date
      interval
    }
  }
`;
