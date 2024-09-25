import { FinancialAssetType, FinancialAssetTypeEnum } from '@app/shared/models';
import { PageInfo, PageOrder, PageType } from './general.type.type';

export interface FinancialAssetSearchInput {
  unitId?: number;
  archived: boolean;
  orderBy?: 'ID';
  pageContext: PageContext;
}

export enum AssetCategoryEnum {
  STANDARD = 'standard',
  INSTITUTIONAL = 'institutional',
}

export type AssetCategory = AssetCategoryEnum.STANDARD | AssetCategoryEnum.INSTITUTIONAL;

export interface PageContext {
  pageSize: number;
  pageType: PageType;
  pageOrder?: PageOrder;
  cursor?: string;
}

export interface FinancialAssetEdge {
  node: FinancialAsset;
  cursor: string;
}

export interface FinancialAssetConnection {
  edges: FinancialAssetEdge[];
  pageInfo: PageInfo;
}

export interface StandardFinancialAsset {
  unitId: string;
  name: string;
  marketValue?: number;
  acquisitionValue: number;
  acquisitionDate?: string;
  notes?: string;
  location?: string;
}

export interface InstitutionalFinancialAsset {
  unitId: string;
  name: string;
  marketValue: number;
  provider?: string;
  notes?: string;
}

export interface FinancialAsset {
  id: string;
  name: string;
  unitId: string;
  notes?: string;
  type: FinancialAssetType;
  imageId: string;
  imageURL?: string;
  costCenter1Id: string;
  archived: boolean;
  marketValue?: number;
  acquisitionValue: number;
  acquisitionDate?: string;
  location?: string;
  provider?: string;

  // frontend only
  unitName?: string;
  assetCategory?: AssetCategoryEnum;
}

export interface StandardFinancialAssetOutput {
  id: string;
}

export interface StandardFinancialAssetUpdateInput extends StandardFinancialAsset {
  id: string;
}

export interface InstitutionalFinancialAssetUpdateInput extends InstitutionalFinancialAsset {
  id: string;
}

export interface FinancialAssetArchiveInput {
  id: string;
}

type FinancialAssetCreateResponseMap = {
  [FinancialAssetTypeEnum.VEHICLE]: 'createFinancialAssetVehicle';
  [FinancialAssetTypeEnum.YACHT]: 'createFinancialAssetYacht';
  [FinancialAssetTypeEnum.JEWELRY]: 'createFinancialAssetJewelry';
  [FinancialAssetTypeEnum.ARTWORK]: 'createFinancialAssetArtwork';
  [FinancialAssetTypeEnum.PRECIOUS_METAL]: 'createFinancialAssetPreciousMetal';
  [FinancialAssetTypeEnum.REAL_ESTATE]: 'createFinancialAssetRealEstate';
  [FinancialAssetTypeEnum.OTHER]: 'createFinancialAssetOther';
  [FinancialAssetTypeEnum.LOAN]: 'createFinancialAssetLoan';
  [FinancialAssetTypeEnum.BANK_ACCOUNT]: 'createFinancialAssetBankAccount';
  [FinancialAssetTypeEnum.INVESTMENT_ACCOUNT]: 'createFinancialAssetInvestmentAccount';
};

export type FinancialAssetCreateResponse<T extends FinancialAssetTypeEnum> = {
  [K in FinancialAssetCreateResponseMap[T]]: FinancialAsset;
};

export type FinancialAssetUpdateResponse = {
  updateFinancialAsset: FinancialAsset;
};

export type FinancialAssetArchiveResponse = {
  archiveFinancialAsset: StandardFinancialAssetOutput;
};
