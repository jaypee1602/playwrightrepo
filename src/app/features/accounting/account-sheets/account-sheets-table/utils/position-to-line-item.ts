import { LineItem } from '../account-sheets-table.component';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type JournalEntry = any;

export const positionToLineItem = (entry: JournalEntry, index: number): LineItem => {
  return {
    index,
    type: entry.type,
    entryId: entry.journalEntry.id,
    id: entry.id,
    status: entry.journalEntry?.status,
    amount: entry.amount,
    taxType: entry.journalEntry?.taxType,
    taxDeductionQuota: entry.journalEntry?.taxDeductionQuota,
    vatType: entry.journalEntry?.vatType,
    contraAccount: entry.journalEntry?.contraAccount?.number,
    title: entry.journalEntry?.contraAccount?.name,
    invoiceNumber: entry.journalEntry?.paymentInstance?.document?.invoiceNumber,
    documentDate: entry.journalEntry?.documentDate,
    serviceDate: {
      start: entry.journalEntry?.serviceDateStart,
      end:
        entry.journalEntry?.serviceDateStart !== entry.journalEntry?.serviceDateEnd
          ? entry.journalEntry?.serviceDateEnd
          : false,
    },
    preliminaryVatReturnDate: entry.journalEntry?.preliminaryVatReturnDate,
    costCenter1Id: entry.journalEntry?.costCenter1Id,
    costCenter2Id: entry.journalEntry?.costCenter2Id,
  };
};
