
export interface CursorPageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor: string;
  endCursor: string;
}

export interface PageChangedEvent {
  cursor?: string;
  pageType?: PageType;
}

export enum PageType {
  Next = 'Next',
  Previous = 'Previous',
}
