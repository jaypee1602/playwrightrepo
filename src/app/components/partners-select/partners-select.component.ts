import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Subject} from 'rxjs';
import {Partner} from '@app/core/models';
import {FilterSelectNames} from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-partners-select',
  templateUrl: './partners-select.component.html',
  styleUrls: ['./partners-select.component.scss']
})
export class PartnersSelectComponent implements OnInit {

  _selectedId: string;
  _partners: Partner[] = [];
  filterSelectNames = FilterSelectNames;

  @Input() set partners(partners: Partner[]) {
    this._partners = partners;
    if (partners) {
      this._partners.sort((a, b) => a.company.localeCompare(b.company));
      this.selectPartner(this._selectedId);
    }
  }

  @Input() set selectedId(selectedId: string) {
    this._selectedId = selectedId;
    if (selectedId) {
      this.selectPartner(this._selectedId);
    }
  }

  @Input() set openChanges(openChanges: Subject<any>) {
    if (openChanges) {
      openChanges
      .pipe(untilDestroyed(this))
      .subscribe(name => {
        if (name === this.filterSelectNames.partner) {
          this.select.open();
        }
      });
    }
  }

  @Input() isLoading: boolean;
  @Input() isEmptyValue: boolean;
  @Input() multiple: boolean;
  @Input() title: string;
  @Input() formGroup: FormGroup;

  @Output() onSelect = new EventEmitter<Partner | Partner[]>();

  @ViewChild('select') select;

  constructor() {
  }

  ngOnInit() {
  }

  selectPartner(partnerId) {
    if (partnerId) {
      const selectedPartner = this.getSelectedPartner(partnerId);
      this.onSelect.emit(selectedPartner);
    }
  }

  getSelectedPartner(partnerId) {
    if (this.multiple) {
      return this._partners.filter(item => partnerId.includes(item.id));
    } else {
      return this._partners.find(partner => partner.id === partnerId);
    }
  }

}
