import { AsyncPipe, NgIf } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PageOrder } from "@app/shared/grapql/graphql-types/general.type.type";
import { SharedModule } from "@app/shared/shared.module";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { TealUIButtonComponent, TealUIButtonGroupComponent, TealUIErrorComponent, TealUISkeletonComponent } from "@teal-ui";
import { BehaviorSubject, catchError, combineLatest, debounce, debounceTime, distinctUntilChanged, map, mergeMap, Observable, of, switchMap, tap } from "rxjs";
import { QUERY, RESOLVE_DATA, RESOLVE_OPTIONS, META, UNIT_ID, GET_DATA } from "../tokens";
import { GetWidgetDataResponse, GetWidgetDataVariables, WidgetDataFetcher, WidgetDataResolver, WidgetOptionsResolver } from "../interface";
import { DashboardRefObjectDataService } from "../../dashboard-ref-object-data.service";
import { WidgetDataService } from "../dashboard-ref-object-widget.service";

export type WidgetDataBoxesItem = {
    name: string;
    value: number;
    additional?: string;
    currency?: string;
};

export type WidgetBoxesData = {
    total?: number | undefined;
    difference?: number | undefined;
    items: WidgetDataBoxesItem[];
}

export type WidgetBoxesOptions = {
    unitId: number,
}

// extends WidgetBase<WidgetBoxesData, WidgetBoxesOptions>

@UntilDestroy()
@Component({
    selector: 'do-boxes-widget',
    templateUrl: './boxes-widget.component.html',
    styleUrls: ['./boxes-widget.component.scss'],
    standalone: true,
    imports: [
        NgIf,
        AsyncPipe,
        MatProgressSpinnerModule,
        TealUIErrorComponent,
        TealUISkeletonComponent,
        TealUIButtonComponent,
        TealUIButtonGroupComponent,
        SharedModule,
    ]
})
export class BoxesWidgetComponent implements OnInit {

    options$ = new BehaviorSubject<Omit<WidgetBoxesOptions, "unitId">>({
        orderBy: PageOrder.Descending
    });

    page$ = new BehaviorSubject<number>(0);

    _loading$ = new BehaviorSubject<boolean>(true);
    hasError$ = new BehaviorSubject<boolean>(false);
    data$ = new BehaviorSubject<WidgetBoxesData>(null);

    private meta = inject(META);
    private unitId = inject(UNIT_ID);
    private query = inject(QUERY);
    private resolveOptions: WidgetOptionsResolver<WidgetBoxesOptions> = inject(RESOLVE_OPTIONS);
    private resolveData: WidgetDataResolver<WidgetBoxesData> = inject(RESOLVE_DATA);
    private getDataByWidget?: WidgetDataFetcher<WidgetBoxesData, GetWidgetDataVariables> = inject(GET_DATA);
    private dataService: WidgetDataService = inject(WidgetDataService);
    private refObjectDataService: DashboardRefObjectDataService = inject(DashboardRefObjectDataService);

    get unitId$(): Observable<number> {
        return of(this.unitId);
    }

    get limit$(): BehaviorSubject<number> {
        return new BehaviorSubject(2);
    }

    // if loading is faster then 120ms, don't show the skeleton
    loading$: Observable<boolean> =
        this._loading$.pipe(
            distinctUntilChanged(),
            debounceTime(120),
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
                    const resolvedOptions = this.resolveOptions({ ...options, unitId });

                    // if the widget has a custom data fetcher, use it
                    // otherwise use the default data service
                    if (this.getDataByWidget) {
                        return this.getDataByWidget(resolvedOptions, this.refObjectDataService);
                    }

                    return this.dataService.getData(this.query, resolvedOptions);
                }),
                map(({ data, hasError, errors }: GetWidgetDataResponse<any>) => {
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
                this.data$.next(data as WidgetBoxesData);
                this._loading$.next(false);
            });
    }

    get empty$() {
        return this.limit$.pipe(
            untilDestroyed(this),
            map((limit) => Array.from({ length: limit }, (_, i) => i)));
    }

    get isEmpty$() {
        return this.data$.pipe(
            untilDestroyed(this),
            map((data) =>
                data?.items?.length === 0
            ));
    }

    get total$() {
        return this.data$.pipe(map((data) => data?.total));
    }

    get items$() {
        return combineLatest([this.data$, this.page$, this.limit$]).pipe(
            map(([data, page, limit]) => {
                const start = page * limit;
                const end = start + limit;
                return data?.items.slice(start, end);
            }
            ));
    }

    get hasTotal(): boolean {
        return this.meta.total !== undefined;
    }

    get hasTotalTitle(): boolean {
        return typeof this.meta.total === "string" && this.meta.total.length > 0;
    }

    canPreviousPage$ = this.page$.pipe(map(page => page > 0));
    canNextPage$ = combineLatest([this.data$, this.page$, this.limit$]).pipe(
        untilDestroyed(this),
        map(([data, page, limit]) => {
            if (!data) { return false; }
            const maxPage = Math.ceil(data.items.length / limit) - 1;
            return page < maxPage;
        }
        ));

    previousPage(): void {
        this.page$.next(this.page$.value - 1);
    }

    nextPage(): void {
        this.page$.next(this.page$.value + 1);
    }


}

// export type BoxesWidgetFactory<
//     Result extends GetWidgetDataResult,
//     Variables extends GetWidgetDataVariables,
// > = WidgetFactory<Result, Variables, WidgetBoxesData, WidgetBoxesOptions, any>;