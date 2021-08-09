import { components } from './openapi';

type FinApiBankAccountDTO = components['schemas']['FinApiBankAccountDTO'];

export interface BankAccount extends FinApiBankAccountDTO {
  accountType?: PaymentAccountType.BANK_ACCOUNT;
}

export enum PaymentAccountType {
  BANK_ACCOUNT = 'BANK_ACCOUNT',
  CASH_BOOK = 'CASH_BOOK',
}

export enum AccountType {
  BANK_ACCOUNT = 'BANK_ACCOUNT',
  CASH_BOOK = 'CASH_BOOK',
  GENERAL = 'GENERAL',
  CREDITOR = 'CREDITOR',
  DEBTOR = 'DEBTOR',
  REF_OBJECT = 'REF_OBJECT',
}

export enum PaymentAccountStatus {
  ACTIVATED = 'ACTIVATED',
  IMPORTED = 'IMPORTED',
}

export interface PaymentAccountObj {
  type: PaymentAccountType;
  id: number;
}

export interface CreatePaymentData {
  informationUnitId: number;
  simpleBankAccountId: number;
  recipient: string;
  purpose: string;
}

export function generateMockPaymentAccounts(): BankAccount[] {
  return [
    {
      id: 1,
      name: 'Testaccount',
      finApiId: 1,
      accountNumber: '1',
      iban: 'DE89370400440532013000',
      bic: 'asdf',
      currency: 'EUR',
      type: 'Checking',
      balance: 99.99,
      overdraft: 99.99,
      overdraftLimit: 99.99,
      availableFunds: 99.99,
      new: true,
      refObjectId: 12,
      accountType: PaymentAccountType.BANK_ACCOUNT,
    },
    {
      id: 1536,
      name: 'Testaccount2',
      finApiId: 1,
      accountNumber: '12345678',
      iban: 'DE89370400440532013000',
      bic: 'asdf',
      currency: 'EUR',
      type: 'Checking',
      balance: 91.99,
      overdraft: 92.99,
      overdraftLimit: 93.99,
      availableFunds: 94.99,
      new: true,
      refObjectId: 1532,
      accountType: PaymentAccountType.BANK_ACCOUNT,
    },
  ];
}

export function generateMockPaymentAccount(): BankAccount {
  return {
    id: 1536,
    name: 'Testaccount2',
    finApiId: 1,
    accountNumber: '12345678',
    iban: 'DE89370400440532013000',
    bic: 'asdf',
    currency: 'EUR',
    type: 'Checking',
    balance: 91.99,
    overdraft: 92.99,
    overdraftLimit: 93.99,
    availableFunds: 94.99,
    new: true,
    refObjectId: 1532,
    accountType: PaymentAccountType.BANK_ACCOUNT,
  };
}
