export interface BankConnectionType {
  id: number;
  name?: string;
  updateStatus?: string;
  categorizationStatus?: string;
  bankId?: number;
  bank: BankType;
  bankAccounts: BankAccountType;
}
export interface BankAccountType {
  id: number;
  connectionId: string;
  unitId: number;
  type: string;
  iban: string;
  balance: string;
  overdraft: number;
  overdraftLimit: number;
  availableFunds: number;
  aliasName: string;
  externalId: string;
  status: string;
  name: string;
  currency: number;

  // frontend
  bank: BankType;
}

export interface BankType {
  id: string;
  name: string;
  bic: string;
  blz: string;
  location: string;
  city: string;
  popularity: string;
  isTestBank: string;
  icon: string;
}
