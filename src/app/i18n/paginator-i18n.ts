import { MatPaginatorIntl } from '@angular/material/paginator';
import { TranslateService } from '@ngx-translate/core';

export class PaginatorI18n {
  constructor(private readonly translate: TranslateService) {}

  getPaginatorIntl(): MatPaginatorIntl {
    const paginatorIntl = new MatPaginatorIntl();
    paginatorIntl.itemsPerPageLabel = this.translate.instant(
      'paginator.itemsPerPageLabel',
    );
    paginatorIntl.nextPageLabel = this.translate.instant(
      'paginator.nextPageLabel',
    );
    paginatorIntl.previousPageLabel = this.translate.instant(
      'paginator.previousPageLabel',
    );
    paginatorIntl.firstPageLabel = this.translate.instant(
      'paginator.firstPageLabel',
    );
    paginatorIntl.lastPageLabel = this.translate.instant(
      'paginator.lastPageLabel',
    );
    paginatorIntl.getRangeLabel = this.getRangeLabel;
    return paginatorIntl;
  }

  private getRangeLabel = (
    page: number,
    pageSize: number,
    length: number,
  ): string => {
    if (length === 0 || pageSize === 0) {
      return this.translate.instant('paginator.rangePageLabel1', { length });
    }
    const resultLength = Math.max(length, 0);
    const startIndex = page * pageSize;
    // If the start index exceeds the list length, do not try and fix the end index to the end.
    const endIndex =
      startIndex < resultLength
        ? Math.min(startIndex + pageSize, resultLength)
        : startIndex + pageSize;
    return this.translate.instant('paginator.rangePageLabel2', {
      startIndex: startIndex + 1,
      endIndex,
      length: resultLength,
    });
  };
}
