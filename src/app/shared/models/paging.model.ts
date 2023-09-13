export interface Paging {
  currentPageNumber: number;
  hasPreviousPage: boolean;
  nextPageNumber: number;
  pageSize: number;
  totalElements: number;
  isHasPreviousPage?: number;
  numberOfElements?: number;
}
