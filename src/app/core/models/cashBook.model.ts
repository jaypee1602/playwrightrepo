import { PaymentAccountType } from './paymentAccount.model';

export interface CashBook {
  id: number;
  name: string;
  bookingAccountId: number;
  refObjectId: number;
  balance: number;
  currency: string;
  accountType: PaymentAccountType.CASH_BOOK;
}

export function generateMockCashBooks(): CashBook[] {
  return [
    {
      id: 2566,
      name: 'cashBook1',
      bookingAccountId: 1,
      refObjectId: 1,
      balance: 100,
      currency: 'EUR',
      accountType: PaymentAccountType.CASH_BOOK,
    },
    {
      id: 2567,
      name: 'cashBook2',
      bookingAccountId: 2,
      balance: 200,
      refObjectId: 2,
      currency: 'EUR',
      accountType: PaymentAccountType.CASH_BOOK,
    },
  ];
}

export function generateMockCashBook(): CashBook {
  return {
    id: 2568,
    name: 'cashBook3',
    bookingAccountId: 1,
    refObjectId: 1,
    balance: 100,
    currency: 'EUR',
    accountType: PaymentAccountType.CASH_BOOK,
  };
}
