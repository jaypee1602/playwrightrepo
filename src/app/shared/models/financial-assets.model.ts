export interface FinancialAsset {
  id?: number;
  uuid?: string;
  created?: string;
  updated?: string;
  refObjectName: string;
  refObjectId: number;
  name: string;
  type: FinancialAssetType;
  marketValue: number;
  acquisitionValue?: number;
  acquisitionDate?: string;
  acquisitionLocation?: string;
  description?: string;
  archived?: boolean;
  imageURL?: string;
  attachedInformationUnits?: AttachedInformationUnit[];
}

export interface AttachedInformationUnit {
  id?: number;
  title?: string;
}

export interface FinancialAssetResponse {
  name: string;
  type: FinancialAssetType;
  marketValue: number;
  acquisitionValue?: number;
  refObjectId: number;
  costCenterId: number;
  informationUnitId: number;
}

export enum FinancialAssetTypeEnum {
  VEHICLE = 'VEHICLE',
  JEWELRY = 'JEWELRY',
  PRECIOUS_METAL = 'PRECIOUS_METAL',
  ARTWORK = 'ARTWORK',
  OTHER = 'OTHER',
}

export type FinancialAssetType = 'VEHICLE' | 'JEWELRY' | 'PRECIOUS_METAL' | 'ARTWORK' | 'OTHER';

export enum FinancialAssetLanguageEnum {
  VEHICLE = 'financialAssets.vehicle',
  JEWELRY = 'financialAssets.jewelry',
  PRECIOUS_METAL = 'financialAssets.preciousMetals',
  ARTWORK = 'financialAssets.artwork',
  OTHER = 'financialAssets.otherAsset',
}

export interface FinancialAssetsBatchIds {
  refObjectId: number;
  financialAssetId: number;
}
