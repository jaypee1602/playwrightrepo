export interface Accounting {
  partnerAccountingNumber: string;
  dueDate: string;
  serviceType: string;
  serviceDateStart: string;
  serviceDateEnd: string;
  dateOfPayment: string;
  documentDate: string;
  preliminaryVatReturnDate: string;
  bookingIds: number[];
  totalAmount: number;

  [propName: string]: any;
}
