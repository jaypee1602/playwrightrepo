import { PageContext } from '@app/shared/grapql/graphql-types/general.type.type';

enum SecuritiesOrderBy {
  ID,
  ACCOUNT_ID,
}

enum SecuritiesQuantityNominalType {
  UNIT,
  FAMT,
}

enum SecuritiesQuoteType {
  PERC,
  ACTU,
}

export enum BankAccountHistoryAggregationInterval {
  DAYS_10 = 'DAYS_10',
  MONTHS_1 = 'MONTHS_1',
  MONTHS_3 = 'MONTHS_3',
  MONTHS_6 = 'MONTHS_6',
  YEARS_1 = 'YEARS_1',
  YEARS_5 = 'YEARS_5',
}

export interface BankAccountHistoryAggregationInput {
  accountIds?: number[];
  interval?: BankAccountHistoryAggregationInterval;
}

export interface SecuritiesSearchInput {
  accountIds?: string[];
  orderBy?: SecuritiesOrderBy;
  pageContext?: PageContext;
}

export interface Securities {
  id: number;
  finapiId: number;
  accountId: number;
  name: string;
  isin: string;
  wkn: string;
  quote: string;
  quoteCurrency: string;
  quoteType: SecuritiesQuoteType;
  quoteDate: Date;
  quantityNominal: string;
  quantityNominalType: SecuritiesQuantityNominalType;
  marketValue: string;
  marketValueCurrency: string;
  entryQuote: string;
  entryQuoteCurrency: string;
  profitOrLossValue: string;
  profitOrLossPercentage: string;
}
