import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {combineLatest, Observable} from 'rxjs';
import {startWith, switchMap} from 'rxjs/operators';
import {getPaymentsNameExists} from '@app/core/entities';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';

@Component({
  selector: 'do-payment-fields-container',
  templateUrl: './payment-fields.container.html'
})
export class PaymentFieldsContainer implements OnInit {

  _formGroup: FormGroup;
  nameExists$: Observable<boolean>;

  @Input() set formGroup(formGroup: FormGroup) {
    this._formGroup = formGroup;

    this.nameExists$ = combineLatest(
      this._formGroup.get('name').valueChanges,
      this._formGroup.get('id').valueChanges.pipe(
        startWith(this._formGroup.get('id').value)
      )
    ).pipe(
      switchMap(([name, id]) => this.store.select(getPaymentsNameExists, {name, id}))
    );

    this.nameExists$.subscribe(result => this.onChangeName.emit(result));
  }

  @Output() onChangeName = new EventEmitter<boolean>();

  constructor(private store: Store<State>) {
  }

  ngOnInit() {
  }

}
