import { Component, HostBinding, Injector, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PartnerType } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import {
  BehaviorSubject,
  combineLatest,
  distinctUntilChanged,
  filter,
  firstValueFrom,
  map,
  pairwise,
  shareReplay,
  tap,
} from 'rxjs';
import { DashboardWidgetType, WidgetDescriptor } from './dashboard-ref-object.interface';
import { DashboardRefObjectService } from './dashboard-ref-object.service';

import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { FinancialAssetsFacadeService } from '@app/shared/services/facade/financial-assets-facade.service';
import { DashboardService } from '../dashboard.service';
import { AddWidgetDialogComponent } from './add-widget-dialog/add-widget-dialog.component';
import { BalanceSheetWidgetFactory } from './widgets/balance-sheet-widget/balance-sheet-widget.component';
import { BankAccountsOverviewWidgetFactory } from './widgets/bank-accounts-overview-widget/bank-accounts-overview-widget.component';
import { CostsWidgetFactory } from './widgets/costs-widget/costs-widget.component';
import { FinancialAssetsWidgetFactory } from './widgets/financial-assets-widget/financial-assets-widget.component';
import { OperatingResultWidgetFactory } from './widgets/operating-result-widget/operating-result-widget.component';
import { PartnerCreditorsWidgetFactory } from './widgets/partner-creditors-widget/partner-creditors-widget.component';
import { PartnerDebtorsWidgetFactory } from './widgets/partner-debtors-widget/partner-debtors-widget.component';
import { ProfitWidgetFactory } from './widgets/profit-widget/profit-widget.component';
import { SalesVolumeWidgetFactory } from './widgets/sales-volume-widget/sales-volume-widget.component';
import { LocalizedCurrencyPipe } from '@app/shared/pipes/localized-currency.pipe';
import { LocalizedDatePipe } from '@app/shared/pipes/localized-date.pipe';
import { LanguageService } from '@app/shared/services/local';
import { CommonModule } from '@angular/common';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { TranslateModule } from '@ngx-translate/core';
import { DndModule } from 'ngx-drag-drop';
import { TealUIButtonComponent, TealUIErrorComponent, TealUISkeletonComponent } from '@teal-ui';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { EmptyWidgetComponent } from './common/empty-widget/empty-widget.component';
import { SharedModule } from '@app/shared/shared.module';
import { CardViewModule } from '@app/shared/components/card-view/card-view.module';
import { DashboardGeneralModule } from '../dashboard-general/dashboard-general.module';
import { StructureWidgetModule } from '@app/shared/components/structure-widget/structure-widget.module';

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
};

@Component({
  selector: 'do-dashboard-ref-object',
  standalone: true,
  imports: [
    CommonModule,
    SharedModule,
    TranslateModule,
    PipesModule,
    CardViewModule,
    DashboardGeneralModule,
    DndModule,
    StructureWidgetModule,
    TealUISkeletonComponent,
    TealUIErrorComponent,
    TealUIButtonComponent,
    MatProgressSpinnerModule,
    MatDialogModule,
    EmptyWidgetComponent,
  ],
  providers: [LanguageService, LocalizedCurrencyPipe, LocalizedDatePipe, DashboardRefObjectService],
  templateUrl: './dashboard-ref-object.component.html',
  styleUrls: ['./dashboard-ref-object.component.scss'],
})
@UntilDestroy()
export class DashboardRefObjectComponent implements OnInit {
  public partnerType = PartnerType;

  loading$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(true);
  hasError$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  // This list saves the widgets that are currently being moved
  widgetsOnDrag$: BehaviorSubject<string[]> = new BehaviorSubject<string[]>([]);

  // This list saves the order of the widgets so that they can be overwritten if the user rearranges the widgets.
  widgetsOrder$: BehaviorSubject<string[]> = new BehaviorSubject<string[]>([]);

  constructor(
    private dashboardService: DashboardService,
    private router: Router,
    private service: DashboardRefObjectService,
    private activatedRoute: ActivatedRoute,
    private injector: Injector,
    private financialAssetsFacadeService: FinancialAssetsFacadeService,
    private dialog: MatDialog,
    private localizedCurrencyPipe: LocalizedCurrencyPipe,
    private localizedDatePipe: LocalizedDatePipe,
  ) { }

  get unitId() {
    return this.activatedRoute.paramMap.pipe(map((params) => +params.get('id')));
  }

  // dashboard global editing state
  editing$ = this.dashboardService.editing$;

  @HostBinding('class') get classes(): string {
    return this.editing$.value ? 'editing' : '';
  }

  ngOnInit(): void {
    // legacy
    this.unitId.pipe(untilDestroyed(this), distinctUntilChanged()).subscribe((id) => {
      this.financialAssetsFacadeService.fetchFinancialAssets(id);
    });

    // loading trigger
    // TODO: make this better
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    this._widgets$.subscribe(() => { });

    // listen to the query parameter addWidgets
    this.listenAddWidgets();

    // listen to stop editing to save widgets
    this.listenStopEditing();
  }

  _widgets$ = combineLatest([this.unitId, this.service.widgets$]).pipe(
    untilDestroyed(this),
    distinctUntilChanged(),
    tap(() => this.loading$.next(true)),
    map(([unitId, data]) => {
      const widgets = data.widgets
        .map(({ type, ...config }) => {
          // use a factory to create a widget dynmicly with type and config

          const factoryClass = WidgetsFactoryMap[type];
          if (!factoryClass) {
            return null;
          }

          const factory = new factoryClass();

          return {
            create: factory.create(),
            injector: factory.injector(this.injector, unitId),
            type,
            dnd: {
              type: `${type}`,
              order: config.orderIndex,
            },
            config: {
              ...config,
              ...factory.meta(unitId),
            },
          };
        })
        .filter((widget) => widget !== null)
        .sort((a, b) => a.dnd.order - b.dnd.order);

      return widgets;
    }),
    tap((widgets) => {
      // store the current order
      this.widgetsOrder$.next(Object.values(widgets.map((w) => w.type)));
    }),
    tap(() => this.loading$.next(false)),
  );

  widgets$ = combineLatest([this.widgetsOnDrag$, this.widgetsOrder$, this._widgets$]).pipe(
    untilDestroyed(this),
    map(([, order, widgets]) => {
      return (
        widgets
          // overwrite order with local order
          .map((w) => ({ ...w, dnd: { type: w.dnd.type, order: order.indexOf(w.dnd.type) } }))
          .sort((a, b) => a.dnd.order - b.dnd.order)
      );
    }),
    shareReplay(1), // this is required to load data at
  );

  listenAddWidgets() {
    this.dashboardService.addWidgets$
      .pipe(
        untilDestroyed(this),
        distinctUntilChanged(),
        filter((addWidgets) => {
          return addWidgets;
        }),
      )
      .subscribe(() => this.openAddWidgets());
  }

  listenStopEditing() {
    // save widgets when editing is stopped
    this.dashboardService.editing$
      .pipe(
        untilDestroyed(this),
        pairwise(),
        filter(([previous, current]) => previous === true && current === false),
      )
      .subscribe(async () => {
        const _widgets = await firstValueFrom(this.widgets$);

        const widgets: WidgetDescriptor[] = _widgets.map((w) => ({
          type: w.type,
          width: w.config.width,
          orderIndex: w.dnd.order,
        }));

        this.service.saveWidgets(widgets);
      });
  }

  async openAddWidgets() {
    const { widgets } = await firstValueFrom(this.service.widgets$);

    const dialogRef = this.dialog.open<
      AddWidgetDialogComponent,
      {
        types: DashboardWidgetType[];
        used: string[];
      },
      DashboardWidgetType[]
    >(AddWidgetDialogComponent, {
      width: '100dvw',
      maxWidth: '480px',
      data: {
        types: Object.values(DashboardWidgetType),
        used: widgets.map(({ type }) => type),
      },
    });

    dialogRef.afterClosed().subscribe((widgetTypes) => {
      this.dashboardService.addWidgets$.next(false);

      if (widgetTypes && widgetTypes.length > 0) {
        this.service.addWidget(widgetTypes);
      }
    });
  }

  onReadMore(to: string) {
    this.router.navigateByUrl(
      to,
      { state: { referer: this.router.url } }
    );
  }

  onRemoveWidget(type) {
    this.service.removeWidget(type);
  }

  onDragged(dnd) {
    const old = this.widgetsOnDrag$.value;
    this.widgetsOnDrag$.next([...old, dnd.type]);
  }

  onDrop(dnd) {
    // store dropped widget a the order overwrite list
    let order = this.widgetsOrder$.value;
    order = order.filter((t) => t !== dnd.data.type);
    order.splice(dnd.index, 0, dnd.data.type);
    this.widgetsOrder$.next(order);
  }

  // only show add button when editing is active and widgets types left to add
  canAdd$ = combineLatest([this.editing$, this.widgets$]).pipe(
    untilDestroyed(this),
    distinctUntilChanged(),
    map(([editing, widgets]) => {
      const typesCount = Object.values(DashboardWidgetType).length;
      return editing && widgets.length !== typesCount;
    }),
  );
}
