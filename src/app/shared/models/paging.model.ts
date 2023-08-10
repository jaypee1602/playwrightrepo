import { Accounting } from '@app/shared/models/informationUnit.model';

export interface Paging {
  currentPageNumber: number;
  hasPreviousPage: boolean;
  nextPageNumber: number;
  pageSize: number;
  totalElements: number;
}

export interface Pageable {
  currentPageNumber?: number;
  pageSize?: number;
  nextPageNumber?: Accounting;
  isHasPreviousPage?: number;
  numberOfElements?: number;
  totalElements?: number;
}
