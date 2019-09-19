import {Component, Input, OnInit} from '@angular/core';
import {Subject} from 'rxjs';

@Component({
  selector: 'do-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss']
})
export class ChartComponent implements OnInit {

  _chartData: any;

  layoutSettings = {
    orientation: 'TB'
  };

  zoomToFit$: Subject<boolean> = new Subject();
  center$: Subject<boolean> = new Subject();

  draggingEnabled = false;
  panningEnabled = false;
  enableZoom = false;

  @Input() set chartData(chartData: any) {
    if (chartData) {
      console.log('chartData', chartData);
      this.zoomToFit$.next(true);
      this.center$.next(true);
      this._chartData = chartData;
    }
  }

  constructor() {
  }

  ngOnInit() {
  }

}
