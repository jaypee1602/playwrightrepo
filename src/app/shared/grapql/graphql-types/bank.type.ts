export interface BankConnectionType {
  id: string;
  name?: string;
  updateStatus?: string;
  categorizationStatus?: string;
  bankId?: number;
  bank: BankType;
  bankAccounts: BankAccountsType[];
}

export interface BankType {
  id: string;
  name: string;
  bic: string;
  blz: string;
  location: string;
  city: string;
  popularity: string;
  isTestBank: boolean;
  icon: string;
}

export interface BankAccountsType {
  id: string;
  connectionId: string;
  unitId: string;
  type: string;
  iban: string;
  balance: number;
  overdraft: string;
  overdraftLimit: string;
  availableFunds: string;
  aliasName: string;
  externalId: string;
  status: string;
  name: string;
  currency: string;
  changes: BankAccountChanges;

  // frontend
  color: string;
  unitName: string;
  bank: BankType;
}
export interface BankAccountChanges {
  changesPercentage: number;
  changesValue: number;
  interval: string;
}

export interface SimpleBankConnection {
  id: string;
  iban: string;
  preferred: boolean;
  aliasName: string;
}
