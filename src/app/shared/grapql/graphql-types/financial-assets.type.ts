import { PageInfo } from '@app/shared/grapql/graphql-types/general.type.type';
import { FinancialAssetTypeEnum } from '@app/shared/models';

/**
 * @deprecated The method should not be used
 */
export interface FinancialAssetConnection {
  edges?: FinancialAssetEdge[];
  pageInfo: PageInfo;
}
/**
 * @deprecated The method should not be used
 */
export interface FinancialAssetEdge {
  node: FinancialAsset;
  cursor: string;
}

/**
 * @deprecated The method should not be used
 */
export interface FinancialAsset {
  id: string;
  type: FinancialAssetTypeEnum;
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
