import { JournalEntry } from './journalEntry.model';

export interface ImportMapping {
  id: number;
  uuid: string;
  created: string;
  updated?: string;
  name: string;
  refObjectId: number;
  accountMappings: AccountMappings[];
  costCenterMappings: CostCenterMappings[];
}

export interface AccountMappings {
  id: number;
  uuid: string;
  created: string;
  updated?: string;
  externalAccountNumber: number;
  externalAccountDescription: string;
  bookingAccountId: number;
}

export interface CostCenterMappings {
  id: number;
  uuid: string;
  created: string;
  updated?: string;
  externalCostCenterName: string;
  externalCostCenterDescription: string;
  costCenterId: number;
  isCostCenter1: boolean;
}

export interface ImportData {
  s3FileId: number;
  importFilename: string;
  externalAccountNumbers: number[];
  externalCostCenters1: string[];
  externalCostCenters2: string[];
}

export interface ImportContainer {
  id: number;
  uuid: string;
  created: string;
  updated?: string;
  s3File: FileData;
  name: string;
  refObjectId: number;
  importMappingId: number;
  journalEntries: JournalEntry[];
}

interface FileData {
  id: number;
  workspaceId: number;
  fileName: string;
  contentType: string;
  originalFileName: string;
  createdByUserId: number;
  source: string;
  expirationDate: string;
}
