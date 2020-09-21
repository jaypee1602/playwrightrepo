import {Component, Input, OnInit} from '@angular/core';
import {Subject} from 'rxjs';
import {NodeTypeIds} from '@app/core/models';

@Component({
  selector: 'do-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss']
})
export class ChartComponent implements OnInit {

  _chartData: any;
  nodeTypeIds = NodeTypeIds;

  layoutSettings = {
    orientation: 'TB'
  };

  zoomToFit$: Subject<boolean> = new Subject();
  center$: Subject<boolean> = new Subject();

  draggingEnabled = false;
  panningEnabled = false;
  enableZoom = false;
  autoCenter = true;
  autoZoom = true;

  @Input() set chartData(chartData: any) {
    if (chartData) {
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
