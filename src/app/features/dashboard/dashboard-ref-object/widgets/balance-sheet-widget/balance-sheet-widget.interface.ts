import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';

export interface BalanceSheetWidgetOptions {
  unitId: number;
}

export interface BalanceSheetWidgetData {
  netWorth: number;
  fixedAssets: number;
  receivables: number;
  cashAndBankBalance: number;
  longTermLiabilities: number;
  shortTermLiabilities: number;
}
