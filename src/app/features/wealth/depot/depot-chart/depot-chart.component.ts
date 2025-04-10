import { Component, effect, input, OnInit, output, ViewChild } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import {
  CHART_COLORS,
  DEPOT_CHART_OPTIONS,
  GraphqlIntervalToChart,
  translateThisLabel,
} from '@app/shared/components/dashboard-chart-widget/chart-constants';
import { BaseChartDirective, NgChartsModule } from 'ng2-charts';
import {
  BankAccountHistoryAggregationInterval,
  DepotChartType,
  StockDataForSecuritiesMetadata,
  StockDataForSecuritiesValues,
} from '@app/shared/grapql/graphql-types/securities.type';
import { NgClass } from '@angular/common';
import 'chartjs-adapter-moment';
import 'chartjs-adapter-date-fns';
import { TranslateService } from '@ngx-translate/core';
import { BankAccountsType } from '@app/shared/grapql/graphql-types';
import { LocalizedCurrencyPipe } from '@app/shared/pipes/localized-currency.pipe';
import { LanguageService } from '@app/shared/services/local';
import { LocalizedDatePipe } from '@app/shared/pipes/localized-date.pipe';

@UntilDestroy()
@Component({
  standalone: true,
  selector: 'do-depot-chart',
  imports: [NgChartsModule, NgClass],
  providers: [LanguageService, LocalizedCurrencyPipe, LocalizedDatePipe],
  templateUrl: './depot-chart.component.html',
  styleUrls: ['./depot-chart.component.scss'],
})
export class DepotChartComponent implements OnInit {
  @ViewChild(BaseChartDirective) chart: BaseChartDirective;

  changePeriodOutput = output<BankAccountHistoryAggregationInterval>();

  selectedDepot = input<string>();

  stockChart = input<StockDataForSecuritiesValues[]>([]);

  metaData = input<StockDataForSecuritiesMetadata>();

  bankAccountsChart = input<DepotChartType[]>([]);

  depots = input<BankAccountsType[]>([]);

  public lineChartData: ChartConfiguration<'line'>['data'];

  public lineChartOptions: ChartOptions<'line'>;

  protected readonly chart_colors = CHART_COLORS;

  lineChartType = 'scatter';

  activePeriod = BankAccountHistoryAggregationInterval.DAYS_10;

  period = [
    {
      value: BankAccountHistoryAggregationInterval.DAYS_10,
      label: this.translateService.instant('views.depot.chartMenu.d10'),
    },
    {
      value: BankAccountHistoryAggregationInterval.MONTHS_1,
      label: this.translateService.instant('views.depot.chartMenu.m1'),
    },
    {
      value: BankAccountHistoryAggregationInterval.MONTHS_3,
      label: this.translateService.instant('views.depot.chartMenu.m3'),
    },
    {
      value: BankAccountHistoryAggregationInterval.MONTHS_6,
      label: this.translateService.instant('views.depot.chartMenu.m6'),
    },
    {
      value: BankAccountHistoryAggregationInterval.YEARS_1,
      label: this.translateService.instant('views.depot.chartMenu.y1'),
    },
    {
      value: BankAccountHistoryAggregationInterval.YEARS_5,
      label: this.translateService.instant('views.depot.chartMenu.y5'),
    },
  ];

  constructor(
    private translateService: TranslateService,
    private localizedCurrencyPipe: LocalizedCurrencyPipe,
    private localizedDatePipe: LocalizedDatePipe,
  ) {
    effect(() => {
      this.setChart();
    });
  }

  ngOnInit() {
    this.setChart();
  }

  setChart() {
    const currency = this.selectedDepot() ? this.metaData()?.currency : this.depots()[0].currency;
    this.lineChartOptions = {
      ...DEPOT_CHART_OPTIONS,
      plugins: {
        ...DEPOT_CHART_OPTIONS.plugins,
        tooltip: {
          ...DEPOT_CHART_OPTIONS.plugins.tooltip,
          callbacks: {
            label: (context) => {
              return this.localizedDatePipe.transform(context.parsed.x.toString());
            },
            title: (tooltipItems) => {
              return this.localizedCurrencyPipe.transform(tooltipItems[0].parsed.y, currency);
            },
          },
        },
      },
      scales: {
        ...DEPOT_CHART_OPTIONS.scales,
        y: {
          ...DEPOT_CHART_OPTIONS.scales.y,
          ticks: {
            ...DEPOT_CHART_OPTIONS.scales.y.ticks,
            callback: (value) => {
              return this.localizedCurrencyPipe.transform(Number(value), currency);
            },
          },
        },
      },
    };
    this.formatDatesXAxis(GraphqlIntervalToChart[this.activePeriod]);

    if (!this.selectedDepot()) {
      // general chart
      this.lineChartData = {
        labels: this.bankAccountsChart().map((item) => item.date),
        datasets: this.depots().map((depot) => {
          return {
            data: this.bankAccountsChart()
              .filter((item) => item.accountId === depot.id)
              .map((item) => item.value),
            tension: 0,
            borderColor: depot.color,
            pointBackgroundColor: depot.color,
          };
        }),
      };
    } else {
      // chart for each stock
      // find color  code according to Bank account
      const color = '#8FCCB9';
      let gradient: CanvasGradient;
      if (this.chart?.chart) {
        const { ctx } = this.chart.chart;
        gradient = ctx.createLinearGradient(0, 25, 0, 300);
        gradient.addColorStop(0, this.hex2rgba(color, 0.3));
        gradient.addColorStop(0.35, this.hex2rgba(color, 0.1));
        gradient.addColorStop(0.5, this.hex2rgba(color, 0));
      }
      const sortedValues = this.stockChart()?.sort(
        (a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime(),
      );
      this.lineChartData = {
        labels: sortedValues.map((item) => item.datetime.substring(0, 10)),
        datasets: [
          {
            fill: true,
            backgroundColor: gradient,
            pointBackgroundColor: this.hex2rgba(color, 1),
            borderColor: this.hex2rgba(color, 1),
            data: sortedValues.map((item) => item.value),
          },
        ],
      };
    }
  }

  hex2rgba(hex: string, alpha = 1) {
    const [r, g, b] = hex.match(/\w\w/g).map((x) => parseInt(x, 16));
    return `rgba(${r},${g},${b},${alpha})`;
  }

  setActivePeriod(period: BankAccountHistoryAggregationInterval) {
    this.activePeriod = period;
    this.changePeriodOutput.emit(period);
    this.changeTimeUnit(this.lineChartOptions, GraphqlIntervalToChart[period]);
  }

  changeTimeUnit(lineChartOptions, interval: GraphqlIntervalToChart) {
    const updatedOptions = { ...lineChartOptions };
    updatedOptions.scales.x.time.unit = interval;
    return updatedOptions;
  }

  formatDatesXAxis(interval: GraphqlIntervalToChart) {
    const lang = localStorage.getItem('language');
    this.lineChartOptions.scales.x.ticks.callback = (item) => {
      if (interval === GraphqlIntervalToChart.DAYS_10) {
        return this.localizedDatePipe.transform(new Date(item).toISOString());
      }
      return lang === 'de' ? translateThisLabel(item) : item;
    };
  }
}
