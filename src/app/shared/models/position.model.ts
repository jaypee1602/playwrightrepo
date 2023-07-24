import { components } from './openapi';

type JournalEntryPositionDTO = components['schemas']['JournalEntryPositionDTO'];

export interface Position extends JournalEntryPositionDTO {
  value?: number;
  shouldApplyTaxQuota?: boolean;
}
