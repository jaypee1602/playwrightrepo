import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {CostCenter} from '@app/core/models';
import {MatSort} from '@angular/material/sort';
import {MatTableDataSource} from '@angular/material/table';

@Component({
  selector: 'do-cost-centers-grid',
  templateUrl: './cost-centers-grid.component.html',
  styleUrls: ['./cost-centers-grid.component.scss']
})
export class CostCentersGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];
  selectedRowIndex = -1;

  @Input() set costCenters(costCenters) {
    if (costCenters) {
      this.displayedColumns = ['name', 'editColumn', 'deleteColumn'];
      this.initTable(costCenters);
    }
  }

  @Output() onSelectForEdit = new EventEmitter<CostCenter>();
  @Output() onDeleteCostCenter = new EventEmitter<CostCenter>();

  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor() {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.sort = this.sort;
  }

  onSelectCostCenter(costCenter) {
    this.onSelectForEdit.emit(costCenter);
    this.selectedRowIndex = costCenter.id;
  }

  deleteCostCenter(costCenter) {
    this.onDeleteCostCenter.emit(costCenter.id);
  }

}
