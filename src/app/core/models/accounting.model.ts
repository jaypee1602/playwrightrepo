export interface Accounting {
  partnerAccountingNumber: string;
  serviceType: string;
  serviceDateStart: string;
  serviceDateEnd: string;
  dateOfPayment: string;
  documentDate: string;
  preliminaryVatReturnDate: string;
  dueDate: string;
  bookingIds: number[];
  totalAmount: number;
  currency?: string;
}
