export interface JournalEntryExportContainer {
  refObjectId: number;
  dateExported: string;
  id?: number;
  uuid?: string;
  created?: string;
  updated?: string;
  journalEntryIds?: number[];
}
