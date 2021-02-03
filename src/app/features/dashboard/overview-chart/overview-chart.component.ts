import { TranslateService } from '@ngx-translate/core';
import {Component, OnInit, ViewChild} from '@angular/core';
import {ChartDataSets, ChartOptions} from 'chart.js';
import {BaseChartDirective, Label} from 'ng2-charts';

@Component({
  selector: 'do-overview-chart',
  templateUrl: './overview-chart.component.html'
})
export class OverviewChartComponent implements OnInit {

  lineChartData: ChartDataSets[] = [
    {data: [17, 23, 15, 14, 18, 19, 11], label: this.translate('views.dashBoard.netIncome')},
    {data: [48, 36, 65, 67, 38, 36, 29], label: this.translate('views.dashBoard.expenses')},
    {data: [65, 59, 80, 81, 56, 55, 40], label: this.translate('views.dashBoard.income')}
  ];

  lineChartLabels: Label[] = [this.translate('months.1'), this.translate('months.2'), this.translate('months.3'), this.translate('months.4'), this.translate('months.5'), this.translate('months.6'), this.translate('months.7')];
  lineChartLegend = true;
  lineChartType = 'line';

  lineChartOptions: (ChartOptions & { annotation: any }) = {
    responsive: true,
    scales: {
      // We use this empty structure as a placeholder for dynamic theming.
      xAxes: [{}],
      yAxes: [
        {
          id: 'y-axis-0',
          position: 'left',
        }
      ]
    },
    annotation: {
      annotations: [
        {
          type: 'line',
          mode: 'vertical',
          scaleID: 'x-axis-0',
          value: 'March',
          borderWidth: 2,
          label: {
            enabled: true,
            content: 'LineAnno'
          }
        },
      ],
    },
  };

  @ViewChild(BaseChartDirective, {static: true}) chart: BaseChartDirective;

  private generateNumber(i: number) {
    return Math.floor((Math.random() * (i < 2 ? 100 : 1000)) + 1);
  }

  chartHovered({event, active}: { event: MouseEvent, active: {}[] }): void {
    console.log(event, active);
  }

  translate(key: string): string {
    return this.translateService.instant(key);
  }

  constructor(private translateService: TranslateService) {
  }

  ngOnInit() {
  }

}
