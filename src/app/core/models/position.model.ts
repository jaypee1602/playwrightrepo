export interface Position {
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
  account?: any;
  uuid?: string;
  created?: string;
  updated?: string;
  costCenter1: number;
  costCenter2: number;
  value: number;
}
