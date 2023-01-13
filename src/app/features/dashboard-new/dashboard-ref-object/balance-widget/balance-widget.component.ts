import { Component, Input, OnChanges, OnInit } from '@angular/core';
import { AmountChartData } from '@app/shared/components/dashboard-chart-widget/dashboard-chart-widget.component';

@Component({
  selector: 'do-balance-widget',
  templateUrl: './balance-widget.component.html',
  styleUrls: ['./balance-widget.component.scss'],
})
export class BalanceWidgetComponent implements OnChanges {
  @Input() public refObjectId: number;

  public mockWinAmountWidget: AmountChartData[];

  public mockCostAmountWidget: AmountChartData[];

  public mockRevenueAmountWidget: AmountChartData[];

  public ngOnChanges(): void {
    this.mockRevenueAmountWidget = [
      {
        id: this.refObjectId,
        amount: 8200000,
        growthRate: 1.5,
        yearRatePeriod: {
          months: [1, 2, 3, 4, 5],
          amounts: [10, 30, 30, 40, 50],
        },
      },
    ];

    this.mockWinAmountWidget = [
      {
        // eslint-disable-next-line no-plusplus
        id: ++this.refObjectId,
        amount: 5200000,
        growthRate: 1.5,
        yearRatePeriod: {
          months: [1, 2, 3, 4, 5],
          amounts: [30, 50, 10, 40, 80],
        },
      },
    ];

    this.mockCostAmountWidget = [
      {
        id: this.refObjectId,
        amount: 6800000,
        growthRate: 1.5,
        yearRatePeriod: {
          months: [1, 2, 3, 4, 5],
          amounts: [90, 10, 20, 40, 10],
        },
      },
    ];
  }
}
