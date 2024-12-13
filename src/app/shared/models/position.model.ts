import { JournalEntryDTO } from '@app/shared/models/journalEntry.model';
import { components } from './openapi';

type JournalEntryPositionDTO = components['schemas']['JournalEntryPositionDTO'];

export interface Position extends JournalEntryPositionDTO {
  value?: number;
  shouldApplyTaxQuota?: boolean;
  isUst?: boolean;
}

export interface FormPosition extends JournalEntryDTO {
  value?: number;
  shouldApplyTaxQuota?: boolean;
  gegenKonto?: number;
  konto?: number;
  betrag?: number;
  isRecurring?: boolean;
  netto?: number;
  paymentInstanceId?: number;
  taxBookingAccountId?: number;
  ust?: number;
  vatType?: string;
}
