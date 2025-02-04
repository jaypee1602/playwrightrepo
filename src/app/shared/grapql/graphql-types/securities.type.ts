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

export interface StockDataForSecurityInput {
  accountId: number;
  isin: string;
  interval: BankAccountHistoryAggregationInterval;
}

export interface StockDataForSecurity {
  security: Securities;
  metadata: StockDataForSecuritiesMetadata;
  values: [StockDataForSecuritiesValues];
}

export interface StockDataForSecuritiesValues {
  datetime: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  value: number;
}

export interface StockDataForSecuritiesMetadata {
  symbol?: string;
  interval?: BankAccountHistoryAggregationInterval;
  currency?: string;
  exchange?: string;
  priceGain?: number;
  priceGainPercentage?: number;
}
export interface DepotChartType {
  date: string;
  interval: BankAccountHistoryAggregationInterval;
  value: number;
  accountId: string;
}
export interface SecuritiesSearchInput {
  accountIds?: number[];
  orderBy?: SecuritiesOrderBy;
  interval?: BankAccountHistoryAggregationInterval;
  pageContext?: PageContext;
}

export interface SecuritiesNode {
  node: Securities;
}

export interface Securities {
  id: string;
  finapiId: string;
  accountId: string;
  name: string;
  isin: string;
  wkn: string;
  quote: number;
  quoteCurrency: string;
  quoteType: SecuritiesQuoteType;
  quoteDate: string;
  quantityNominal: number;
  quantityNominalType: SecuritiesQuantityNominalType;
  marketValue: number;
  marketValueCurrency: string;
  entryQuote: number;
  entryQuoteCurrency: string;
  profitOrLossValue: number;
  profitOrLossPercentage: number;
  changes: {
    changesValue: number;
    changesPercentage: number;
    interval: BankAccountHistoryAggregationInterval;
  };

  // frontend
  unitName: string;
  bankName: string;
}
