import {JournalEntry} from './journalEntry.model';

export interface PaymentSchedule {
  executionDateTime: string;
  amount: number;
  journalEntries: JournalEntry[];
}
