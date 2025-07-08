/**
 * @deprecated the method should not be used
 */
export interface BankConnectionType {
  id: string;
  name?: string;
  updateStatus?: string;
  categorizationStatus?: string;
  bankId?: number;
  bank: BankType;
  bankAccounts: BankAccountsType[];
}

/**
 * @deprecated the method should not be used
 */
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

/**
 * @deprecated the method should not be used
 */
export interface BankAccountsType {
  id: string;
  connectionId: string;
  unitId: string;
  type: string;
  accountNumber: string;
  subAccountNumber: string;
  iban: string;
  balance: number;
  overdraft: string;
  overdraftLimit: string;
  availableFunds: string;
  externalId: string;
  status: string;
  name: string;
  aliasName: string;
  currency: string;
  inUse: boolean;
  changes: BankAccountChanges;

  // frontend
  color: string;
  unitName: string;
  bank: BankType;
}
/**
 * @deprecated the method should not be used
 */
export interface BankAccountChanges {
  changesPercentage: number;
  changesValue: number;
  interval: string;
}

/**
 * @deprecated the method should not be used
 */
export interface SimpleBankConnection {
  id: string;
  iban: string;
  preferred: boolean;
  aliasName: string;
}
