import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PageOrder } from '@app/shared/grapql/graphql-types/general.type.type';
import { BehaviorSubject, lastValueFrom, map, Observable, of } from 'rxjs';
import { QueryParameterService } from '../query-parameter-service';
import { AccountSheetParams } from '../account-sheets.interface';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { defaultParams } from '../default-parameters';
import { debug } from 'console';
import { PageInfo } from '@app/shared/grapql/graphql-types';
import { PageChangedEvent } from '@teal-ui';

@UntilDestroy()
@Component({
    selector: 'app-account-sheets-footer',
    templateUrl: './account-sheets-footer.component.html',
    styleUrls: ['./account-sheets-footer.component.scss']
})
export class AccountSheetsFooterComponent {

    @Input()
    pageInfo: Observable<PageInfo>;

    limit$ = this.queryParameter.listen("limit").pipe(untilDestroyed(this), map(value => Number(value.limit ?? defaultParams.limit)));
    order$ = this.queryParameter.listen("order").pipe(untilDestroyed(this), map(value => value.order ?? defaultParams.order));

    orders$ = of([
        { value: PageOrder.Ascending, label: 'Älteste > Neuste' },
        { value: PageOrder.Descending, label: 'Neuste > Älteste' }
    ])

    constructor(
        private queryParameter: QueryParameterService<Pick<AccountSheetParams, 'cursor' | 'pageType' | 'limit' | 'order'>>,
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