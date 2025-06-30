import { PaymentCounterpart } from '@app/shared/grapql/graphql-types/partner.type';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
import { PageContext } from '@app/shared/grapql/graphql-types/general.type.type';
import { PageInfo } from '@app/shared/grapql/graphql-types/graphql-paginator.type';

/**
 * @deprecated The method should not be used
 */
export interface BankTransaction {
  id: string;
  matchingId: string;
  accountId: string;
  counterpartId: string;
  categoryId: string;
  amount: number;
  valueDate: Date;
  bankBookingDate: Date;
  finApiBookingDate: Date;
  purpose: string;
  type: string;
  typeCodeZka: string;
  typeCodeSwift: string;
  sepaPurposeCode: string;
  primanota: string;
  isPotentialDuplicate: boolean;
  isAdjustingEntry: boolean;
  importDate: Date;
  endToEndReference: string;
  compensationAmount: number;
  originalAmount: number;
  differentCreditor: string;
  differentDebtor: string;
  isNew: boolean;
  status: BankTransactionStatus;

  account: BankAccountsType;

  counterpart: PaymentCounterpart;

  // frontend
  refObjectId$: number;
}

/**
 * @deprecated The method should not be used
 */
export interface BankTransactionConnection {
  edges: BankTransactionEdge[];
  pageInfo: PageInfo;
}

/**
 * @deprecated The method should not be used
 */
export interface BankTransactionEdge {
  node: BankTransaction;
  cursor: string;
}

/**
 * @deprecated The method should not be used
 */
export interface BankTransactionSearchInput {
  pageContext?: PageContext;
  orderBy?: BankTransactionOrderBy;
  accountId?: string;
  matchingId?: string;
  transactionAssignId?: string;
  unitId?: string;
  purpose?: string;
  counterpartName?: string;
  minValueDate?: string;
}

/**
 * @deprecated The method should not be used
 */
export enum BankTransactionOrderBy {
  ID = 'ID',
  AMOUNT = 'AMOUNT',
  VALUE_DATE = 'VALUE_DATE',
  BANK_BOOKING_DATE = 'BANK_BOOKING_DATE',
}

/**
 * @deprecated The method should not be used
 */
export enum BankTransactionStatus {
  SYNCHRONIZED = 'SYNCHRONIZED',
  PROPOSED_MATCHING = 'PROPOSED_MATCHING',
  MATCHED = 'MATCHED',
}

/**
 * @deprecated The method should not be used
 */
export interface TransactionQueryParams {
  tDirection?: string;
  tPurpose?: string;
  tActive?: string;
  tCounterpartName?: string;
  unitId?: string;
  accountId?: string;
  tCursor?: string;
  tPageType?: string;
  tAmount?: number;
  tMinAmount?: number;
  tMaxAmount?: number;
}
