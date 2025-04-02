import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { AccountSheetParams, JournalEntryOrderBy } from './account-sheets.interface';

export const defaultParams: Omit<AccountSheetParams, 'unitId' | 'accountNumber'> = {
    year: new Date().getFullYear(),
    month: 0,
    limit: 10,
    cursor: null,
    pageType: null,
    orderBy: JournalEntryOrderBy.DOCUMENT_DATE,
    order: PageOrder.Ascending,
};