import { PageOrder } from "@app/shared/grapql/graphql-types/general.type.type";

export type ProfitWidgetOptions = {
    unitId: number,
    limit: number,
    orderBy: PageOrder
}

export type ProfitWidgetData = {
    total: number;
    breakdown: ProfitWidgetDataBreakdown[]
}

export interface ProfitWidgetDataBreakdown {
    partner: string;
    total: number;
}