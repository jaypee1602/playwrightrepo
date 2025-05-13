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

@UntilDestroy()
@Component({
  selector: 'do-account-sheets-footer',
  templateUrl: './account-sheets-footer.component.html',
  styleUrls: ['./account-sheets-footer.component.scss'],
})
export class AccountSheetsFooterComponent {
  @Input()
  pageInfo: Observable<PageInfo>;

  readonly translate = signal((key: string, params?: Record<string, string>) =>
    this.translateService.instant(key, params),
  );

  limit$ = this.queryParameter.listen('limit').pipe(
    untilDestroyed(this),
    map((value) => Number(value.limit ?? defaultParams.limit)),
  );
  order$ = this.queryParameter.listen('order').pipe(
    untilDestroyed(this),
    map((value) => value.order ?? defaultParams.order),
  );

  orders$ = of([
    { value: PageOrder.Ascending, label: 'Älteste&nbsp;&nbsp;>&nbsp;&nbsp;Neuste' },
    { value: PageOrder.Descending, label: 'Neuste&nbsp;&nbsp;>&nbsp;&nbsp;Älteste' },
  ]);

  constructor(
    private queryParameter: QueryParameterService<
      Pick<AccountSheetParams, 'cursor' | 'pageType' | 'limit' | 'order'>
    >,
    private translateService: TranslateService,
  ) {}

  handleLimitChange(limit: number) {
    this.queryParameter.setParams({
      limit: limit,
      cursor: null,
      pageType: null,
    });
  }

  handleOrderChange(order: PageOrder) {
    this.queryParameter.setParams({
      order: order,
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
