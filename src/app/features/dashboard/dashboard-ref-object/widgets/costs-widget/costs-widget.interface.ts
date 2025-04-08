import { PageOrder } from "@app/shared/grapql/graphql-types/general.type.type";

export type CostsWidgetOptions = {
    unitId: number,
    limit: number,
    orderBy: PageOrder
}

export type CostsWidgetData = {
    total: number;
    breakdown: CostsWidgetDataBreakdown[]
}

export interface CostsWidgetDataBreakdown {
    partner: string;
    total: number;
}