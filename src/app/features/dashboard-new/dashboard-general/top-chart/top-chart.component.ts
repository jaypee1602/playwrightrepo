import { Component } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { LINE_CHART_OPTION } from './chart-constants';

@Component({
  selector: 'do-top-chart',
  templateUrl: './top-chart.component.html',
  styleUrls: ['./top-chart.component.scss'],
})
export class TopChartComponent {
  public lineChartOptions = LINE_CHART_OPTION;

  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],

    datasets: [
      {
        data: [65, 59, 80, 81, 56, 55, 40],
        fill: true,
        borderColor: '#6C9190',
        backgroundColor: 'rgba(6, 89, 85, 0.25)',
        // borderWidth: 1.5,
      },
    ],
  };
}
