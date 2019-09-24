import { BalanceSheetItem } from './balanceSheet.model';

export interface Account {
  id: number;
  accountNumber?: number;
  aliasName?: string;
  automatic?: boolean;
  balanceSheetItem: BalanceSheetItem;
  created: string;
  updated?: string;
  name: string;
  refObject: number;
  upvAccount?: boolean;
  upvAlias?: string;
  uuid?: string;
}
