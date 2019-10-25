export interface PaymentAccount {
  id: number;
  uuid: string;
  created: string;
  updated: string;
  accountType: string;
  workspaceId: number;
  refObjectId: number;
  finApiId: number;
  name: string;
  accountNumber: string;
  subNumber: string;
  iban: string;
  currency: string;
  type: string;
  balance: number;
  overdraft: number;
  overdraftLimit: number;
  availableFunds: number;
  new: boolean;
  bic?: number;
}
