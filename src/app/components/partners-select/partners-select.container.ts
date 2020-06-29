import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subject, Subscription} from 'rxjs';
import {FormBuilder, FormGroup} from '@angular/forms';
import {getPartnersAll, getPartnersIsLoading, getCreditorsAll, getDebtorsAll} from '@app/core/entities';
import {Partner, PartnerType} from '@app/core/models';
import {PartnersActions} from '@app/core/entities/partners';

@Component({
  selector: 'do-partners-select-container',
  templateUrl: './partners-select.container.html'
})
export class PartnersSelectContainer implements OnInit, OnDestroy {

  partners: Partner[] = [];
  isLoading$: Observable<boolean>;
  _formGroup: FormGroup;
  selectedType: PartnerType;

  private subscription: Subscription = new Subscription();

  @Input() selectedId: string;
  @Input() isEmptyValue: boolean;
  @Input() multiple: boolean;
  @Input() title: string;
  @Input() openChanges: Subject<any>;

  @Output() onSelect = new EventEmitter<Partner>();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  @Input() set partnerType(type: PartnerType) {
    this.selectedType = type;
    if (type === PartnerType.creditor) {
      const creditorsSubscription = this.store.select(getCreditorsAll).subscribe(creditors => {
        this.partners = creditors;
      });
      this.subscription.add(creditorsSubscription);
    } else if (type === PartnerType.debtor) {
      const debtorsSubscription = this.store.select(getDebtorsAll).subscribe(debtors => {
        this.partners = debtors;
      });
      this.subscription.add(debtorsSubscription);
    } else if (type === PartnerType.partner) {
      const partnersSubscription = this.store.select(getPartnersAll).subscribe(partners => {
        this.partners = partners;
      });
      this.subscription.add(partnersSubscription);
    }
  }

  constructor(
    private store: Store<State>,
    private fb: FormBuilder
  ) {
    this._formGroup = this.fb.group({
      partnerId: ['']
    });
    this.isLoading$ = this.store.select(getPartnersIsLoading);
  }

  ngOnInit() {
    if (this.partners && !this.partners.length) {
      this.store.dispatch(PartnersActions.PartnersLoad());
    }
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
