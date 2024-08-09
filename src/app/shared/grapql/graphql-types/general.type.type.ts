enum PageType {
  Next = 'Next',
  Previous = 'Previous',
}

enum PageOrder {
  Ascending,
  Descending,
}

export interface PageContext {
  pageSize?: number;
  pageType?: PageType;
  pageOrder?: PageOrder;
  cursor?: string;
}
