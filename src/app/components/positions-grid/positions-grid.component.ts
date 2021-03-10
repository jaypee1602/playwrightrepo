import {Component, Input, OnInit} from '@angular/core';
import {MatTableDataSource} from '@angular/material/table';
import {Account} from '@app/core/models';

@Component({
  selector: 'do-positions-grid',
  templateUrl: './positions-grid.component.html',
  styleUrls: ['./positions-grid.component.scss']
})
export class PositionsGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];

  @Input() accountsList: Account[];

  @Input() set positions(positions) {
    if (positions) {
      this.displayedColumns = ['amount', 'account'];
      this.dataSource = new MatTableDataSource<any>(positions);
    }
  }

  @Input() currency: string;

  constructor() { }

  ngOnInit() { }

}
