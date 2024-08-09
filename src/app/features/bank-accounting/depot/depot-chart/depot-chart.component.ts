import { Component, OnInit } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';
import { ChartConfiguration, CoreChartOptions } from 'chart.js';
import { _DeepPartialObject } from 'chart.js/types/utils';
import {
  LINE_CHART_OPTION_DEPOT,
  LINE_CHART_OPTION_DEPOT2,
} from '@app/shared/components/dashboard-chart-widget/chart-constants';
import { NgChartsModule } from 'ng2-charts';

@UntilDestroy()
@Component({
  standalone: true,
  selector: 'do-depot-chart',
  imports: [NgChartsModule],
  templateUrl: './depot-chart.component.html',
  styleUrls: ['./depot-chart.component.scss'],
})
export class DepotChartComponent implements OnInit {
  public lineChartData: ChartConfiguration<'line'>['data'];

  public lineChartOptions: _DeepPartialObject<CoreChartOptions<'line'>>;

  public lineChartData2: ChartConfiguration<'line'>['data'];

  public lineChartOptions2: _DeepPartialObject<CoreChartOptions<'line'>>;

  ngOnInit() {
    this.lineChartOptions = LINE_CHART_OPTION_DEPOT;
    this.lineChartOptions2 = LINE_CHART_OPTION_DEPOT2;
    this.lineChartData2 = {
      datasets: [
        {
          fill: true,
          backgroundColor: 'rgb(255, 99, 132)',
          borderColor: 'rgba(255, 99, 132, 0.2)',
          data: [
            { x: 5, y: 7 },
            { x: 10, y: 24 },
            { x: 15, y: 11 },
            { x: 20, y: 57 },
            { x: 25, y: 4 },
          ],
        },
      ],
    };
    this.lineChartData = {
      labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
      datasets: [
        {
          data: [1, 1, 4, 5, 5, 3, 1],
          label: 'Competitor 1',
          fill: false,
          tension: 0,
        },
        {
          data: [1, 1, 4, 5, 5, 3, 1],
          label: 'Competitor 2',
          fill: false,
          tension: 0,
        },
        {
          data: [1, 1, 4, 5, 5, 3, 1],
          label: 'Competitor 3',
          fill: false,
          tension: 0,
        },
        {
          data: [1, 1, 4, 5, 5, 3, 1],
          label: 'Competitor 4',
          fill: false,
          tension: 0,
        },
        { data: [5, 5, 5, 2, 1, 3, 3], label: 'ACME', fill: false, tension: 0 },
      ],
    };
  }
}
