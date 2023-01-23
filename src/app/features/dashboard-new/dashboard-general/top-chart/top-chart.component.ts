import { Component } from '@angular/core';
import { AmountChartData } from '@app/shared/components/dashboard-chart-widget/dashboard-chart-widget.component';

@Component({
  selector: 'do-top-chart',
  templateUrl: './top-chart.component.html',
  styleUrls: ['./top-chart.component.scss'],
})
export class TopChartComponent {
  public mockTopChartData: AmountChartData[] = [
    {
      id: 2,
      amount: 7800000,
      growthRate: 1.5,
      yearRatePeriod: {
        months: [1, 2, 3, 4, 5],
        amounts: [10, 30, 30, 40, 50],
      },
    },
    {
      id: 3,
      amount: 7400000,
      growthRate: 1.5,
      yearRatePeriod: {
        months: [1, 2, 3, 4, 5],
        amounts: [10, 20, 10, 30, 50],
      },
    },
    {
      id: 4,
      amount: 7200000,
      growthRate: 1.5,
      yearRatePeriod: {
        months: [1, 2, 3, 4, 5],
        amounts: [10, 30, 20, 60, 50],
      },
    },
  ];
}
