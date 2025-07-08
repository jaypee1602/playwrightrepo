/**
 * @deprecated The method should not be used
 */
export enum PageType {
  Next = 'Next',
  Previous = 'Previous',
}

/**
 * @deprecated The method should not be used
 */
export enum PageOrder {
  Ascending = 'Ascending',
  Descending = 'Descending',
}

/**
 * @deprecated The method should not be used
 */
export enum PageOrderMate {
  asc = 'Ascending',
  desc = 'Descending',
}

/**
 * @deprecated The method should not be used
 */
export interface PageContext {
  pageSize?: number;
  pageType?: PageType;
  pageOrder?: PageOrder;
  cursor?: string;
  pageSort?: string;
}

/**
 * @deprecated The method should not be used
 */
export interface PageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string;
  endCursor: string;
  pageNumber?: number;
}

export const DEFAULT_PAGE_SIZE = 20;
