import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '@app/core/models';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { combineLatest } from 'rxjs';
import { startWith, switchMap } from 'rxjs/operators';
import { getUsersNameExists } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-upsert-user',
  templateUrl: './upsert-user.component.html',
  styleUrls: ['./upsert-user.component.scss'],
})
export class UpsertUserComponent {
  formGroup: FormGroup;

  isNameExist = false;

  isUserRightsLoading = false;

  selectedUserId = null;

  @Input() isLoadingUsers: boolean;

  @Input() set user(user: User) {
    this.formGroup.reset();
    this.formGroup.patchValue(user);
  }

  @Output() upsertUser = new EventEmitter<{ user: Partial<User>; cloneRightsFromUserId: number }>();

  @Output() resetForm = new EventEmitter();

  constructor(private fb: FormBuilder, private store: Store<State>) {
    this.formGroup = this.fb.group({
      id: [''],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });

    combineLatest([
      this.formGroup.get('firstName').valueChanges,
      this.formGroup.get('id').valueChanges.pipe(startWith(this.formGroup.get('id').value as number)),
    ])
      .pipe(switchMap(([firstName, id]) => this.store.select(getUsersNameExists, { firstName, id })))
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        this.isNameExist = result;
      });
  }

  get email() {
    return this.formGroup.get('email');
  }

  onUpsertUser() {
    const value = {
      user: this.formGroup.value,
      cloneRightsFromUserId: this.selectedUserId,
    };
    this.upsertUser.emit(value);
    this.onResetForm();
  }

  selectUser(userId) {
    this.selectedUserId = userId;
  }

  onResetForm() {
    this.formGroup.reset();
    this.resetForm.emit();
    this.selectedUserId = null;
  }
}
