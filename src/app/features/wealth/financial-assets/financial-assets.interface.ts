/* eslint-disable @typescript-eslint/no-explicit-any */

import { DocumentInterface } from '@app/shared/grapql/graphql-types';
import { FinancialAsset } from '@app/shared/grapql/graphql-types/financial-assets.graphql-type';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { Paged } from '@app/shared/grapql/graphql-types/pages.type';
import { FinancialAssetType } from '@app/shared/models';
import { PageChangedEvent } from '@teal-ui';

export enum FinancialAssetStatus {
  'ACTIVE' = 'ACTIVE',
  'ARCHIVED' = 'ARCHIVED',
}

export enum FinancialAssetOrderBy {
  'ID' = 'ID',
}

export type FinancialAssetsParams = {
  unitId?: number;
  status: FinancialAssetStatus;
  limit: number;
  types: FinancialAssetType[];
  //
  sortBy: FinancialAssetOrderBy;
  sortDirection: PageOrder;
} & PageChangedEvent;

export type FinancialAssetOverviewItem = Pick<
  FinancialAsset,
  | 'id'
  | 'type'
  | 'name'
  | 'unitId'
  | 'imageUrl'
  | 'marketValue'
  | 'acquisitionValue'
  | 'acquisitionDate'
  | 'originalMortgageAmount'
  | 'currentLoanBalance'
  | 'freeMortgageLien'
  | 'location'
  | 'wallet'
  | 'tokenAmount'
  | 'tokenValue'
  | 'provider'
  | 'maturityBenefit'
  | 'repurchaseValue'
  | 'shares'
  | 'totalCost'
>;

export type FinancialAssetOverviewItems = Paged<FinancialAssetOverviewItem>;

export type FinancialAssetItem = Pick<
  FinancialAsset,
  | 'id'
  | 'name'
  | 'unitId'
  | 'notes'
  | 'type'
  | 'costCenter1Id'
  | 'archived'
  | 'marketValue'
  | 'acquisitionValue'
  | 'acquisitionDate'
  | 'location'
  | 'provider'
  | 'tokenValue'
  | 'tokenAmount'
  | 'maturityBenefit'
  | 'repurchaseValue'
  | 'imageUrl'
  | 'originalMortgageAmount'
  | 'currentLoanBalance'
  | 'freeMortgageLien'
  | 'shares'
  | 'totalCost'
  | 'wallet'
  | 'yearOfConstruction'
  | 'surfaceArea'
  | 'numberOfResidentialUnits'
  | 'originalMortgageAmount'
  | 'currentLoanBalance'
  | 'freeMortgageLien'
  | 'location'
  | 'wallet'
  | 'tokenAmount'
  | 'tokenValue'
  | 'provider'
  | 'maturityBenefit'
  | 'repurchaseValue'
  | 'shares'
  | 'totalCost'
  | 'documents'
>;

export type FinancialAssetDocument = Pick<DocumentInterface, 'id' | 'category' | 'fileMeta'>;

export type FinancialAssetsFormFields =
  | 'id'
  | 'type'
  | 'name'
  | 'unitId'
  | 'location'
  | 'acquisitionValue'
  | 'marketValue'
  | 'acquisitionDate'
  | 'notes'
  | 'documents'
  | 'wallet'
  | 'tokenValue'
  | 'tokenAmount'
  | 'maturityBenefit'
  | 'repurchaseValue'
  | 'yearOfConstruction'
  | 'surfaceArea'
  | 'numberOfResidentialUnits'
  | 'provider'
  | 'shares'
  | 'originalMortgageAmount'
  | 'currentLoanBalance'
  | 'freeMortgageLien'
  | 'profilePicture';

export type FinancialAssetUpdateData = Omit<
  Record<FinancialAssetsFormFields, any>,
  'type' | 'unitId' | 'documents' | 'profilePicture'
>;

export type FinancialAssetUpdateItem = FinancialAssetUpdateData & {
  documents_upload?: File[];
  profile_Picture_upload?: File | 'delete';
};

export type FinancialAssetCreateData = Omit<
  Record<FinancialAssetsFormFields, any>,
  'id' | 'documents' | 'profilePicture'
>;

export type FinancialAssetCreateItem = FinancialAssetCreateData & {
  documents_upload?: File[];
  profile_Picture_upload?: File;
};

export type FinancialAssetCreateResponse = any;
