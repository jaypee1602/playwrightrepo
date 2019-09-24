import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'do-open-positions',
  templateUrl: './open-positions.component.html',
  styleUrls: ['./open-positions.component.scss']
})
export class OpenPositionsComponent implements OnInit {

  public doughnutChartLabels = ['Forderungen', 'Verbindlichkeiten'];
  public doughnutChartData = [120, 150];
  public doughnutChartType = 'doughnut';

  constructor() { }

  ngOnInit() {
  }

}
