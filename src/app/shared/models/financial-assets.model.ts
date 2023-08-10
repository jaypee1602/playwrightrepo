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
  ART = 'ART',
  OTHER = 'OTHER',
  YACHT = 'OTHER',
}

export type FinancialAssetType = 'VEHICLE' | 'JEWELRY' | 'PRECIOUS_METAL' | 'ART' | 'OTHER' | 'YACHT';

export enum FinancialAssetLanguageEnum {
  VEHICLE = 'financialAssets.vehicle',
  JEWELRY = 'financialAssets.jewelry',
  PRECIOUS_METAL = 'financialAssets.preciousMetals',
  ART = 'financialAssets.art',
  OTHER = 'financialAssets.otherAsset',
  YACHT = 'financialAssets.otherAsset',
}
