import { InfoUnitStatusString } from '@app/core/models';

export const LESS_PRE_ASCERTAINED_HAS_PARTNER_ID = 'LESS_PRE_ASCERTAINED_HAS_PARTNER_ID';
export const LESS_PAID_STATUS_ID = 'LESS_PAID_STATUS_ID';

export const STATUSES_LIST = [
  { id: LESS_PRE_ASCERTAINED_HAS_PARTNER_ID, name: 'status_00' },
  { id: InfoUnitStatusString.PRE_ASCERTAINED_HAS_PARTNER, name: 'status_01' },
  { id: InfoUnitStatusString.ASCERTAINED, name: 'status_02' },
  { id: LESS_PAID_STATUS_ID, name: 'status_03' },
  { id: InfoUnitStatusString.PAID, name: 'status_04' },
];

export enum TaskStatus {
  preAscertainment = 'preAscertainment',
  ascertainment = 'ascertainment',
  toBeApproved = 'toBeApproved',
}

export enum JournalEntryTag {
  notApproved = 'notApproved',
  approved = 'approved',
  toBeReviewed = 'toBeReviewed',
  manual = 'manual',
  imported = 'imported',
  reviewed = 'reviewed',
  exported = 'exported',
}

export enum PaymentStatus {
  paymentTo = 'PAYMENT_APPROVED',
  paymentIn = 'IN_PAYMENT',
  paymentFailed = 'PAYMENT_FAILED',
}

export const JOURNAL_ENTRY_I18N_TAG = {
  [JournalEntryTag.notApproved]: 'journalEntry.status.notApproved',
  [JournalEntryTag.approved]: 'journalEntry.status.approved',
  [JournalEntryTag.toBeReviewed]: 'journalEntry.status.toBeReviewed',
  [JournalEntryTag.manual]: 'journalEntry.status.manual',
  [JournalEntryTag.imported]: 'journalEntry.status.imported',
  [JournalEntryTag.reviewed]: 'journalEntry.status.reviewed',
  [JournalEntryTag.exported]: 'journalEntry.status.exported',
};

export const JOURNAL_ENTRY_CLASS = {
  [JournalEntryTag.notApproved]: 'not-approved',
  [JournalEntryTag.approved]: 'approved',
  [JournalEntryTag.toBeReviewed]: 'to-be-reviewed',
  [JournalEntryTag.manual]: 'manual',
  [JournalEntryTag.imported]: 'imported',
  [JournalEntryTag.reviewed]: 'reviewed',
  [JournalEntryTag.exported]: 'exported',
};
