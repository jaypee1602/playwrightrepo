import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';

export interface PartnerDebtorsWidgetOptions {
  unitId: number;
  limit: number;
  orderBy: PageOrder;
}

export interface PartnerDebtorsWidgetData {
  total: number;
  breakdown: PartnerDebtorsWidgetDataBreakdown[];
}

export interface PartnerDebtorsWidgetDataBreakdown {
  partner: string;
  total: number;
}
