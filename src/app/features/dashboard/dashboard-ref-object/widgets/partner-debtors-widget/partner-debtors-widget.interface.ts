import { PageOrder } from "@app/shared/grapql/graphql-types/general.type.type";

export type PartnerDebtorsWidgetOptions = {
    unitId: number,
    limit: number,
    orderBy: PageOrder
}

export type PartnerDebtorsWidgetData = {
    total: number;
    breakdown: PartnerDebtorsWidgetDataBreakdown[]
}

export interface PartnerDebtorsWidgetDataBreakdown {
    partner: string;
    total: number;
}