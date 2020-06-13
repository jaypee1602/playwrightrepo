export interface CostCenter {
  id?: number;
  name?: string;
  refObjectId?: number;
  isCostCenter1?: boolean;
  datevReference?: string;
}

export interface CostCentersData {
  refObjectId?: number;
  costCenters1?: CostCenter[];
  costCenters2?: CostCenter[];
}
