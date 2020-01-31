import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subject, Subscription} from 'rxjs';
import {FormBuilder, FormGroup} from '@angular/forms';
import {getPartnersAll, getPartnersIsLoading} from '@app/core/entities';
import {PartnersActions} from '@app/core/entities/partners';
import {Partner} from '@app/core/models';

@Component({
  selector: 'do-partners-select-container',
  templateUrl: './partners-select.container.html'
})
export class PartnersSelectContainer implements OnInit, OnDestroy {

  partners: Partner[];
  isLoading$: Observable<boolean>;
  _formGroup: FormGroup;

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

  constructor(
    private store: Store<State>,
    private fb: FormBuilder
  ) {

    const partnersSubscription = this.store.select(getPartnersAll).subscribe(partners => {
      this.partners = partners;
    });
    this.subscription.add(partnersSubscription);
    this.isLoading$ = this.store.select(getPartnersIsLoading);
    this._formGroup = this.fb.group({
      partnerId: ['']
    });
  }

  ngOnInit() {
    if (!this.partners.length) {
      this.store.dispatch(PartnersActions.PartnersLoad());
    }
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
