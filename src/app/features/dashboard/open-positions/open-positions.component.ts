import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'do-open-positions',
  templateUrl: './open-positions.component.html',
  styleUrls: ['./open-positions.component.scss']
})
export class OpenPositionsComponent implements OnInit {

  public doughnutChartLabels = ['Forderungen', 'Verbindlichkeiten'];
  public doughnutChartData = [1200, 1500];
  public doughnutChartType = 'doughnut';

  constructor() { }

  ngOnInit() {
  }

}
