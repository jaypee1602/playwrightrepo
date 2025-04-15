import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';

export interface SalesVolumeWidgetOptions {
  unitId: number;
  limit: number;
  orderBy: PageOrder;
}

export interface SalesVolumeWidgetData {
  total: number;
  breakdown: SalesVolumeWidgetDataBreakdown[];
}

export interface SalesVolumeWidgetDataBreakdown {
  partner: string;
  total: number;
}
