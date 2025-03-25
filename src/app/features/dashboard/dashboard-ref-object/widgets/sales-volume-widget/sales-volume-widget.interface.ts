import { PageOrder } from "@app/shared/grapql/graphql-types/general.type.type";

export type SalesVolumeWidgetOptions = {
    unitId: number,
    limit: number,
    orderBy: PageOrder
}

export type SalesVolumeWidgetData = {
    total: number;
    breakdown: SalesVolumeWidgetDataBreakdown[]
}

export interface SalesVolumeWidgetDataBreakdown {
    partner: string;
    total: number;
}