import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subject, Subscription, combineLatest} from 'rxjs';
import {FormBuilder, FormGroup} from '@angular/forms';
import {getCreditorsAll, getCreditorsIsLoading, getDebtorsAll, getDebtorsIsLoading} from '@app/core/entities';
import {Partner, PartnerType} from '@app/core/models';
import {CreditorsActions} from '@app/core/entities/creditors';
import {DebtorsActions} from '@app/core/entities/debtors';

@Component({
  selector: 'do-partners-select-container',
  templateUrl: './partners-select.container.html'
})
export class PartnersSelectContainer implements OnInit, OnDestroy {

  partners: Partner[];
  creditors: Partner[];
  debtors: Partner[];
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
    if (type === PartnerType.creditors) {
      this.isLoading$ = this.store.select(getCreditorsIsLoading);
      const creditorsSubscription = this.store.select(getCreditorsAll).subscribe(creditors => {
        this.creditors = creditors;
        this.partners = creditors;
      });
      this.subscription.add(creditorsSubscription);
    } else if (type === PartnerType.debtors) {
      this.isLoading$ = this.store.select(getDebtorsIsLoading);
      const debtorsSubscription = this.store.select(getDebtorsAll).subscribe(debtors => {
        this.debtors = debtors;
        this.partners = debtors;
      });
      this.subscription.add(debtorsSubscription);
    } else if (type === PartnerType.partners) {
      const partnersSubscription  = combineLatest([this.store.select(getCreditorsAll), this.store.select(getDebtorsAll)])
        .subscribe(([creditors, debtors]) => this.partners = [...creditors, ...debtors]);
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
  }

  ngOnInit() {
    if (this.creditors && !this.creditors.length) {
      this.store.dispatch(CreditorsActions.CreditorsLoad());
    }
    if (this.debtors && !this.debtors.length) {
      this.store.dispatch(DebtorsActions.DebtorsLoad());
    }
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
