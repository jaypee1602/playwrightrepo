import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { FinancialAssetOrderBy, FinancialAssetsParams, FinancialAssetStatus } from './financial-assets.interface';
import { FinancialAssetTypeEnum } from '@app/shared/models';

export const defaultParams: FinancialAssetsParams = {
  unitId: undefined,
  status: FinancialAssetStatus.ACTIVE,
  limit: 100,
  types: [],
  //
  sortBy: FinancialAssetOrderBy.ID,
  sortDirection: PageOrder.Ascending,
};
