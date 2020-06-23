import {JournalEntry} from './journalEntry.model';

export interface PaymentSchedule {
  executionDateTime: string;
  journalEntries: JournalEntry[];
}
