import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';

export interface FinancialAssetsWidgetOptions {
  unitId: number;
  limit: number;
  orderBy: PageOrder;
}

export interface FinancialAssetsWidgetData {
  total: number;
  acquisitionPrice: number;
  costs: number;
  priceGain: number;
}
