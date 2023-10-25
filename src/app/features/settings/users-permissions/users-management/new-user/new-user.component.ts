import { Component, Inject, Optional } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { State, User } from '@app/shared/models';
import { UserService } from '@app/shared/services/local';
import { SharedModule } from '@app/shared/shared.module';
import { getUserEmailExists } from '@app/store/entities/users';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { combineLatest, startWith, switchMap } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-new-user',
  templateUrl: './new-user.component.html',
  styleUrls: ['./new-user.component.scss'],
  standalone: true,
  imports: [SharedModule, UsersSelectModule],
})
export class NewUserComponent {
  public userForm: FormGroup;

  public isEmailExist = false;

  public selectedUserId: number = null;

  get email(): AbstractControl {
    return this.userForm.get('email');
  }

  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) public userInfo: User,
    private fb: FormBuilder,
    private store: Store<State>,
    private userService: UserService,
  ) {
    this.userForm = this.fb.group({
      id: [''],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });

    if (this.userInfo) {
      this.userForm.patchValue(userInfo);
    }

    combineLatest([
      this.userForm.get('email').valueChanges,
      this.userForm.get('id').valueChanges.pipe(startWith(this.userForm.get('id').value as number)),
    ])
      .pipe(switchMap(([email, id]) => this.store.select(getUserEmailExists({ email, id }))))
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        this.isEmailExist = result;
      });
  }

  selectUser(userId: number): void {
    this.selectedUserId = userId;
  }

  onResetForm(): void {
    this.userForm.reset();
    this.selectedUserId = null;
  }

  save(): void {
    if (this.selectedUserId) {
      this.userService.createUserWithRightsCloning(this.userForm.value, this.selectedUserId);
    } else {
      this.userService.update(this.userForm.value);
    }
  }
}
