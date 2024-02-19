export interface CostCenter {
  id?: number;
  name: string;
  refObjectId?: number;
  isCostCenter1?: boolean;
  datevReference?: string;
  archived: boolean;
  belongsToFinancialAsset: boolean;
}

export interface CostCentersData {
  refObjectId?: number;
  costCenters1?: CostCenter[];
  costCenters2?: CostCenter[];
}
