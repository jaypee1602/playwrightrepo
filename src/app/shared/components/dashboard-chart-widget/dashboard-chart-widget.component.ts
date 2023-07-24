import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { UtilsService } from '@app/shared/services/local';
import { ChartConfiguration, CoreChartOptions } from 'chart.js';
import { _DeepPartialObject } from 'chart.js/types/utils';
import { Router } from '@angular/router';
import { routesList } from '@app/shared/constants';
import { LINE_CHART_OPTION } from './chart-constants';

export interface AmountChartData {
  refObjectId: number;
  totalAmount: number;
  growthRate: number;
  yearRatePeriod: {
    months: number[];
    amounts: number[];
  };
}

@Component({
  selector: 'do-dashboard-chart-widget',
  templateUrl: './dashboard-chart-widget.component.html',
  styleUrls: ['./dashboard-chart-widget.component.scss'],
})
export class DashboardChartWidgetComponent implements OnInit, OnChanges {
  @Input() public title: string;

  @Input() public refObjectId: number;

  @Input() public borderColor: string;

  @Input() public backgroundColor: string;

  @Input() public chartData: AmountChartData;

  @Input() public isLoading: boolean;

  public growthRateDynamics: boolean;

  public lineChartData: ChartConfiguration<'line'>['data'];

  public lineChartOptions: _DeepPartialObject<CoreChartOptions<'line'>>;

  readonly currentYear = this.utilsService.currentYearAsNumber();

  constructor(private utilsService: UtilsService, private router: Router) {}

  public ngOnInit(): void {
    this.lineChartOptions = LINE_CHART_OPTION;
  }

  public ngOnChanges({ isLoading }: SimpleChanges): void {
    if (!isLoading?.currentValue) {
      this.growthRateDynamics = this.chartData ? this.getGrowthRateDynamics(this.chartData) : false;
      this.lineChartData = this.chartData
        ? this.createlineChart(this.chartData, this.borderColor, this.backgroundColor)
        : null;
    }
  }

  private createlineChart(
    chartData: AmountChartData,
    borderColor: string,
    backgroundColor: string,
  ): ChartConfiguration<'line'>['data'] {
    const { yearRatePeriod } = chartData;
    return {
      labels: yearRatePeriod?.months,
      datasets: [
        {
          fill: true,
          borderColor,
          backgroundColor,
          data: yearRatePeriod?.amounts,
        },
      ],
    };
  }

  private getGrowthRateDynamics(chartData: AmountChartData): boolean {
    const { yearRatePeriod } = chartData;
    const amounts = yearRatePeriod?.amounts;
    return amounts[amounts.length - 1] >= amounts[amounts.length - 2];
  }

  public navigateToTab() {
    if (this.refObjectId) {
      this.router.navigate([`${routesList.dashboard}/${this.refObjectId}`]);
    }
  }
}
