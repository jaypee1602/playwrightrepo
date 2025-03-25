import { AsyncPipe, NgIf } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PageOrder } from "@app/shared/grapql/graphql-types/general.type.type";
import { SharedModule } from "@app/shared/shared.module";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { TealUIErrorComponent, TealUISkeletonComponent } from "@teal-ui";
import { BehaviorSubject, catchError, combineLatest, debounceTime, distinctUntilChanged, map, mergeMap, Observable, of, tap } from "rxjs";
import { DashboardRefObjectDataService } from "../../dashboard-ref-object-data.service";
import { WidgetDataService } from "../dashboard-ref-object-widget.service";
import { GetWidgetDataResponse, WidgetDataFetcher, WidgetDataResolver, WidgetOptionsResolver } from "../interface";
import { GET_DATA, META, QUERY, RESOLVE_DATA, RESOLVE_OPTIONS, UNIT_ID } from "../tokens";

export type WidgetDataListItem = {
    name: string;
    value: number;
    currency?: string;
};

export type WidgetListData = {
    total?: number | undefined;
    difference?: number | undefined;
    items: WidgetDataListItem[];
}

export type WidgetListOptions = {
    unitId: number,
    limit: number,
    orderBy: PageOrder
}

// extends WidgetBase<WidgetListData, WidgetListOptions>

@UntilDestroy()
@Component({
    selector: 'do-list-widget',
    templateUrl: './list-widget.component.html',
    styleUrls: ['./list-widget.component.scss'],
    standalone: true,
    imports: [
        NgIf,
        AsyncPipe,
        MatProgressSpinnerModule,
        TealUIErrorComponent,
        TealUISkeletonComponent,
        SharedModule,
    ]
})
export class ListWidgetComponent implements OnInit {

    options$ = new BehaviorSubject<Omit<WidgetListOptions, "unitId" | "limit">>({
        orderBy: PageOrder.Descending
    });

    _loading$ = new BehaviorSubject<boolean>(true);
    hasError$ = new BehaviorSubject<boolean>(false);
    data$ = new BehaviorSubject<WidgetListData>(null);

    private meta = inject(META);
    private unitId = inject(UNIT_ID);
    private query = inject(QUERY);

    private resolveOptions: WidgetOptionsResolver<WidgetListOptions> = inject(RESOLVE_OPTIONS);
    private resolveData: WidgetDataResolver<WidgetListData> = inject(RESOLVE_DATA);
    private getDataByWidget?: WidgetDataFetcher = inject(GET_DATA);

    private dataService: WidgetDataService = inject(WidgetDataService);
    private refObjectDataService: DashboardRefObjectDataService = inject(DashboardRefObjectDataService);

    get unitId$(): Observable<number> {
        return of(this.unitId);
    }

    get limit$(): Observable<number> {
        return of(Math.min(this.meta.limit ?? 5, 5));
    }

    // debounce the loading to avoid flickering and unnecessary loading skeletons
    loading$: Observable<boolean> =
        this._loading$.pipe(
            distinctUntilChanged(),
            debounceTime(220),
        );

    ngOnInit(): void {
        this.init();
    }

    init(): void {
        combineLatest([this.unitId$, this.options$, this.limit$])
            .pipe(
                untilDestroyed(this),
                distinctUntilChanged(),
                tap(() => this._loading$.next(true)), // always set loading to true
                mergeMap(([unitId, options, limit]) => {
                    // build the options depending on the widget
                    const resolvedOptions = this.resolveOptions({ ...options, unitId, limit });

                    // if the widget has a custom data fetcher, use it
                    // otherwise use the default data service
                    if (this.getDataByWidget) {
                        return this.getDataByWidget(resolvedOptions, this.refObjectDataService);
                    }

                    return this.dataService.getData(this.query, resolvedOptions);
                }),
                map(({ data, hasError, errors }: GetWidgetDataResponse) => {
                    return {
                        data: hasError ? null : this.resolveData(data), // if no errors, resolve the data
                        hasError,
                        errors
                    };
                }),
                catchError(() => of({
                    hasError: true,
                    loading: false,
                    data: null,
                })),
            )
            .subscribe(({ data, hasError }) => {
                this.hasError$.next(hasError);
                this.data$.next(data as WidgetListData);
                this._loading$.next(false);
            });
    }

    get empty$() {
        return this.data$.pipe(map((data) => (data?.items ?? []).length === 0));
    }

    get skeletonItems$() {
        return this.limit$.pipe(map((limit) => Array.from({ length: limit }, (_, i) => i)));
    }

    get total$() {
        return this.data$.pipe(map((data) => data?.total));
    }

    get items$() {
        return this.data$.pipe(map((data) => data?.items));
    }

    get orderByDesc$(): Observable<boolean> {
        return this.options$.pipe(map((options) => options.orderBy === PageOrder.Descending));
    }

    toggleOrderBy(): void {
        const value = this.options$.value.orderBy;
        const currentDesc = value === PageOrder.Descending;
        const nextDesc = currentDesc ? PageOrder.Ascending : PageOrder.Descending;
        this.options$.next({ ...this.options$.value, orderBy: nextDesc });
    }

    get hasTotal(): boolean {
        return this.meta.total !== undefined;
    }

    get hasTotalTitle(): boolean {
        return typeof this.meta.total === "string" && this.meta.total.length > 0;
    }

    get hasDifference(): boolean {
        return this.meta.difference !== undefined;
    }

    get hasDifferenceText(): boolean {
        return typeof this.meta.difference === "string" && this.meta.difference.length > 0;
    }

}

// export type ListWidgetFactory<
//     Result extends GetWidgetDataResult,
//     Variables extends GetWidgetDataVariables,
// > = WidgetFactory<Result, Variables, WidgetListData, WidgetListOptions, any>;