import { PageType } from '@app/shared/grapql/graphql-types';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { endOfYear, formatISO, startOfYear } from 'date-fns';
import { AccountSheetParams, JournalEntryOrderBy } from './account-sheets.interface';

export const defaultParams: Omit<AccountSheetParams, 'unitId' | 'accountNumber'> = {
  cursor: null,
  pageType: PageType.Next,
  //
  limit: 20,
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
  //
  minDocumentDate: formatISO(startOfYear(new Date()), { representation: 'date' }),
  maxDocumentDate: formatISO(endOfYear(new Date()), { representation: 'date' }),
  minServiceDate: null,
  maxServiceDate: null,
  minUstvaDate: null,
  maxUstvaDate: null,
};
