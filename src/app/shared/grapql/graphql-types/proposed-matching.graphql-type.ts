import { PageContext, PageInfo } from './general.type.type';
import { PaymentInstanceGraphql } from './payment-instance.type';
import { BankTransaction } from './transaction.type';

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

export interface ProposedMatchingSearchInput {
  orderBy: ProposedMatchingOrderBy;
  pageContext: PageContext;
  unitId: string | number;
  rejected: boolean;
}

export enum ProposedMatchingOrderBy {
  ID,
  CONFIDENCE,
}

export interface ProposedMatchingConnection {
  edges: ProposedMatchingEdge[];
  pageInfo: PageInfo;
}

export interface ProposedMatchingEdge {
  node: ProposedMatching;
  cursor: string;
  completed?: boolean;
}
