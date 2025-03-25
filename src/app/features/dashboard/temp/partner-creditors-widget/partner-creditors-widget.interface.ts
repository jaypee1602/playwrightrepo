import { PageOrder } from "@app/shared/grapql/graphql-types/general.type.type";

export type PartnerCreditorsWidgetOptions = {
    unitId: number,
    limit: number,
    orderBy: PageOrder
}

export type PartnerCreditorsWidgetData = {
    total: number;
    breakdown: PartnerCreditorsWidgetDataBreakdown[]
}

export interface PartnerCreditorsWidgetDataBreakdown {
    partner: string;
    total: number;
}