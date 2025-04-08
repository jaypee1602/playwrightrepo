import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';

export interface PartnerCreditorsWidgetOptions {
  unitId: number;
  limit: number;
  orderBy: PageOrder;
}

export interface PartnerCreditorsWidgetData {
  total: number;
  breakdown: PartnerCreditorsWidgetDataBreakdown[];
}

export interface PartnerCreditorsWidgetDataBreakdown {
  partner: string;
  total: number;
}
