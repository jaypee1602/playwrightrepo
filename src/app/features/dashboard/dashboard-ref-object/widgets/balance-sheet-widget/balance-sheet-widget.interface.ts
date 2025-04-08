import { PageOrder } from "@app/shared/grapql/graphql-types/general.type.type";

export type BalanceSheetWidgetOptions = {
    unitId: number,
}

export type BalanceSheetWidgetData = {
    netWorth: number;
    fixedAssets: number;
    receivables: number;
    cashAndBankBalance: number;
    longTermLiabilities: number;
    shortTermLiabilities: number;
}