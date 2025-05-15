import { Component, Input, signal } from '@angular/core';
import { PageInfo } from '@app/shared/grapql/graphql-types';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { PageChangedEvent } from '@teal-ui';
import { map, Observable, of } from 'rxjs';
import { AccountSheetParams } from '../account-sheets.interface';
import { defaultParams } from '../default-parameters';
import { TranslateService } from '@ngx-translate/core';
import { numberParameter } from '../utils';

@UntilDestroy()
@Component({
  selector: 'do-account-sheets-footer',
  templateUrl: './account-sheets-footer.component.html',
  styleUrls: ['./account-sheets-footer.component.scss'],
})
export class AccountSheetsFooterComponent {
  @Input()
  pageInfo: Observable<PageInfo>;

  readonly translate = signal((limit: number) => {
    return this.translateService.instant('paginator.itemsPerPage', { limit });
  });

  limit$ = this.queryParameter.listen('limit').pipe(
    untilDestroyed(this),
    map((params) => numberParameter(params.limit, defaultParams.limit)),
  );

  order$ = this.queryParameter.listen('sortDirection').pipe(
    untilDestroyed(this),
    map((value) => value.sortDirection ?? defaultParams.sortDirection),
  );

  orders$ = of([
    { value: PageOrder.Ascending, label: 'Älteste&nbsp;&nbsp;>&nbsp;&nbsp;Neuste' },
    { value: PageOrder.Descending, label: 'Neuste&nbsp;&nbsp;>&nbsp;&nbsp;Älteste' },
  ]);

  constructor(
    private queryParameter: QueryParameterService<
      Pick<AccountSheetParams, 'cursor' | 'pageType' | 'limit' | 'sortDirection'>
    >,
    private translateService: TranslateService,
  ) { }

  handleLimitChange(limit: number) {
    this.queryParameter.setParams({
      limit: limit,
      cursor: null,
      pageType: null,
    });
  }

  handleOrderChange(order: PageOrder) {
    this.queryParameter.setParams({
      sortDirection: order,
      cursor: null,
      pageType: null,
    });
  }

  handlePageChanged(e: PageChangedEvent) {
    this.queryParameter.setParams({
      cursor: e.cursor,
      pageType: e.pageType,
    });
  }
}
