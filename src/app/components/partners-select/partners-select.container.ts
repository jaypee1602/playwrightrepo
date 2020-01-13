import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {PartnersActions} from '@app/core/entities/partners';
import {getPartnersAll, getPartnersIsLoading} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable, Subscription} from 'rxjs';
import {Partner} from '@app/core/models';
import {FormBuilder, FormGroup} from '@angular/forms';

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
