import {Component, EventEmitter, OnInit, Output, ViewChild} from '@angular/core';
import {ChartDataSets, ChartOptions} from 'chart.js';
import {BaseChartDirective, Label} from 'ng2-charts';

@Component({
  selector: 'do-bank-balance',
  templateUrl: './bank-balance.component.html'
})
export class BankBalanceComponent implements OnInit {

  lineChartData: ChartDataSets[] = [
    {data: [17, 23, 15, 14, 18, 19, 11], label: 'Goldman Sachs', fill: false},
    {data: [3, 1, 4.5, 12, 7, 6, 11, 9], label: 'Salomon Brothers', fill: false},
    {data: [65, 59, 80, 81, 56, 55, 40], label: 'Deutsche Bank', fill: false},
  ];

  lineChartLabels: Label[] = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];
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
    }
  };

  @ViewChild(BaseChartDirective, {static: true}) chart: BaseChartDirective;

  private generateNumber(i: number) {
    return Math.floor((Math.random() * (i < 2 ? 100 : 1000)) + 1);
  }

  chartHovered({event, active}: { event: MouseEvent, active: {}[] }): void {
    console.log(event, active);
  }

  @Output() onRemoveWidget = new EventEmitter();

  constructor() {
  }

  ngOnInit() {
  }

}
