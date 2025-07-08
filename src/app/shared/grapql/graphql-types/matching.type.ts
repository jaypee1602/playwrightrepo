import { PageInfo } from '@app/shared/grapql/graphql-types/general.type.type';
import { JournalEntry, PaymentInstance } from '@app/shared/models';
import { BankTransaction } from '@app/shared/grapql/graphql-types/transaction.type';

/**
 * @deprecated The method should not be used
 */
export interface MatchingConnection {
  edges: MatchingEdge[];
  pageInfo: PageInfo;
}

/**
 * @deprecated The method should not be used
 */
export interface MatchingEdge {
  node: Matching;
  cursor: string;
}

enum MatchingStatus {
  CREATED = 'CREATED',
  PARTIAL = 'PARTIAL',
  COMPLETE = 'COMPLETE',
}

enum MatchingDifferenceAction {
  PARTIAL_PAYMENT = 'PARTIAL_PAYMENT',
  SKONTO = 'SKONTO',
  DEFECTIVE_PERFORMANCE = 'DEFECTIVE_PERFORMANCE',
}

/**
 * @deprecated The method should not be used
 */
export interface Matching {
  id: string;
  status: MatchingStatus;
  differenceAction: MatchingDifferenceAction;
  correctedDifference: string;
  paymentInstances: PaymentInstance[];

  transactions: BankTransaction[];
  journalEntries: JournalEntry[];
}
