import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';

export interface ProfitWidgetOptions {
  unitId: number;
  limit: number;
  orderBy: PageOrder;
}

export interface ProfitWidgetData {
  total: number;
  breakdown: ProfitWidgetDataBreakdown[];
}

export interface ProfitWidgetDataBreakdown {
  partner: string;
  total: number;
}
