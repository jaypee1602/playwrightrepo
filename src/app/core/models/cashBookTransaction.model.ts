export interface CashBookTransaction {
  id?: number;
  uuid?: string;
  created?: string;
  updated?: string;
  amount?: number;
  valueDate?: string;
  bookingText?: string;
  userId?: number;
  cashBookId?: number;
}
