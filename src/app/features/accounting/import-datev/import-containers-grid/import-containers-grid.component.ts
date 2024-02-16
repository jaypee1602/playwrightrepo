import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { ImportContainer } from '@app/shared/models';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'do-import-containers-grid',
  templateUrl: './import-containers-grid.component.html',
  styleUrls: ['./import-containers-grid.component.scss'],
})
export class ImportContainersGridComponent {
  dataSource: MatTableDataSource<ImportContainer>;

  displayedColumns = ['name', 'importMappingId', 'serviceDates', 'created', 'actions'];

  @Input() set containers(importContainers: ImportContainer[]) {
    if (importContainers) {
      this.initTable(importContainers);
    }
  }

  @Output() selectContainerForDelete = new EventEmitter<ImportContainer>();

  @Output() selectContainerForDownload = new EventEmitter<ImportContainer>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(data: ImportContainer[]): void {
    this.dataSource = new MatTableDataSource<ImportContainer>(data);
    this.dataSource.sort = this.sort;
  }

  startDownload(container: ImportContainer): void {
    this.selectContainerForDownload.emit(container);
  }

  onDeleteContainer(container: ImportContainer): void {
    this.selectContainerForDelete.emit(container);
  }
}
