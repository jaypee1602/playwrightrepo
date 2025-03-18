import { PageOrder } from "@app/shared/grapql/graphql-types/general.type.type";
import { PageChangedEvent } from "@teal-ui";

export enum JournalEntryOrderBy {
    "ID" = "ID",
    "USTVA_DATE" = "USTVA_DATE",
    "SERVICE_DATE" = "SERVICE_DATE",
    "BOOKING_DATE" = "BOOKING_DATE",
    "DOCUMENT_DATE" = "DOCUMENT_DATE",
}

export type AccountSheetParams = {
    unitId: number;
    accountId: number;
    year: number;
    yearMonth: number;
    limit: number;
    orderBy: JournalEntryOrderBy;
    order: PageOrder;
} & PageChangedEvent;

export type AccountSheetSummeryParams = Pick<AccountSheetParams, 'unitId' | 'accountId' | 'orderBy' | 'year' | 'yearMonth'> & {
    journalEntryPositionIds: string[];
};

export interface AccountSheetSummery {
    openingBalance: number;
    total: number;
    credit: number;
    debit: number;
}

export interface AccountItem {
    value: string;
    number: number;
    name: string;
    label: string;
}
