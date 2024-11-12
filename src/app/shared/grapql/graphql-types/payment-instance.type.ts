import { PaymentInstance } from '@app/shared/models';
import { PageInfo } from '@app/shared/grapql/graphql-types/index';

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
