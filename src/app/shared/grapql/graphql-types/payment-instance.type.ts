import { PaymentInstance } from '@app/shared/models';
import {
  DocumentCategory,
  DocumentInterface,
  PageChangeEmit,
  PageInfo,
} from '@app/shared/grapql/graphql-types';
import { PageContext } from '@app/shared/grapql/graphql-types/general.type.type';
import { Sort } from '@angular/material/sort';

export interface PaymentInstanceGraphql {
  id?: string;
  dueDate?: Date;
  statusNote?: string;
  validatedByUserId?: string;
  validatedDate?: Date;
  approvedByUserId?: string;
  approvedDate?: Date;
  reviewedByUserId?: string;
  reviewed?: boolean;
  paid?: boolean;
  currency?: string;

  financialAccounting?: PaymentInstanceFinancialAccounting;
  type?: PaymentInstanceType;
  status?: PaymentInstanceStatus;
  documentId?: string;
  document?: DocumentInterface;
}

export interface GroupedPaymentInstance {
  date: string;
  sortProperty?: string;
  sortDirection?: string;
  paymentInstances: PaymentInstanceGraphql[];
  pageInfo: PageInfo;
  sortData: Sort;
  pageEmit?: PageChangeEmit;
  historyCursor?: string[];
}

export interface PaymentInstanceFinancialAccounting {
  totalDueAmount: number;
  matchedAmount: number;
  unmatchedAmount: number;
}

export interface PaymentInstanceEdge {
  node: PaymentInstance;
  cursor: string;
}

export interface PaymentInstanceConnection {
  edges: PaymentInstanceEdge[];
  pageInfo: PageInfo;
}

// TODO:: delete later
export interface PaymentInstanceConnectionNew {
  edges: PaymentInstanceEdgeNew[];
  pageInfo: PageInfo;
}

export interface CreatePaymentInstanceInput {
  documentId: string;
  unitId?: string;
  amount?: number;
  credit?: boolean;
  dueDate?: string;
}

export interface UpdatePaymentInstanceInput {
  id: string;
  amount: number;
  credit: boolean;
  dueDate: string;
}

export interface PaymentInstanceEdgeNew {
  node: PaymentInstanceGraphql;
  cursor: string;
}

export enum PaymentInstanceStatus {
  CREATED = 'CREATED',
  SERVICE_VALIDATED = 'SERVICE_VALIDATED',
  PAYMENT_APPROVED = 'PAYMENT_APPROVED',
  IN_PAYMENT = 'IN_PAYMENT',
  PAYMENT_FAILED = 'PAYMENT_FAILED',
  PAID = 'PAID',
  PARTIALLY_MATCHED = 'PARTIALLY_MATCHED',
  MATCHED = 'MATCHED',
}

export interface PaymentInstanceSearchInput {
  minStatus?: PaymentInstanceStatus;
  maxStatus?: PaymentInstanceStatus;
  status?: PaymentInstanceStatus;
  type?: PaymentInstanceType;
  category?: DocumentCategory[];
  partnerId?: string[];
  dueDate?: string;
  minDueDate: Date;
  unitId?: string;
  documentId?: string;
  orderBy?: PaymentInstanceOrderBy;
  pageContext?: PageContext;
}

export enum PaymentInstanceType {
  REGULAR = 'REGULAR',
  SCHEDULED = 'SCHEDULED',
}

export enum PaymentInstanceOrderBy {
  ID = 'ID',
  STATUS = 'STATUS',
  TYPE = 'TYPE',
  PARTNER = 'PARTNER',
  DOCUMENT_ID = 'DOCUMENT_ID',
  DUE_DATE = 'DUE_DATE',
  AMOUNT = 'AMOUNT',
}
