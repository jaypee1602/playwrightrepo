export interface Accounting {
  id?: string;
  partnerAccountingNumber?: string;
  dueDate: string;
  serviceType: string;
  serviceDateStart: string;
  serviceDateEnd: string;
  dateOfPayment: string;
  documentDate: any;
  bookingIds: number[];
  processingUserIds?: number[];

  [propName: string]: any;
}
