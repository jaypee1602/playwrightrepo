import { Component, Input } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'do-positions-grid',
  templateUrl: './positions-grid.component.html',
  styleUrls: ['./positions-grid.component.scss'],
})
export class PositionsGridComponent {
  dataSource: any;

  displayedColumns: string[];

  @Input() set positions(positions) {
    if (positions) {
      this.displayedColumns = ['amount', 'account'];
      this.dataSource = new MatTableDataSource<any>(positions);
    }
  }

  @Input() currency: string;
}
