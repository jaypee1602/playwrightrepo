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
  finApiId: number;
  finApiBankAccountId: number;
  finApiBankAccount?: PaymentAccount;
  type: 'MONEY_TRANSFER' | 'DIRECT_DEBIT';
  amount: number;
  orderCount: number;
  status: string;
  bankMessage: string;
  requestDate?: string;
  executionDate?: string;
  submitted?: boolean;
  payments?: PaymentTransaction[];
}

export interface CallbackData {
  webFormUri: string;
  callbackUuid: string;
}

export interface BankConnection {
  id: number;
  uuid: string;
  created: string;
  updated: string;
  finApiBank?: FinApiBank;
  accounts?: PaymentAccount[];
  finApiId?: number;
  name?: string;
  type?: string;
  updateStatus?: string;
  categorizationStatus?: string;
}

interface FinApiBank {
  id: number;
  uuid: string;
  created: string;
  updated: string;
  finApiId: number;
  bankName: string;
  bic: string;
  blz: string;
  location: string;
  city: string;
  popularity: number;
  testBank: boolean;
}
