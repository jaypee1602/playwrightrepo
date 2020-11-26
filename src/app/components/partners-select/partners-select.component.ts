import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Subject, Subscription} from 'rxjs';
import {Partner} from '@app/core/models';
import {FilterSelectNames} from '@app/constants';

@Component({
  selector: 'do-partners-select',
  templateUrl: './partners-select.component.html',
  styleUrls: ['./partners-select.component.scss']
})
export class PartnersSelectComponent implements OnInit, OnDestroy {

  _selectedId: string;
  _partners: Partner[] = [];
  filterSelectNames = FilterSelectNames;

  private subscription: Subscription = new Subscription();

  @Input() set partners(partners: Partner[]) {
    this._partners = partners;
    if (partners) {
      this._partners.sort((a, b) => a.company.localeCompare(b.company));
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

  @Input() set openChanges(openChanges: Subject<any>) {
    if (openChanges) {
      const nameSubscription = openChanges.subscribe(name => {
        if (name === this.filterSelectNames.partner) {
          this.select.open();
        }
      });
      this.subscription.add(nameSubscription);
    }
  }

  @Input() isLoading: boolean;
  @Input() isEmptyValue: boolean;
  @Input() multiple: boolean;
  @Input() title: string;
  @Input() formGroup: FormGroup;

  @Output() onSelect = new EventEmitter<Partner | Partner[]>();

  @ViewChild('select', {static: false}) select;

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

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
