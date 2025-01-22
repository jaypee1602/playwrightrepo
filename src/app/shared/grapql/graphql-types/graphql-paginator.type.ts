import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';

export interface PageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string;
  endCursor: string;
  pageNumber?: number;
}

export interface PageChangeEmit {
  cursor?: string;
  pageType?: PageType;
  pageSize?: number;
  pageOrder?: PageOrder;
  // TODO:: 'selectJournalEntry' remove from here
  selectJournalEntry?: boolean;
}

export enum PageType {
  Next = 'Next',
  Previous = 'Previous',
}

export const DEFAULT_PAGE_SIZE = 20;

export const MINIMUM_PAGE_SIZE = 10;
