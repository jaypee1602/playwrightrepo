import { PaymentCounterpart } from '@app/shared/grapql/graphql-types/partner.type';

export interface BankTransaction {
  id: string;
  finApiId: string;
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

  counterpart: PaymentCounterpart;
}

interface BankTransactionStatus {
  SYNCHRONIZED: 'SYNCHRONIZED';
  PROPOSED_MATCHING: 'PROPOSED_MATCHING';
  MATCHED: 'MATCHED';
}
