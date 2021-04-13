import { PaymentTransaction } from './payment.model';

export interface PaymentExecuted {
  finApiId: number;
  finApiBankAccountId: number;
  type: string;
  amount: number;
  orderCount: number;
  status: string;
  bankMessage: string;
  requestDate: string;
  executionDate: string;
  submitted: boolean;
  payments: PaymentTransaction[];
}
