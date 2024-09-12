import { PageInfo } from '@app/shared/grapql/graphql-types/graphql-paginator.model';

export interface FinancialAssetConnection {
  edges?: FinancialAssetEdge[];
  pageInfo: PageInfo;
}
export interface FinancialAssetEdge {
  node: FinancialAsset;
  cursor: string;
}

export interface FinancialAsset {
  id: string;
  type: FinancialAssetType;
  name: string;
  notes: string;
  costCenter1Id: string;
  unitId: string;
  imageId: string;
  archived: boolean;

  marketValue: number;
  acquisitionValue: number;
  acquisitionDate: Date;
  location: string;

  yearOfConstruction: number;
  surfaceArea: number;
  numberOfResidentialUnits: number;

  wallet: string;
  tokenAmount: number;
  tokenValue: number;

  provider: string;
  maturityBenefit: number;
  repurchaseValue: number;

  shares: number;

  totalCost: number;

  // frontend
  unitName: string;
}

export enum FinancialAssetType {
  VEHICLE = 'VEHICLE',
  YACHT = 'YACHT',
  JEWELRY = 'JEWELRY',
  PRECIOUS_METAL = 'PRECIOUS_METAL',
  ARTWORK = 'ARTWORK',
  INVESTMENT_PORTFOLIO = 'INVESTMENT_PORTFOLIO',
  OTHER = 'OTHER',
  REAL_ESTATE = 'REAL_ESTATE',
  CRYPTO_CURRENCY = 'CRYPTO_CURRENCY',
  RETIREMENT_PROVISION = 'RETIREMENT_PROVISION',
  COMPANY = 'COMPANY',
}
