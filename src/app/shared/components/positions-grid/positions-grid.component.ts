import { Component, Input } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { Position } from '@app/shared/models';

@Component({
  selector: 'do-positions-grid',
  templateUrl: './positions-grid.component.html',
  styleUrls: ['./positions-grid.component.scss'],
})
export class PositionsGridComponent {
  dataSource: MatTableDataSource<Partial<Position>>;

  displayedColumns: string[];

  @Input() set positions(positions: Partial<Position>[]) {
    if (positions) {
      this.displayedColumns = ['amount', 'account'];
      this.dataSource = new MatTableDataSource<Partial<Position>>(positions);
    }
  }

  @Input() currency: string;

  @Input() refObjectId: number;
}
