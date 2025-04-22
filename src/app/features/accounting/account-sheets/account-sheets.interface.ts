import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { PageChangedEvent } from '@teal-ui';

export enum AccountingSheetHeadDateType {
  "INVOICE_DATE" = "INVOICE_DATE",
  "SERVICE_DATE" = "SERVICE_DATE",
  "USTVA_DATE" = "USTVA_DATE",
  "AMOUNT" = "AMOUNT",
  "TAX_TYPE" = "TAX_TYPE",
  "TAX_QUOTE" = "TAX_QUOTE",
  "CREDIT_SIDE" = "CREDIT_SIDE",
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
  year: number;
  month: number;
  limit: number;
  orderBy: JournalEntryOrderBy;
  order: PageOrder;
  // 
  sortBy: JournalEntryOrderBy,
  sortDirection: PageOrder,
  //
  taxType?: string[] | null;
  minAmount?: number | null;
  maxAmount?: number | null;
  minTaxQuota?: number | null;
  maxTaxQuota?: number | null;
  credit?: boolean | null;
  invoiceName?: string | null;
} & PageChangedEvent;

export type AccountSheetSummeryParams = Pick<
  AccountSheetParams,
  'unitId' | 'accountNumber' | 'orderBy' | 'year' | 'month'
> & {
  journalEntryPositionIds: string[];
};

export interface AccountSheetSummery {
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
