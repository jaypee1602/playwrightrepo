import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { ImportContainer } from '@app/core/models';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'do-import-containers-grid',
  templateUrl: './import-containers-grid.component.html',
})
export class ImportContainersGridComponent {
  dataSource: MatTableDataSource<ImportContainer>;

  displayedColumns = ['name', 'created', 'importMappingId', 'downloadColumn', 'deleteColumn'];

  @Input() set containers(importContainers: ImportContainer[]) {
    if (importContainers) {
      this.initTable(importContainers);
    }
  }

  @Output() selectContainerForDelete = new EventEmitter<ImportContainer>();

  @Output() selectContainerForDownload = new EventEmitter<ImportContainer>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(data) {
    this.dataSource = new MatTableDataSource<ImportContainer>(data);
    this.dataSource.sort = this.sort;
  }

  startDownload(container: ImportContainer) {
    this.selectContainerForDownload.emit(container);
  }

  onDeleteContainer(container: ImportContainer) {
    this.selectContainerForDelete.emit(container);
  }
}
