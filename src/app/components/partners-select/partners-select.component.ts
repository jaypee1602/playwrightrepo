import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Partner} from '@app/core/models';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-partners-select',
  templateUrl: './partners-select.component.html',
  styleUrls: ['./partners-select.component.scss']
})
export class PartnersSelectComponent implements OnInit {
  selectedPartner: Partner;
  partnersAll: Partner[] = [];
  selectedId: string;

  @Input() set partners(partners: Partner[]) {
    this.partnersAll = partners;
    this.setSelectedPartner();
  };

  @Input() set selectedPartnerId(id: string) {
    this.selectedId = id;
    this.setSelectedPartner();
  }

  @Input() isLoading: boolean;

  @Input() formGroup: FormGroup;

  @Output() onSelect = new EventEmitter<Partner>();

  setSelectedPartner() {
    this.selectedPartner = this.partnersAll.find(partner => partner.id === this.selectedId);
  }

  constructor() {
  }

  ngOnInit() {
  }

}
