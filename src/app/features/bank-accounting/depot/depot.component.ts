import { Component, computed, OnInit, signal } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { SecuritiesGraphqlService } from '@app/shared/services/graphql/securities.graphql.service';
import { PageType } from '@app/shared/grapql/graphql-types';
import { TranslateModule } from '@ngx-translate/core';
import { DepotChartComponent } from '@app/features/bank-accounting/depot/depot-chart/depot-chart.component';
import { DepotSidebarComponent } from '@app/features/bank-accounting/depot/depot-sidebar/depot-sidebar.component';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { AsyncPipe, NgClass, NgIf, NgOptimizedImage } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { BankAccountsGraphqlService } from '@app/shared/services/graphql/bank-accounts.graphql.service';
import { EnumBankType } from '@app/shared/models';
import { BankAccountsType } from '@app/shared/grapql/graphql-types/bank.type';
import {
  BankAccountHistoryAggregationInterval,
  Securities,
  DepotChartType,
} from '@app/shared/grapql/graphql-types/securities.type';
import { PipesModule } from '@app/shared/pipes/pipes.module';
import { CHART_COLORS } from '@app/shared/components/dashboard-chart-widget/chart-constants';

@UntilDestroy()
@Component({
  standalone: true,
  imports: [
    DepotSidebarComponent,
    TranslateModule,
    DepotChartComponent,
    NgClass,
    NgOptimizedImage,
    AsyncPipe,
    MatButton,
    MatIcon,
    MatProgressSpinner,
    NgIf,
    RouterLink,
    PipesModule,
  ],
  templateUrl: './depot.component.html',
  styleUrls: ['./depot.component.scss'],
})
export class DepotComponent implements OnInit {
  protected readonly Number = Number;

  loading = true;

  activeTab = undefined;

  depots = signal<BankAccountsType[]>([]);

  securities = signal<Securities[]>([]);

  securitiesChart = signal<DepotChartType[]>([]);

  bankAccountsChart = signal<DepotChartType[]>([]);

  activeDepot = signal<string>(null);

  depotBalance = computed(() => {
    return this.depots().find((x) => x.id === this.activeDepot()).balance;
  });

  totalDepotsAmount = computed(() => {
    return this.depots().reduce((acc, value) => {
      return acc + value.balance;
    }, 0);
  });

  totalSecuritiesProfitOrLossValue = computed(() => {
    return this.securities()[0]?.changes.changesValue;
  });

  totalSecuritiesProfitOrLossPercentage = computed(() => {
    return Number(this.securities()[0]?.changes.changesPercentage) * 100 || 0;
  });

  totalBankAccountsProfitOrLossValue = computed(() => {
    return this.depots().reduce((acc, value) => {
      return acc + value.changes.changesValue;
    }, 0);
  });

  totalBankAccountsProfitOrLossPercentage = computed(() => {
    return (
      this.depots().reduce((acc, value) => {
        return acc + value.changes.changesPercentage;
      }, 0) * 100
    );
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
        this.bankAccountsChart.update(() => res);
      });
  }

  getSecuritiesChart(id, interval) {
    this.securitiesGraphqlService
      .securityHistoryChart({
        accountIds: [id],
        interval,
      })
      .subscribe((res) => {
        this.securitiesChart.update(() => res);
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
      this.getBankAccountsChart(
        this.depots().map((x) => x.id),
        interval,
      );
      this.loading = false;
    });
  }

  public changeTab(param = undefined) {
    const queryParams: Params = { tab: param };

    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams,
      queryParamsHandling: 'merge', // remove to replace all query params by provided
    });
  }

  getSecurities(id: number, interval = BankAccountHistoryAggregationInterval.DAYS_10) {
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
        this.securities.update(() => res.map((x) => x.node));
      });
  }

  private getActiveTab() {
    this.activatedRoute.queryParamMap.subscribe((params) => {
      this.activeTab = params.get('tab') ? params.get('tab') : undefined;
      this.activeDepot.update(() => this.activeTab);
      if (this.activeTab) {
        this.getSecurities(Number(this.activeTab));
        this.getSecuritiesChart(Number(this.activeTab), this.interval);
      }
    });
  }

  onChangePeriod($event: BankAccountHistoryAggregationInterval) {
    this.interval = $event;
    this.getBankAccounts($event);
    if (this.activeTab) {
      this.getSecuritiesChart(Number(this.activeTab), $event);
      this.getSecurities(Number(this.activeTab), $event);
    }
  }
}
