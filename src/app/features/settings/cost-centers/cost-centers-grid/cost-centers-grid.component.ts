import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { CostCenter } from '@app/shared/models';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'do-cost-centers-grid',
  templateUrl: './cost-centers-grid.component.html',
  styleUrls: ['./cost-centers-grid.component.scss'],
})
export class CostCentersGridComponent {
  dataSource: MatTableDataSource<CostCenter>;

  displayedColumns: string[];

  selectedRowIndex = -1;

  @Input() isFinancial = false;

  @Input() set costCenters(costCenters: CostCenter[]) {
    if (costCenters) {
      this.displayedColumns = ['name', 'datevReference', 'actionColumn'];
      this.initTable(costCenters);
    }
  }

  @Output() selectForEdit = new EventEmitter<CostCenter>();

  @Output() deleteCostCenter = new EventEmitter<number>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(data: CostCenter[]): void {
    this.dataSource = new MatTableDataSource<CostCenter>(data);
    this.dataSource.sort = this.sort;
  }

  onSelectCostCenter(costCenter: CostCenter): void {
    this.selectForEdit.emit(costCenter);
    this.selectedRowIndex = costCenter.id;
  }

  onDeleteCostCenter(costCenter: CostCenter): void {
    this.deleteCostCenter.emit(costCenter.id);
  }
}
