import { PageOrder } from "@app/shared/grapql/graphql-types/general.type.type";

export type FinancialAssetsWidgetOptions = {
    unitId: number,
    limit: number,
    orderBy: PageOrder
}

export type FinancialAssetsWidgetData = {
    total: number;
    acquisitionPrice: number;
    costs: number;
    priceGain: number;
}
