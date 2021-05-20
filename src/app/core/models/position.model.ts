export interface Position {
  id?: number;
  uuid?: string;
  created?: string;
  updated?: string;
  credit?: boolean;
  bookingAccountId?: any;
  amount: number;
  bookingNote1?: string;
  bookingNote2?: string;
  value?: number;
  shouldApplyTaxQuota?: boolean;
}
