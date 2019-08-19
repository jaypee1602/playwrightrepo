import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {animate, state, style, transition, trigger} from '@angular/animations';
import {MatTableDataSource} from '@angular/material';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Partner} from '@app/core/models';

@Component({
  selector: 'do-partners-grid',
  templateUrl: './partners-grid.component.html',
  styleUrls: ['./partners-grid.component.scss']
})
export class PartnersGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];
  formGroup: FormGroup;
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
