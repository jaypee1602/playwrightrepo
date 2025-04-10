import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ImportMapping } from '@app/shared/models';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'do-import-mappings-grid',
  templateUrl: './import-mappings-grid.component.html',
})
export class ImportMappingsGridComponent {
  dataSource: MatTableDataSource<ImportMapping>;

  displayedColumns = ['name', 'created', 'deleteColumn'];

  @Input() set mappings(importMappings: ImportMapping[]) {
    if (importMappings) {
      this.initTable(importMappings);
    }
  }

  @Output() selectMappingForDelete = new EventEmitter<ImportMapping>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(data): void {
    this.dataSource = new MatTableDataSource<ImportMapping>(data);
    this.dataSource.sort = this.sort;
  }

  onDeleteMapping(mapping: ImportMapping): void {
    this.selectMappingForDelete.emit(mapping);
  }
}
