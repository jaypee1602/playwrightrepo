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
  selectJournalEntry?: boolean;
}

export enum PageType {
  Next = 'Next',
  Previous = 'Previous',
}

export const DEFAULT_PAGE_SIZE = 20;
