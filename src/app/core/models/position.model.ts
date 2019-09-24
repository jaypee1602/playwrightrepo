export interface Position {
  account: number;
  amount: number;
  serviceDateStart: string;
  serviceDateEnd?: string;
  bookingDate?: string;
  bookingNote1?: string;
  bookingNote2?: string;
  costCenterId1?: number;
  costCenterId2?: number;
  credit?: boolean;
  id?: number;
}
