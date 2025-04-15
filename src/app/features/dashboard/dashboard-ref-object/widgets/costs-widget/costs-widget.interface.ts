import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';

export interface CostsWidgetOptions {
  unitId: number;
  limit: number;
  orderBy: PageOrder;
}

export interface CostsWidgetData {
  total: number;
  breakdown: CostsWidgetDataBreakdown[];
}

export interface CostsWidgetDataBreakdown {
  partner: string;
  total: number;
}
