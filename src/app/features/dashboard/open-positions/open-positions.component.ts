import {Component, EventEmitter, OnInit, Output} from '@angular/core';

@Component({
  selector: 'do-open-positions',
  templateUrl: './open-positions.component.html'
})
export class OpenPositionsComponent implements OnInit {

  doughnutChartLabels = ['Forderungen', 'Verbindlichkeiten'];
  doughnutChartData = [1200, 1500];
  doughnutChartType = 'doughnut';

  @Output() onRemoveWidget = new EventEmitter();

  constructor() {
  }

  ngOnInit() {
  }

}
