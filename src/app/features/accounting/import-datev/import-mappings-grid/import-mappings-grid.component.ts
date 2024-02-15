import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ImportMapping } from '@app/shared/models';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'do-import-mappings-grid',
  templateUrl: './import-mappings-grid.component.html',
  styleUrls: ['./import-mappings-grid.component.scss'],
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

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  initTable(data): void {
    this.dataSource = new MatTableDataSource<ImportMapping>(data);
    this.dataSource.sort = this.sort;
  }

  onDeleteMapping(mapping: ImportMapping): void {
    this.selectMappingForDelete.emit(mapping);
  }
}
