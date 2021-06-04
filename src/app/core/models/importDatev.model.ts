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
}

export interface ImportData {
  s3FileId: number;
  externalAccountNumbers: number[];
  externalCostCenterNames: string[];
}
