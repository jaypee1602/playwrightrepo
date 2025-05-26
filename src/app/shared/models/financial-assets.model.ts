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
  imageUrl?: string;
  imageId?: string;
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
  YACHT = 'YACHT',
  JEWELRY = 'JEWELRY',
  PRECIOUS_METAL = 'PRECIOUS_METAL',
  ARTWORK = 'ARTWORK',
  OTHER = 'OTHER',
  REAL_ESTATE = 'REAL_ESTATE',
  LOAN = 'LOAN',
  BANK_ACCOUNT = 'BANK_ACCOUNT',
  INVESTMENT_ACCOUNT = 'INVESTMENT_ACCOUNT',
  CRYPTO_CURRENCY = 'CRYPTO_CURRENCY',
  RETIREMENT_PROVISION = 'RETIREMENT_PROVISION',
  PRIVATE_EQUITY = 'PRIVATE_EQUITY',
}

export interface FinancialAssetTypeObject {
  type: FinancialAssetType;
  label: string;
  image: string;
}

export type FinancialAssetType =
  | 'VEHICLE'
  | 'YACHT'
  | 'JEWELRY'
  | 'PRECIOUS_METAL'
  | 'ARTWORK'
  | 'OTHER'
  | 'REAL_ESTATE'
  | 'LOAN'
  | 'BANK_ACCOUNT'
  | 'INVESTMENT_ACCOUNT'
  | 'CRYPTO_CURRENCY'
  | 'RETIREMENT_PROVISION'
  | 'PRIVATE_EQUITY';

export enum FinancialAssetLanguageEnum {
  VEHICLE = 'financialAssets.vehicle',
  YACHT = 'financialAssets.yacht',
  JEWELRY = 'financialAssets.jewelry',
  PRECIOUS_METAL = 'financialAssets.preciousMetals',
  ARTWORK = 'financialAssets.artwork',
  OTHER = 'financialAssets.otherAsset',
  REAL_ESTATE = 'financialAssets.realEstate',
  LOAN = 'financialAssets.loan',
  BANK_ACCOUNT = 'financialAssets.bankAccount',
  INVESTMENT_ACCOUNT = 'financialAssets.investmentAccount',
  CRYPTO_CURRENCY = 'financialAssets.cryptoCurrency',
  RETIREMENT_PROVISION = 'financialAssets.retirementProvision',
  PRIVATE_EQUITY = 'financialAssets.company',
}

export interface FinancialAssetsBatchIds {
  refObjectId: number;
  financialAssetId: number;
}
