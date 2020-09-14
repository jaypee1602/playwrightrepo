import { PaymentAccount } from './paymentAccount.model';

export interface PaymentTransaction {
  partnerId?: number;
  counterpartName?: string;
  counterpartIban?: string;
  counterpartBic?: string;
  amount?: number;
  purpose?: string;
  sepaPurposeCode?: string;
  endToEndId?: string;
}

export interface Payment {
  id?: number;
  uuid?: string;
  created?: string;
  updated?: string;
  finApiId: number;
  finApiBankAccountId: number;
  finApiBankAccount?: PaymentAccount;
  type: 'MONEY_TRANSFER' | 'DIRECT_DEBIT';
  amount: number;
  orderCount: number;
  status: string;
  bankMessage: string,
  requestDate?: string;
  executionDate?: string;
  submitted?: boolean;
  bookings?: any[];
  payments?: PaymentTransaction[];
}

export interface CallbackData {
  webFormUri: string;
  callbackUuid: string;
}
