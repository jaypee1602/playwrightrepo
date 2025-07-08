import { PageContext, PageInfo } from './general.type.type';
import { PaymentInstanceGraphql } from './payment-instance.type';
import { BankTransaction } from './transaction.type';

/**
 * @deprecated The method should not be used
 */
export interface ProposedMatching {
  id: string;
  unitId: string;
  confidence: number;
  paymentInstanceIds: string[];
  bankTransactionIds: string[];
  rejected: boolean;

  // # This is a separate resolver and costly to fetch
  paymentInstances: PaymentInstanceGraphql[];
  // # This is a separate resolver and costly to fetch
  bankTransactions: BankTransaction[];

  completed?: boolean;
}

/**
 * @deprecated The method should not be used
 */
export interface ProposedMatchingSearchInput {
  orderBy: string;
  pageContext: PageContext;
  unitId: string | number;
  rejected: boolean;
}

/**
 * @deprecated The method should not be used
 */
export enum ProposedMatchingOrderBy {
  ID,
  CONFIDENCE,
}

/**
 * @deprecated The method should not be used
 */
export interface ProposedMatchingConnection {
  edges: ProposedMatchingEdge[];
  pageInfo: PageInfo;
}

/**
 * @deprecated The method should not be used
 */
export interface ProposedMatchingEdge {
  node: ProposedMatching;
  cursor: string;
  completed?: boolean;
}
