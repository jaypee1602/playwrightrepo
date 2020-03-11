import {Component, EventEmitter, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {combineLatest, Subscription} from 'rxjs';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getCreditorsNameExists, getDebtorsNameExists} from '@app/core/entities';
import {startWith, switchMap} from 'rxjs/operators';
import {PartnerType} from '@app/core/models';

@Component({
  selector: 'do-partner-fields-container',
  templateUrl: './partner-fields.container.html'
})
export class PartnerFieldsContainer implements OnInit, OnDestroy {

  form: FormGroup;
  isNameExist = false;
  _partnerType: PartnerType;

  private subscription: Subscription = new Subscription();

  @Input() set partnerType(type: PartnerType) {
    this._partnerType = type;
    this.checkNameExistOnCategoryCahnge();
  }

  @Input() set formGroup(formGroup: FormGroup) {
    this.form = formGroup;
    this.checkNameExistOnTyping();
  }

  checkNameExistOnTyping() {
    const nameExistsSubscription = combineLatest(
      this.form.get('name').valueChanges,
      this.form.get('id').valueChanges.pipe(
        startWith(this.form.get('id').value)
      )
    ).pipe(
      switchMap(([name, id]) => {
        return this._partnerType === PartnerType.creditors ?
          this.store.select(getCreditorsNameExists, {name, id}) : this.store.select(getDebtorsNameExists, {name, id});
      })
    ).subscribe(isNameExist => {
      this.isNameExist = isNameExist;
      this.onChangeName.emit(isNameExist);
    });
    this.subscription.add(nameExistsSubscription);
  }

  checkNameExistOnCategoryCahnge() {
    if (this.form) {
      const name = this.form.controls.name.value;
      const id = this.form.controls.id.value;
      const select$ = this._partnerType === PartnerType.creditors ?
        this.store.select(getCreditorsNameExists, {name, id}) : this.store.select(getDebtorsNameExists, {name, id});
      select$.subscribe(result => {
        this.isNameExist = result;
        this.onChangeName.emit(result);
      });
    }
  }

  @Output() onChangeName = new EventEmitter<boolean>();

  constructor(private store: Store<State>) {
  }

  ngOnInit() {
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}
