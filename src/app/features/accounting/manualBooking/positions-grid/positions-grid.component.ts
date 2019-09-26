import { Component, Input, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material';

@Component({
  selector: 'do-positions-grid',
  templateUrl: './positions-grid.component.html',
  styleUrls: ['./positions-grid.component.scss']
})
export class PositionsGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];

  @Input() set positions(positions) {
    if (positions) {
      this.displayedColumns = ['amount', 'account', 'serviceDateStart', 'serviceDateEnd'];
      this.dataSource = new MatTableDataSource<any>(positions);
    }
  }

  constructor() { }
  ngOnInit() { }
}
