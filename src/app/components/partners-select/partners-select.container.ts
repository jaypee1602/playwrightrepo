import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {PartnersActions} from '@app/core/entities/partners';
import {getPartnersAll, getPartnersIsLoading} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {Observable} from 'rxjs';
import {Partner} from '@app/core/models';

@Component({
  selector: 'do-partners-select-container',
  templateUrl: './partners-select.container.html'
})
export class PartnersSelectContainer implements OnInit {

  partners$: Observable<Partner[]>;
  isLoading$: Observable<boolean>;

  @Input() selectedPartnerId: string;
  @Output() onSelect = new EventEmitter<Partner>();

  constructor(private store: Store<State>) {
    this.store.dispatch(PartnersActions.PartnersLoad());
    this.partners$ = this.store.select(getPartnersAll);
    this.isLoading$ = this.store.select(getPartnersIsLoading);
  }

  ngOnInit() {
  }

}
