import { Component, input, OnInit, ViewChild, effect, output, HostListener } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import {
  ALL_DEPOT_CHART,
  CHART_COLORS,
  DEPOT_CHART,
  GraphqlIntervalToChart,
} from '@app/shared/components/dashboard-chart-widget/chart-constants';
import { BaseChartDirective, NgChartsModule } from 'ng2-charts';
import {
  BankAccountHistoryAggregationInterval,
  DepotChartType,
} from '@app/shared/grapql/graphql-types/securities.type';
import { NgClass } from '@angular/common';
import 'chartjs-adapter-moment';
import 'chartjs-adapter-date-fns';
import { TranslateService } from '@ngx-translate/core';
import { BankAccountsType } from '@app/shared/grapql/graphql-types';

@UntilDestroy()
@Component({
  standalone: true,
  selector: 'do-depot-chart',
  imports: [NgChartsModule, NgClass],
  templateUrl: './depot-chart.component.html',
  styleUrls: ['./depot-chart.component.scss'],
})
export class DepotChartComponent implements OnInit {
  @ViewChild(BaseChartDirective) chart: BaseChartDirective;

  onChangePeriod = output<BankAccountHistoryAggregationInterval>();

  selectedDepot = input<string>();

  securitiesChart = input<DepotChartType[]>([]);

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

  constructor(private translateService: TranslateService) {
    effect(() => {
      this.setChart();
    });
  }

  ngOnInit() {
    this.setChart();
  }

  setChart() {
    if (!this.selectedDepot()) {
      // general chart
      this.lineChartOptions = ALL_DEPOT_CHART;
      this.lineChartData = {
        labels: this.bankAccountsChart().map((item) => item.date),
        datasets: this.depots().map((depot) => {
          return {
            data: this.bankAccountsChart()
              .filter((item) => item.accountId === depot.id)
              .map((item) => item.value),
            tension: 0,
            borderColor: depot.color,
          };
        }),
      };
    } else {
      // chart for each tab
      // find color  code according to Bank account
      const { color } = this.depots().find((depot) => depot.id === this.selectedDepot());
      let gradient: CanvasGradient;
      if (this.chart?.chart) {
        const { ctx } = this.chart.chart;
        gradient = ctx.createLinearGradient(0, 25, 0, 300);
        gradient.addColorStop(0, this.hex2rgba(color, 0.5));
        gradient.addColorStop(0.35, this.hex2rgba(color, 0.25));
        gradient.addColorStop(1, this.hex2rgba(color, 0));
      }
      // chart config for securities account
      this.lineChartOptions = DEPOT_CHART;
      this.lineChartData = {
        labels: this.securitiesChart().map((item) => item.date),
        datasets: [
          {
            fill: true,
            backgroundColor: gradient,
            pointBackgroundColor: this.hex2rgba(color, 1),
            borderColor: this.hex2rgba(color, 1),
            data: this.securitiesChart().map((item) => item.value),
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
    this.onChangePeriod.emit(period);
    this.changeTimeUnit(this.lineChartOptions, GraphqlIntervalToChart[period]);
  }

  changeTimeUnit(lineChartOptions, unit: GraphqlIntervalToChart) {
    const updatedOptions = { ...lineChartOptions };
    updatedOptions.scales.x.time.unit = unit;
    return updatedOptions;
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    console.warn(event);
    this.chart.chart.resize();
  }
}
