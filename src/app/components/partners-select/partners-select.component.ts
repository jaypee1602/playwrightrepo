import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Partner} from '@app/core/models';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-partners-select',
  templateUrl: './partners-select.component.html',
  styleUrls: ['./partners-select.component.scss']
})
export class PartnersSelectComponent implements OnInit {

  _selectedId: string;
  _partners: Partner[];

  @Input() set partners(partners: Partner[]) {
    this._partners = partners;
    if (partners) {
      // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
      setTimeout(() => this.selectPartner(this._selectedId), 10);
    }
  }

  @Input() set selectedId(selectedId: string) {
    this._selectedId = selectedId;
    if (selectedId) {
      // setTimeout is used for fix two ways data binding error: "Expression has changed after it was checked..."
      setTimeout(() => this.selectPartner(this._selectedId), 10);
    }
  }

  @Input() isLoading: boolean;

  @Input() formGroup: FormGroup;

  @Output() onSelect = new EventEmitter<Partner>();

  constructor() {
  }

  ngOnInit() {
  }

  selectPartner(id) {
    const selectedPartner = this._partners.find(partner => partner.id === id);
    this.onSelect.emit(selectedPartner);
  }

}
