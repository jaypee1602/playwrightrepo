import { JournalEntry } from '@app/core/models';
import { components } from './openapi';

type ScheduledPaymentDTO = components['schemas']['ScheduledPaymentDTO'];

export interface ScheduledPayment extends ScheduledPaymentDTO {
  journalEntries: JournalEntry[];
}
