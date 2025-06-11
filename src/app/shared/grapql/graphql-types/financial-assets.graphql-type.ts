import { FinancialAssetType, FinancialAssetTypeEnum } from '@app/shared/models';
import { PageInfo, PageOrder, PageType } from './general.type.type';
import { DocumentInterface } from './documents.type';

export interface FinancialAssetSearchInput {
  unitId?: number;
  archived: boolean;
  orderBy?: 'ID';
  pageContext: PageContext;
}

export enum AssetCategoryEnum {
  STANDARD = 'standard',
  REAL_ESTATE = 'real_estate',
  INSTITUTIONAL = 'institutional',
  CRYPTO_CURRENCY = 'crypto',
  RETIREMENT_PROVISION = 'retirement_provision',
  PRIVATE_EQUITY = 'private_equity',
}

export type AssetCategory =
  | AssetCategoryEnum.STANDARD
  | AssetCategoryEnum.REAL_ESTATE
  | AssetCategoryEnum.INSTITUTIONAL
  | AssetCategoryEnum.CRYPTO_CURRENCY
  | AssetCategoryEnum.RETIREMENT_PROVISION
  | AssetCategoryEnum.PRIVATE_EQUITY;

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
  acquisitionValue?: number;
  provider?: string;
  notes?: string;
}

export interface RealEstateFinancialAsset {
  unitId: string;
  name: string;
  acquisitionValue: number;
  acquisitionDate?: string;
  marketValue?: number;
  originalMortgageAmount?: number;
  currentLoanBalance?: number;
  freeMortgageLien?: number;
  notes?: string;
  location?: string;
  yearOfConstruction?: number;
  surfaceArea?: number;
  numberOfResidentialUnits?: number;
}

export interface CompanyFinancialAsset {
  unitId: string;
  name: string;
  acquisitionValue: number;
  acquisitionDate?: string;
  marketValue?: number;
  shares?: number;
  notes?: string;
  location?: string;
}

export interface CryptoCurrencyFinancialAsset {
  unitId: string;
  name: string;
  notes?: string;
  acquisitionValue: number;
  marketValue?: number;
  acquisitionDate?: string;
  wallet?: string;
  tokenAmount?: number;
  tokenValue?: number;
}

export interface RetirementProvisionFinancialAsset {
  unitId: string;
  name: string;
  acquisitionValue: number;
  acquisitionDate?: string;
  maturityBenefit?: number;
  repurchaseValue?: number;
  marketValue?: number;
  provider?: string;
  notes?: string;
}

export interface FinancialAsset {
  id: number;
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
  tokenValue?: number;
  tokenAmount?: number;
  maturityBenefit?: number;
  repurchaseValue?: number;
  imageUrl?: string;

  originalMortgageAmount?: number;
  currentLoanBalance?: number;
  freeMortgageLien?: number;
  shares?: number;
  totalCost?: number;
  wallet?: string;
  yearOfConstruction?: number;
  surfaceArea?: number;
  numberOfResidentialUnits?: number;

  documents?: {
    edges: { node: DocumentInterface }[];
  };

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

export interface RealEstateFinancialAssetUpdateInput extends RealEstateFinancialAsset {
  id: string;
}

export interface CompanyFinancialAssetUpdateInput extends CompanyFinancialAsset {
  id: string;
}

export interface CryptoCurrencyFinancialAssetUpdateInput extends CryptoCurrencyFinancialAsset {
  id: string;
}

export interface RetirementProvisionFinancialAssetUpdateInput extends RetirementProvisionFinancialAsset {
  id: string;
}

export type FinancialAssetUpdateInput =
  | StandardFinancialAssetUpdateInput
  | InstitutionalFinancialAssetUpdateInput
  | RealEstateFinancialAssetUpdateInput
  | CompanyFinancialAssetUpdateInput
  | CryptoCurrencyFinancialAssetUpdateInput
  | RetirementProvisionFinancialAssetUpdateInput;

export interface FinancialAssetArchiveInput {
  id: string;
}

interface FinancialAssetCreateResponseMap {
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
  [FinancialAssetTypeEnum.CRYPTO_CURRENCY]: 'createFinancialAssetCryptoCurrency';
  [FinancialAssetTypeEnum.RETIREMENT_PROVISION]: 'createFinancialAssetRetirementProvision';
  [FinancialAssetTypeEnum.PRIVATE_EQUITY]: 'createFinancialAssetPrivateEquity';
}

export type FinancialAssetCreateResponse<T extends FinancialAssetTypeEnum> = Record<
  FinancialAssetCreateResponseMap[T],
  FinancialAsset
>;

export interface FinancialAssetUpdateResponse {
  updateFinancialAsset: FinancialAsset;
}

export interface FinancialAssetArchiveResponse {
  archiveFinancialAsset: StandardFinancialAssetOutput;
}
