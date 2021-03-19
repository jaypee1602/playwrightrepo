import { JournalEntry } from './journalEntry.model';

export interface PaymentSchedule {
  id?: number;
  executionDateTime: string;
  journalEntries: JournalEntry[];
}
