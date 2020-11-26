import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {combineLatest, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getPartnersNameExists} from '@app/core/entities';
import {startWith, switchMap} from 'rxjs/operators';

@Component({
  selector: 'do-partner-fields-container',
  templateUrl: './partner-fields.container.html'
})
export class PartnerFieldsContainer implements OnInit, OnDestroy {

  form: FormGroup;
  isNameExist = false;

  private subscription: Subscription = new Subscription();

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this.form = formGroup;
      this.checkNameExistOnTyping();
    }
  }

  @Output() onChangeName = new EventEmitter<boolean>();

  constructor(private store: Store<State>) {
  }

  ngOnInit() {
  }

  checkNameExistOnTyping() {
    const nameExistsSubscription = combineLatest(
      this.form.get('company').valueChanges,
      this.form.get('id').valueChanges.pipe(
        startWith(this.form.get('id').value)
      )
    ).pipe(switchMap(([name, id]) => this.store.select(getPartnersNameExists, {name, id})))
      .subscribe(isNameExist => {
        this.isNameExist = isNameExist;
        this.onChangeName.emit(isNameExist);
      });
    this.subscription.add(nameExistsSubscription);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
