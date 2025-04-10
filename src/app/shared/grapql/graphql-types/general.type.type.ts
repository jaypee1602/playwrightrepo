export enum PageType {
  Next = 'Next',
  Previous = 'Previous',
}

export enum PageOrder {
  Ascending = 'Ascending',
  Descending = 'Descending',
}

export enum PageOrderMate {
  asc = 'Ascending',
  desc = 'Descending',
}

export interface PageContext {
  pageSize?: number;
  pageType?: PageType;
  pageOrder?: PageOrder;
  cursor?: string;
  pageSort?: string;
}

export interface PageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string;
  endCursor: string;
  pageNumber?: number;
}

export const DEFAULT_PAGE_SIZE = 20;
