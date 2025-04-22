import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { AccountSheetParams, JournalEntryOrderBy } from './account-sheets.interface';
import { PageType } from '@app/shared/grapql/graphql-types';

export const defaultParams: Omit<AccountSheetParams, 'unitId' | 'accountNumber'> = {
  year: new Date().getFullYear(),
  month: 0,
  limit: 20,
  cursor: null,
  pageType: PageType.Next,
  orderBy: JournalEntryOrderBy.INVOICE_DATE,
  order: PageOrder.Ascending,
  //
  sortBy: JournalEntryOrderBy.INVOICE_DATE,
  sortDirection: PageOrder.Ascending,
  //
  taxType: null,
  minAmount: null,
  maxAmount: null,
  minTaxQuota: null,
  maxTaxQuota: null,
  credit: null,
  invoiceName: null,
};
