import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {MatSort, MatTableDataSource} from '@angular/material';
import {Partner} from '@app/core/models';

@Component({
  selector: 'do-partners-grid',
  templateUrl: './partners-grid.component.html',
  styleUrls: ['./partners-grid.component.scss']
})
export class PartnersGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];
  selectedRowIndex = -1;

  @Input() set partners(partners) {
    if (partners) {
      this.displayedColumns = ['name', 'companyName', 'country', 'editColumn', 'deleteColumn'];
      this.initTable(partners);
    }
  }

  @Input() set selectedPartnerId(selectedPartnerId) {
    this.selectedRowIndex = selectedPartnerId;
  }

  @Output() onSelectPartnerForEdit = new EventEmitter<Partner>();
  @Output() onDeletePartner = new EventEmitter<Partner>();
  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor() {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.sort = this.sort;
  }

  onSelectPartner(partner) {
    this.onSelectPartnerForEdit.emit(partner);
    this.selectedRowIndex = partner.id;
  }

  deletePartner(partner) {
    this.onDeletePartner.emit(partner);
  }

}
