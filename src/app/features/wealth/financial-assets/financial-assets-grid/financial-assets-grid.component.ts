import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { numberParameter, stringParameter } from '@app/features/accounting/account-sheets/utils';
import { PageInfo } from '@app/shared/grapql/graphql-types';
import { FinancialAsset, FinancialAssetTypeEnum } from '@app/shared/models';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SelectFilterMenuConfig, TealUIButtonComponent, TealUIButtonGroupComponent, TealUIErrorComponent, TealUIFilterMenuComponent, TealUIHorizontalSelectBarComponent, TealUIInputComponent, TealUISpinnerComponent } from '@teal-ui';
import { BehaviorSubject, catchError, combineLatest, debounceTime, distinctUntilChanged, filter, map, of, shareReplay, startWith, switchMap, tap } from 'rxjs';
import { defaultParams } from '../default-parameters';
import { FinancialAssetCardComponent } from '../financial-asset-card/financial-asset-card.component';
import { FinancialAssetsParams, FinancialAssetStatus } from '../financial-assets.interface';
import { FinancialAssetsService } from '../financial-assets.service';
import { RefObjectService } from '@app/shared/services/local';

@UntilDestroy()
@Component({
    selector: 'do-financial-assets-grid',
    standalone: true,
    imports: [
        CommonModule,
        TranslateModule,
        TealUIHorizontalSelectBarComponent,
        TealUIErrorComponent,
        TealUISpinnerComponent,
        TealUIButtonComponent,
        TealUIButtonGroupComponent,
        TealUIFilterMenuComponent,
        TealUIInputComponent,
        FinancialAssetCardComponent,
    ],
    template: `
            <div class="tw-flex tw-justify-between tw-items-stretch tw-flex-wrap tw-gap-4 *:!tw-h-auto">
                <div class="tw-flex tw-gap-4 tw-items-stretch tw-flex-nowrap"> 
                
                    <tealui-button-group 
                        color="secondary"
                        border="all"
                        spacing="small"
                        class="tw-w-full sm:tw-w-fit"
                    >
                        <tealui-button 
                            ghost="true" 
                            size="medium" 
                            icon="monoGrid"
                            [active]="(status$ | async) === 'ACTIVE'"
                            [disabled]="(showLoading$ | async) === true || addActive === true"
                            (click)="updateQueryParameter('status', 'ACTIVE')"
                        >
                            <span translate>financialAssets.active</span>
                        </tealui-button>
                        <tealui-button
                            ghost="true" 
                            size="medium"
                            icon="monoArchive"
                            [active]="(status$ | async) === 'ARCHIVED'"
                            [disabled]="(showLoading$ | async) === true || addActive === true"
                            (click)="updateQueryParameter('status', 'ARCHIVED')"
                        >
                            <span translate>financialAssets.archiv</span>
                        </tealui-button>
                    </tealui-button-group>

                    <tealui-filter-menu
                        ghost="false"
                        color="secondary"    
                        icon="monoFilter"
                        [filter]="(unitIdFilter$ | async)" 
                        [value]="(unitId$ | async)"
                        (changed)="updateUnitIDFilter($event)"
                    />

                </div>

            
                <!-- 
                In order to be able to search, the implementation must still be carried out in the backend.
                -->
                <!--
                <div class="tw-flex tw-gap-4 tw-items-stretch tw-flex-nowrap">
                    <tealui-filter-menu
                        ghost="false"
                        color="secondary"    
                        icon="monoFilter"
                        [filter]="(unitIdFilter$ | async)" 
                        [value]="(unitId$ | async)"
                        (changed)="updateUnitIDFilter($event)"
                    />
                    <tealui-input
                        height="small"
                        class="search" 
                        leadingIcon="monoSearch"
                        [placeholder]="'financialAssets.search' | translate"
                    />
                </div>
                -->

                <tealui-button
                    class="!tw-w-full sm:!tw-w-fit"
                    color="primary"
                    size="medium"
                    [disabled]="(showLoading$ | async) === true || addActive === true"
                    icon="monoAdd"
                    (click)="add()"
                >
                    <span translate>financialAssets.addAsset</span>
                </tealui-button>    
            </div>
            <div class="tw-flex tw-items-center tw-justify-center tw-py-8">
                <!-- Loading -->
                @if ((showLoading$ | async) === true) {
                    <tealui-spinner />
                }
        
                <!-- Error -->
                <tealui-error [show]="(showError$ | async) === true" [message]="errorMessage$ | async" />

                <!-- Empty data -->
                <tealui-error
                    [show]="(showEmpty$ | async) === true"
                    image="/assets/images/financial-assets/EMPTY.png"
                    [message]="'financialAssets.noAssetsTitle' | translate"
                    [description]="'financialAssets.noAssetsDescription' | translate"
                />

                <!-- Empty data Archive -->
                <tealui-error
                    [show]="(showEmptyArchive$ | async) === true"
                    image="/assets/images/financial-assets/EMPTY.png"
                    [message]="'financialAssets.noAssetsArchived' | translate"
                />

                @if ((showData$ | async) === true) {
                    <div class="tw-flex-1 tw-grid tw-grid-cols-1 sm:tw-grid-cols-2 lg:tw-grid-cols-3 xl:tw-grid-cols-4 2xl:tw-grid-cols-5 tw-gap-8">
                        @for (item of data$ | async; track item.id) {
                            <do-financial-assets-card
                                [financialAsset]="item"
                                [active]="itemActive(item)"
                                (edit)="edit($event)"
                                (documents)="documents($event)"
                            />
                        }
                    </div>
                }
            </div>
    `,
})
export class FinancialAssetsGridComponent {

    loading$ = new BehaviorSubject<boolean>(true);

    error$ = new BehaviorSubject<Error | false>(false);
    hasError$ = this.error$.pipe(
        untilDestroyed(this),
        map((e) => e !== false),
    );
    errorMessage$ = this.error$.pipe(
        untilDestroyed(this),
        map((e) => {
            if (e === false) {
                return '';
            } else {
                return (e as Error).message ?? 'Error';
            }
        }),
    );

    status$ = this.queryParameter.listen('status').pipe(
        untilDestroyed(this),
        map((value) => stringParameter(value.status, defaultParams.status)),
    );

    pageInfo$ = new BehaviorSubject<PageInfo>(null);

    isArchive$ = this.status$.pipe(
        untilDestroyed(this),
        map((status) => status === FinancialAssetStatus.ARCHIVED),
    );

    unitId$ = this.queryParameter.listen('unitId').pipe(
        untilDestroyed(this),
        map((value) => value.unitId),
    );

    units$ = this.refObjectService.refObjects$.pipe(
        untilDestroyed(this),
        distinctUntilChanged(),
        map((refObjects) =>
            refObjects.map((refObject) => ({
                value: refObject.id.toString(),
                text: refObject.name ?? `${refObject.firstName} ${refObject.lastName}`,
            })),
        ),
    );

    unitIdFilter$ = this.units$.pipe(
        untilDestroyed(this),
        distinctUntilChanged(),
        map((units) =>
            new SelectFilterMenuConfig({
                resetLabel: this.translate.instant('actions.reset'),
                submitLabel: this.translate.instant('actions.submit'),
                searchable: true,
                multiple: false,
                options: signal(units),
                onReset: () => {
                    this.queryParameter.setParams({
                        unitId: defaultParams.unitId,
                        cursor: defaultParams.cursor,
                        pageType: defaultParams.pageType,
                    });
                },
            })));

    reload$ = new BehaviorSubject<number>(0);

    constructor(
        private service: FinancialAssetsService,
        private queryParameter: QueryParameterService<FinancialAssetsParams>,
        private router: Router,
        private activeRoute: ActivatedRoute,
        private translate: TranslateService,
        private refObjectService: RefObjectService,
    ) {
        this.router.events
            .pipe(
                untilDestroyed(this),
                filter(event => event instanceof NavigationEnd)
            )
            .subscribe((event: NavigationEnd) => {
                const urlAfterRedirects = event.urlAfterRedirects;

                if (urlAfterRedirects === '/wealth/financial-assets') {
                    this.reload$.next(this.reload$.value + 1);
                }
            });
    }

    // data
    data$ = combineLatest([this.reload$, this.queryParameter
        .listen(
            'unitId',
            'status',
            'sortBy',
            'sortDirection',
        )])
        .pipe(
            untilDestroyed(this),
            distinctUntilChanged(),
            map(([, params]) => {
                const unitId = numberParameter(params.unitId);
                const status = stringParameter(params.status, defaultParams.status);
                const cursor = stringParameter(params.cursor, defaultParams.cursor);
                const pageType = stringParameter(params.pageType, defaultParams.pageType);
                const limit = numberParameter(params.limit, defaultParams.limit);
                const sortBy = stringParameter(params.sortBy, defaultParams.sortBy);
                const sortDirection = stringParameter(params.sortDirection, defaultParams.sortDirection);

                return {
                    unitId,
                    status,
                    cursor,
                    pageType,
                    limit,
                    sortBy,
                    sortDirection,
                };
            }),
            tap(() => this.loading$.next(true)),
            switchMap((params) => {
                const fetchParams = params as FinancialAssetsParams;
                return this.service.fetchOverview(fetchParams);
            }),
            map(({ data, errors }) => {
                const hasError = errors !== undefined && errors.length > 0;
                if (hasError) this.error$.next(errors[0]);
                this.pageInfo$.next(data?.pageInfo);
                const n = data?.edges?.map((edge) => edge.node);
                return n ?? [];
            }),
            tap(() => this.loading$.next(false)),
            catchError((error) => {
                this.loading$.next(false);
                this.error$.next(error);
                return of([]);
            }),
            shareReplay(1),
        );

    // is true when data contains no items
    emptyData$ = this.data$.pipe(
        untilDestroyed(this),
        distinctUntilChanged(),
        map((data: []) => data.length === 0),
    );

    /* Display States */
    showLoading$ = this.loading$.pipe(
        switchMap((loading) =>
            loading
                ? [true]  // Wenn loading true, dann wird debounced
                : [false]  // Wenn loading false, wird es sofort übernommen
        ),
        debounceTime(300),  // Hier wird die Verzögerung für das true-Setzen festgelegt
        startWith(true)  // Stelle sicher, dass die Initialanzeige mit "true" beginnt
    );

    showError$ = combineLatest([
        this.isArchive$,
        this.showLoading$,
        this.hasError$,
    ]).pipe(
        untilDestroyed(this),
        map(([isArchive, loadingState, hasError]) => {
            return isArchive === false && loadingState === false && hasError === true;
        }),
    );

    showEmpty$ = combineLatest([
        this.isArchive$,
        this.showLoading$,
        this.hasError$,
        this.emptyData$
    ]).pipe(
        untilDestroyed(this),
        map(([isArchive, loadingState, hasError, emptyData]) => {
            return isArchive === false && loadingState === false && hasError === false && emptyData === true;
        }),
    );

    showEmptyArchive$ = combineLatest([
        this.isArchive$,
        this.showLoading$,
        this.hasError$,
        this.emptyData$
    ]).pipe(
        untilDestroyed(this),
        map(([isArchive, loadingState, hasError, emptyData]) => {
            return isArchive === true && loadingState === false && hasError === false && emptyData === true;
        }),
    );

    showData$ = combineLatest([
        this.isArchive$,
        this.showLoading$,
        this.hasError$,
        this.emptyData$,
    ]).pipe(
        untilDestroyed(this),
        map(([isArchive, loadingState, hasError, emptyData]) => {
            return isArchive === false && loadingState === false && hasError === false && emptyData === false;
        }),
    );

    // updates an query paramter in the url
    // this can trigger loading data
    updateQueryParameter(
        key: keyof FinancialAssetsParams,
        value: any, // eslint-disable-line @typescript-eslint/no-explicit-any
    ): void {
        const q = {
            [key]: value,
        };

        // reset page if one of the following parameters is changed
        if (['status', 'orderBy', 'order'].includes(key)) {
            // jump to first page
            q['cursor'] = null;
            q['pageType'] = null;
        }

        this.queryParameter.setParams(q);
    }

    get addActive(): boolean {
        // does the route contains add
        const route = this.activeRoute.snapshot.firstChild;
        return route && route.params?.id === 'add';
    }

    itemActive(item: FinancialAsset): boolean {
        const route = this.activeRoute.snapshot.firstChild;
        return route && route.params?.id === item.id;
    }

    add() {
        const queryParams = this.queryParameter.getParams();
        this.router.navigate(['wealth', 'financial-assets', 'add'], {
            queryParams,
            state: { referer: this.router.url }
        });
    }

    edit(id: number) {
        const queryParams = this.queryParameter.getParams();
        this.router.navigate(['wealth', 'financial-assets', id], {
            queryParams,
            state: { referer: this.router.url }
        });
    }

    documents(financialAssetId: number) {
        this.router.navigate(['documents', 'all_categories'], {
            queryParams: { financialAssetId },
            state: { referer: this.router.url }
        });
    }

    // Filter
    updateUnitIDFilter(unitId: string[]) {
        this.queryParameter.setParams({
            unitId: unitId.length === 0 ? defaultParams.unitId : Number(unitId[0]),
            cursor: defaultParams.cursor,
            pageType: defaultParams.pageType,
        });
    }
}