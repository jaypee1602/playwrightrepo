import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '@app/shared/models';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { combineLatest } from 'rxjs';
import { startWith, switchMap } from 'rxjs/operators';
import { getUserEmailExists } from '@app/core/entities';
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

  isEmailExist = false;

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
      this.formGroup.get('email').valueChanges,
      this.formGroup.get('id').valueChanges.pipe(startWith(this.formGroup.get('id').value as number)),
    ])
      .pipe(switchMap(([email, id]) => this.store.select(getUserEmailExists, { email, id })))
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        this.isEmailExist = result;
      });
  }

  get email(): AbstractControl {
    return this.formGroup.get('email');
  }

  onUpsertUser(): void {
    const value = {
      user: this.formGroup.value,
      cloneRightsFromUserId: this.selectedUserId,
    };
    this.upsertUser.emit(value);
    this.onResetForm();
  }

  selectUser(userId: number): void {
    this.selectedUserId = userId;
  }

  onResetForm(): void {
    this.formGroup.reset();
    this.resetForm.emit();
    this.selectedUserId = null;
  }
}
