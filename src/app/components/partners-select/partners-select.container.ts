import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {PartnersActions} from '@app/core/entities/partners';
import {getPartnersAll, getPartnersIsLoading} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {Partner} from '@app/core/models';
import {FormBuilder, FormGroup} from '@angular/forms';

@Component({
  selector: 'do-partners-select-container',
  templateUrl: './partners-select.container.html'
})
export class PartnersSelectContainer implements OnInit {

  partners$: Observable<Partner[]>;
  partners: Partner[];
  isLoading$: Observable<boolean>;
  _formGroup: FormGroup;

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
    this.partners$ = this.store.select(getPartnersAll);
    this.partners$.subscribe(partners => {
      // console.log('______partners', partners);
      this.partners = partners;
    });
    if (!this.partners.length) {
      this.store.dispatch(PartnersActions.PartnersLoad());
    }
    this.isLoading$ = this.store.select(getPartnersIsLoading);
    this._formGroup = this.fb.group({
      partnerId: ['']
    });
  }

  ngOnInit() {
  }

}
