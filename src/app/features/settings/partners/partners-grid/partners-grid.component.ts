import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatTableDataSource} from '@angular/material';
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
      this.displayedColumns = ['name', 'email', 'telefonnummer', 'editColumn', 'deleteColumn'];
      this.initTable(partners);
    }
  }

  @Output() onSelectPartnerForEdit = new EventEmitter<Partner>();
  @Output() onDeletePartner = new EventEmitter<Partner>();

  constructor() {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
  }

  onSelectPartner(partner) {
    this.onSelectPartnerForEdit.emit(partner);
    this.selectedRowIndex = partner.id;
  }

  deletePartner(partner) {
    this.onDeletePartner.emit(partner.id);
  }

}
