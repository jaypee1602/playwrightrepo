import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Partner } from '@app/core/models';

@Component({
  selector: 'do-partners-grid',
  templateUrl: './partners-grid.component.html',
  styleUrls: ['./partners-grid.component.scss'],
})
export class PartnersGridComponent {
  dataSource: MatTableDataSource<Partner>;

  displayedColumns = ['company', 'name', 'email', 'editColumn', 'deleteColumn'];

  selectedRowIndex = -1;

  @Input() set partners(partners) {
    if (partners) {
      this.initTable(partners);
    }
  }

  @Input() set selectedPartnerId(selectedPartnerId) {
    this.selectedRowIndex = selectedPartnerId;
  }

  @Output() selectPartnerForEdit = new EventEmitter<Partner>();

  @Output() deletePartner = new EventEmitter<Partner>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(data) {
    this.dataSource = new MatTableDataSource<Partner>(data);
    this.dataSource.sort = this.sort;
  }

  onSelectPartner(partner) {
    this.selectPartnerForEdit.emit(partner);
    this.selectedRowIndex = partner.id;
  }

  onDeletePartner(partner) {
    this.deletePartner.emit(partner);
  }
}
