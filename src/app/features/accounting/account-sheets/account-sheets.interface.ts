import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { PageChangedEvent } from '@teal-ui';

export enum AccountingSheetHeadDateType {
  'INVOICE_DATE' = 'INVOICE_DATE',
  'SERVICE_DATE' = 'SERVICE_DATE',
  'USTVA_DATE' = 'USTVA_DATE',
  'AMOUNT' = 'AMOUNT',
  'TAX_TYPE' = 'TAX_TYPE',
  'TAX_QUOTE' = 'TAX_QUOTE',
  'CREDIT_SIDE' = 'CREDIT_SIDE',
}

export enum JournalEntryOrderBy {
  'USTVA_DATE' = 'USTVA_DATE',
  'SERVICE_DATE' = 'SERVICE_DATE',
  'INVOICE_DATE' = 'INVOICE_DATE',
  'AMOUNT' = 'AMOUNT',
  'TAX_TYPE' = 'TAX_TYPE',
  'TAX_QUOTE' = 'TAX_QUOTE',
  'CREDIT_SIDE' = 'CREDIT_SIDE',
}

export type AccountSheetParams = {
  unitId: number;
  accountNumber: number;
  limit: number;
  //
  filterBy: JournalEntryOrderBy;
  //
  sortBy: JournalEntryOrderBy;
  sortDirection: PageOrder;
  //
  taxType?: string[] | null;
  minAmount?: number | null;
  maxAmount?: number | null;
  minTaxQuota?: number | null;
  maxTaxQuota?: number | null;
  credit?: boolean | null;
  invoiceName?: string | null;
  //
  minDocumentDate?: string | null;
  maxDocumentDate?: string | null;
  minServiceDate?: string | null;
  maxServiceDate?: string | null;
  minUstvaDate?: string | null;
  maxUstvaDate?: string | null;
} & PageChangedEvent;

export type AccountSheetFetchParams = {
  unitId: number;
  accountNumber: number;
  limit: number;
  //
  sortBy: JournalEntryOrderBy;
  sortDirection: PageOrder;
  //
  taxType?: string[] | null;
  minAmount?: number | null;
  maxAmount?: number | null;
  minTaxQuota?: number | null;
  maxTaxQuota?: number | null;
  credit?: boolean | null;
  invoiceName?: string | null;
  //
  minDocumentDate?: Date | null;
  maxDocumentDate?: Date | null;
  minServiceDate?: Date | null;
  maxServiceDate?: Date | null;
  minUstvaDate?: Date | null;
  maxUstvaDate?: Date | null;
} & PageChangedEvent;

export type AccountSheetSummaryParams = Pick<AccountSheetParams, 'unitId' | 'accountNumber' | 'filterBy'> & {
  journalEntryPositionIds: string[];
  minDocumentDate?: string | null;
  maxDocumentDate?: string | null;
  minServiceDate?: string | null;
  maxServiceDate?: string | null;
  minUstvaDate?: string | null;
  maxUstvaDate?: string | null;
};

export type AccountSheetSummaryFetchParams = Pick<
  AccountSheetParams,
  'unitId' | 'accountNumber' | 'filterBy'
> & {
  journalEntryPositionIds: string[];
  year: number;
  month: number;
};

export interface AccountSheetSummary {
  openingBalance: number;
  total: number;
  credit: number;
  debit: number;
}

export interface AccountItem {
  // value: number;
  number: number;
  name: string;
  label: string;
}

export interface YearsParams {
  field: JournalEntryOrderBy;
  unitId: number;
  status: string[];
}

export interface MonthsParams {
  field: JournalEntryOrderBy;
  unitId: number;
  status: string[];
  year: number;
}
