import { FinancialAssetTypeEnum } from '@app/shared/models';
import { PageInfo } from './graphql-paginator.model';

export interface FinancialAssetSearchInput {
  unitId: number;
  archived: boolean;
  orderBy: 'ID';
  pageContext: PageContext;
}

export enum PageOrder {
  Ascending = 'Ascending',
  Descending = 'Descending',
}

export enum PageType {
  Next = 'Next',
  Previous = 'Previous',
}

export interface PageContext {
  pageSize: number;
  pageType: PageType;
  pageOrder: PageOrder;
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
  location?: string;
  notes?: string;
}

export interface InstitutionalFinancialAsset {
  name: string;
  unitId: string;
  notes?: string;
  marketValue: number;
  provider?: string;
}

export interface FinancialAsset extends StandardFinancialAsset {
  id: string;
  type: FinancialAssetTypeEnum;
  imageId: string;
  imageURL?: string;
  costCenter1Id: string;
  archived: boolean;

  // frontend only
  unitName?: string;
}

export interface StandardFinancialAssetOutput {
  id: string;
}

export interface FinancialAssetUpdateInput extends StandardFinancialAsset {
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
