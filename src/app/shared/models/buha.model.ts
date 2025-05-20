import { TotalsDescriptor } from '@app/shared/models/refObject.model';

export enum BuhaAccountTypes {
  SUSA = 'susa',
  CREDITORS = 'creditors',
  DEBITORS = 'debitors',
  GUV = 'guv',
}

export interface SusaModel {
  unitId: string;
  year: number;
  accounts: SusaAccountModel[];
}

export interface SusaAccountModel {
  accountNumber: number;
  accountName: string;
  values: SusaAccountValueModel[];
}

export interface SusaAccountValueModel {
  month: number;
  balance: number;
}

export interface BalanceSheet extends TotalsDescriptor {
  unitId: string;
  year: number;
  categories: BalanceSheetCategory[];
}

export interface BalanceSheetCategory {
  category: BookingAccountCategory;
  months: BalanceSheetMonth[];
  children: BalanceSheetCategory[];
  displayName: string;
}

export interface BookingAccountCategory {
  id: string;
  name: string;
  parentId: string;
  position: number;
}

export interface BalanceSheetMonth {
  month: string;
  balance: number;
}
