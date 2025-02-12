import { NgClass, NgIf, NgOptimizedImage } from '@angular/common';
import { Component, computed, OnInit, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { ComponentsModule } from '@app/shared/components/components.module';
import { CHART_COLORS } from '@app/shared/components/dashboard-chart-widget/chart-constants';
import { PageType, StockDataForSecurity } from '@app/shared/grapql/graphql-types';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
import {
  BankAccountHistoryAggregationInterval,
  DepotChartType,
  Securities,
} from '@app/shared/grapql/graphql-types/securities.type';
import { EnumBankType } from '@app/shared/models';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { BankAccountsGraphqlService } from '@app/shared/services/graphql/bank-accounts.graphql.service';
import { SecuritiesGraphqlService } from '@app/shared/services/graphql/securities.graphql.service';
import { UntilDestroy } from '@ngneat/until-destroy';
import { TranslateModule } from '@ngx-translate/core';
import { DepotChartComponent } from './depot-chart/depot-chart.component';
import { DepotDetailInformationComponent } from './depot-detail-information/depot-detail-information.component';
import { DepotSidebarComponent } from './depot-sidebar/depot-sidebar.component';

@UntilDestroy()
@Component({
  standalone: true,
  imports: [
    DepotSidebarComponent,
    TranslateModule,
    DepotChartComponent,
    NgClass,
    NgOptimizedImage,
    MatButton,
    NgIf,
    RouterLink,
    PipesModule,
    DepotDetailInformationComponent,
    ComponentsModule,
    MatProgressSpinner,
  ],
  templateUrl: './depot.component.html',
  styleUrls: ['./depot.component.scss'],
})
export class DepotComponent implements OnInit {
  protected readonly Number = Number;

  loading = true;

  activeTab = undefined;

  existStockChart = true;

  chartLoader = true;

  stocksAreEmpty = false;

  depots = signal<BankAccountsType[]>([]);

  securities = signal<Securities[]>([]);

  selectedSecurity = signal<Securities>(null);

  securitiesChart = signal<DepotChartType[]>([]);

  bankAccountsChart = signal<DepotChartType[]>([]);

  stockDataForSecurity = signal<StockDataForSecurity>(undefined);

  activeDepot = signal<string>(null);

  selectedDepot = computed(() => {
    return this.depots().find((x) => x.id === this.activeDepot());
  });

  lastStockData = computed(() => {
    return this.stockDataForSecurity()?.values.sort(
      (a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime(),
    )[0];
  });

  totalDepotsAmount = computed(() => {
    return this.depots().reduce((acc, value) => {
      return acc + value.balance;
    }, 0);
  });

  priceGainPercentage = computed(() => {
    return Number(this.stockDataForSecurity()?.metadata?.priceGain) * 100 || 0;
  });

  totalBankAccountsProfitOrLossValue = computed(() => {
    return this.depots().reduce((acc, value) => {
      return acc + value.changes.changesValue;
    }, 0);
  });

  totalBankAccountsProfitOrLossPercentage = computed(() => {
    return Number((this.totalBankAccountsProfitOrLossValue() / this.totalDepotsAmount()) * 100).toFixed(0);
  });

  protected readonly chart_colors = CHART_COLORS;

  private interval: BankAccountHistoryAggregationInterval = BankAccountHistoryAggregationInterval.DAYS_10;

  constructor(
    private securitiesGraphqlService: SecuritiesGraphqlService,
    private bankAccountsGraphqlService: BankAccountsGraphqlService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.getBankAccounts(this.interval);
    this.getActiveTab();
  }

  getBankAccountsChart(ids, interval = BankAccountHistoryAggregationInterval.DAYS_10) {
    this.securitiesGraphqlService
      .bankAccountHistoryChart({
        accountIds: ids,
        interval,
      })
      .subscribe((res) => {
        if (!this.activeTab) {
          this.chartLoader = false;
        }
        this.bankAccountsChart.update(() => res);
      });
  }

  getSecuritiesChart(id, interval, isin?: string) {
    this.securitiesGraphqlService
      .stockDataForSecurities({
        accountId: id.toString(),
        interval,
        isin,
      })
      .subscribe((data: { stockDataForSecurities: StockDataForSecurity }) => {
        if (data === null) {
          this.existStockChart = false;
        }
        if (data) {
          this.chartLoader = false;
          this.stockDataForSecurity.update(() => data.stockDataForSecurities);
        }
      });
  }

  getBankAccounts(interval = BankAccountHistoryAggregationInterval.DAYS_10) {
    this.bankAccountsGraphqlService.getBankConnections(interval).subscribe((res) => {
      this.depots.update(() =>
        res
          .flatMap((connection) => connection.bankAccounts)
          .filter((account) => account.type === EnumBankType.Security)
          .map((account, index) => {
            const colorIndex = index % this.chart_colors.length;
            return {
              ...account,
              color: this.chart_colors[colorIndex],
            };
          }),
      );
      if (!this.activeTab) {
        this.getBankAccountsChart(
          this.depots().map((x) => x.id),
          interval,
        );
      }
      this.loading = false;
    });
  }

  public changeTab(param = undefined) {
    this.chartLoader = true;
    if (param) {
      this.stockDataForSecurity.update(() => undefined);
      this.existStockChart = true;
    }
    const queryParams: Params = { tab: param };

    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams,
      queryParamsHandling: 'merge', // remove to replace all query params by provided
    });
  }

  getSecurities(id: number, interval: BankAccountHistoryAggregationInterval, selectByDefault: boolean) {
    this.securitiesGraphqlService
      .getSecurities(
        {
          accountIds: [id],
          pageContext: {
            pageSize: 10,
            pageType: PageType.Next,
            cursor: null,
          },
        },
        interval,
      )
      .subscribe((res) => {
        if (res) {
          if (res.length === 0) {
            this.stocksAreEmpty = true;
          }
          this.securities.update(() => res.map((x) => x.node));
          this.selectedSecurity.update(() => res[0]?.node);
          this.stocksAreEmpty = false;
          if (res[0]?.node.isin && selectByDefault) {
            this.getSecuritiesChart(Number(this.activeTab), this.interval, res[0]?.node.isin);
          }
        }
      });
  }

  private getActiveTab() {
    this.activatedRoute.queryParamMap.subscribe((params) => {
      this.activeTab = params.get('tab') ? params.get('tab') : undefined;
      this.activeDepot.update(() => this.activeTab);
      if (this.activeTab) {
        this.getSecurities(Number(this.activeTab), BankAccountHistoryAggregationInterval.DAYS_10, true);
      } else if (this.depots().length > 0) {
        this.getBankAccountsChart(
          this.depots().map((x) => x.id),
          BankAccountHistoryAggregationInterval.DAYS_10,
        );
      }
    });
  }

  onChangePeriod($event: BankAccountHistoryAggregationInterval) {
    this.interval = $event;
    this.chartLoader = true;
    this.getBankAccounts($event);
    if (this.activeTab) {
      this.getSecuritiesChart(Number(this.activeTab), this.interval, this.selectedSecurity().isin);
    }
  }

  onSelectSecurity($event: Securities) {
    this.chartLoader = true;
    this.selectedSecurity.update(() => $event);
    this.getSecuritiesChart(Number(this.activeTab), this.interval, this.selectedSecurity().isin);
  }
}
