import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Observable, combineLatest} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getPartnersNameExists} from '@app/core/entities';
import {startWith, switchMap} from 'rxjs/operators';

@Component({
  selector: 'do-partner-fields-container',
  templateUrl: './partner-fields.container.html'
})
export class PartnerFieldsContainer implements OnInit {

  form: FormGroup;
  nameExists$: Observable<boolean>;

  @Input() set formGroup(formGroup: FormGroup) {
    this.form = formGroup;

    this.nameExists$ = combineLatest(
      this.form.get('name').valueChanges,
      this.form.get('id').valueChanges.pipe(
        startWith(this.form.get('id').value)
      )
    ).pipe(
      switchMap( ([name, id]) => this.store.select(getPartnersNameExists, { name, id} ))
    );

    this.nameExists$.subscribe(result => this.onChangeName.emit(result));
  }

  @Output() onChangeName = new EventEmitter<boolean>();

  constructor(private store: Store<State>) {
  }

  ngOnInit() {
  }

}
