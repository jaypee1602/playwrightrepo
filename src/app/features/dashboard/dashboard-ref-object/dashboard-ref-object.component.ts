import { Component, Injector, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PartnerType } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BehaviorSubject, combineLatest, distinctUntilChanged, filter, firstValueFrom, map, mergeMap, of, tap } from 'rxjs';
import { DashboardWidgetType } from './dashboard-ref-object.interface';
import { DashboardRefObjectService } from './dashboard-ref-object.service';

import { BalanceSheetWidgetFactory } from './widgets/balance-sheet-widget/balance-sheet-widget.component';
import { CostsWidgetFactory } from './widgets/costs-widget/costs-widget.component';
import { FinancialAssetsWidgetFactory } from './widgets/financial-assets-widget/financial-assets-widget.component';
import { OperatingResultWidgetFactory } from './widgets/operating-result-widget/operating-result-widget.component';
import { PartnerCreditorsWidgetFactory } from './widgets/partner-creditors-widget/partner-creditors-widget.component';
import { PartnerDebtorsWidgetFactory } from './widgets/partner-debtors-widget/partner-debtors-widget.component';
import { ProfitWidgetFactory } from './widgets/profit-widget/profit-widget.component';
import { SalesVolumeWidgetFactory } from './widgets/sales-volume-widget/sales-volume-widget.component';
import { BankAccountsOverviewWidgetFactory } from './widgets/bank-accounts-overview-widget/bank-accounts-overview-widget.component';
import { DashboardService } from '../dashboard.service';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { MatDialog } from '@angular/material/dialog';
import { AddWidgetDialogComponent } from './add-widget-dialog/add-widget-dialog.component';
import { types } from 'util';

const WidgetsFactoryMap = {
    [DashboardWidgetType.CREDITORS]: PartnerCreditorsWidgetFactory,
    [DashboardWidgetType.PROFIT]: ProfitWidgetFactory,
    [DashboardWidgetType.SALES_VOLUME]: SalesVolumeWidgetFactory,
    [DashboardWidgetType.COSTS]: CostsWidgetFactory,
    [DashboardWidgetType.BANK_ACCOUNTS_OVERVIEW]: BankAccountsOverviewWidgetFactory,
    [DashboardWidgetType.DEBTORS]: PartnerDebtorsWidgetFactory,
    [DashboardWidgetType.FINANCIAL_ASSETS]: FinancialAssetsWidgetFactory,
    [DashboardWidgetType.WHAT_HAVE_I_EARNED]: OperatingResultWidgetFactory,
    [DashboardWidgetType.ASSETS]: BalanceSheetWidgetFactory,
}

@Component({
    selector: 'do-dashboard-ref-object',
    templateUrl: './dashboard-ref-object.component.html',
    styleUrls: ['./dashboard-ref-object.component.scss'],
})
@UntilDestroy()
export class DashboardRefObjectComponent implements OnInit {

    public partnerType = PartnerType;

    loading$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(true);
    hasError$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
    widgets$: BehaviorSubject<any[]> = new BehaviorSubject<any[]>([]);

    constructor(
        private dashboardService: DashboardService,
        private router: Router,
        private service: DashboardRefObjectService,
        private activatedRoute: ActivatedRoute,
        private injector: Injector,
        private financialAssetsFacadeService: FinancialAssetsFacadeService,
        private dialog: MatDialog,
    ) { }

    get unitId() {
        return this.activatedRoute.paramMap.pipe(
            map(params => +params.get('id')),
        );
    }

    ngOnInit(): void {
        this.unitId
            .pipe(
                untilDestroyed(this),
                distinctUntilChanged(),
            )
            .subscribe((id) => {
                this.financialAssetsFacadeService.fetchFinancialAssets(id);
            });

        combineLatest([
            this.unitId,
            this.service.widgets$,
        ])
            .pipe(
                untilDestroyed(this),
                distinctUntilChanged(),
            )
            .subscribe(([unitId, data]) => {
                try {
                    // create the widgets
                    const widgets = data.widgets
                        .map(({ type, ...config }) => {
                            const factoryClass = WidgetsFactoryMap[type];
                            if (!factoryClass) {
                                console.log(`Widget factory for type ${type} not found`);
                                return null;
                            }

                            const factory = new factoryClass();

                            return ({
                                create: factory.create(),
                                injector: factory.injector(this.injector, unitId),
                                type,
                                config: {
                                    ...config,
                                    ...factory.meta(unitId),
                                }
                            })
                        }).filter((widget) => widget !== null);

                    // update the view
                    this.loading$.next(data.loading);
                    this.hasError$.next(data.hasError);
                    this.widgets$.next(widgets);
                } catch (error) {
                    console.error(error);
                    this.hasError$.next(true);
                    this.loading$.next(false);
                }

            });

        // listen to the query parameter addWidgets
        this.listenAddWidgets();

    }

    listenAddWidgets() {
        this.dashboardService.addWidgets$
            .pipe(
                untilDestroyed(this),
                distinctUntilChanged(),
                filter((addWidgets) => { return addWidgets }),
            )
            .subscribe(() => this.openAddWidgets());
    }

    async openAddWidgets() {
        const { widgets } = await firstValueFrom(this.service.widgets$);

        const dialogRef = this.dialog.open<AddWidgetDialogComponent, {
            types: (DashboardWidgetType)[],
            used: (string)[],
        }, (DashboardWidgetType[])>(AddWidgetDialogComponent, {
            width: "100dvw",
            maxWidth: "480px",
            data: {
                types: Object.values(DashboardWidgetType),
                used: widgets.map(({ type }) => type),
            }
        });

        dialogRef.afterClosed().subscribe(widgetTypes => {
            this.dashboardService.addWidgets$.next(false);

            if (widgetTypes && widgetTypes.length > 0) {
                this.service.addWidget(widgetTypes);
            }
        });
    }

    onReadMore(to: string) {
        this.router.navigateByUrl(to);

    }

    onRemoveWidget(type) {
        this.service.removeWidget(type);
    }

    editing$ = this.dashboardService.editing$;
}
