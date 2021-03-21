import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { combineLatest } from 'rxjs';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { getPartnersNameExists } from '@app/core/entities';
import { startWith, switchMap } from 'rxjs/operators';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-partner-fields-container',
  templateUrl: './partner-fields.container.html',
})
export class PartnerFieldsContainer {
  form: FormGroup;

  isNameExist = false;

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this.form = formGroup;
      this.checkNameExistOnTyping();
    }
  }

  @Output() onChangeName = new EventEmitter<boolean>();

  constructor(private store: Store<State>) {}

  checkNameExistOnTyping() {
    combineLatest([
      this.form.get('company').valueChanges,
      this.form
        .get('id')
        .valueChanges.pipe(startWith(this.form.get('id').value as number)),
    ])
      .pipe(
        untilDestroyed(this),
        switchMap(([name, id]) =>
          this.store.select(getPartnersNameExists, { name, id }),
        ),
      )
      .subscribe((isNameExist) => {
        this.isNameExist = isNameExist;
        this.onChangeName.emit(isNameExist);
      });
  }
}
