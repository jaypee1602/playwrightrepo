import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User, UserRights } from '@app/core/models';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { combineLatest } from 'rxjs';
import { startWith, switchMap } from 'rxjs/operators';
import { getUsersNameExists } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { EMAIL_PATTERN } from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ApiService } from '@app/core/services';

@UntilDestroy()
@Component({
  selector: 'do-upsert-user',
  templateUrl: './upsert-user.component.html',
  styleUrls: ['./upsert-user.component.scss'],
})
export class UpsertUserComponent {
  formGroup: FormGroup;

  isNameExist = false;

  _user: User;

  _users: User[];

  filteredUsers: User[];

  isUserRightsLoading = false;

  selectedUserId = null;

  @Input() isLoadingUsers: boolean;

  @Input() set user(user: User) {
    this.formGroup.reset();
    this._user = user;
    if (user) {
      this.formGroup.patchValue(user);
      this.filteredUsers =
        this._users && this._users.filter((item) => item.id !== this._user.id);
    }
  }

  @Input() set users(users) {
    if (users) {
      this._users = users;
      this.filteredUsers = this._user ? this.filteredUsers : this._users;
    }
  }

  @Output() onUpsertUser = new EventEmitter<User>();

  @Output() onResetForm = new EventEmitter();

  constructor(
    private fb: FormBuilder,
    private store: Store<State>,
    private apiService: ApiService,
  ) {
    this.formGroup = this.fb.group({
      id: [''],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      username: [''],
      email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
      userRightsDTO: [''],
    });

    combineLatest([
      this.formGroup.get('username').valueChanges,
      this.formGroup
        .get('id')
        .valueChanges.pipe(startWith(this.formGroup.get('id').value as number)),
    ])
      .pipe(
        switchMap(([username, id]) =>
          this.store.select(getUsersNameExists, { username, id }),
        ),
      )
      .pipe(untilDestroyed(this))
      .subscribe((result) => (this.isNameExist = result));
  }

  get email() {
    return this.formGroup.get('email');
  }

  upsertUser() {
    this.onUpsertUser.emit(this.formGroup.value);
    this.resetForm();
  }

  selectUser(userId) {
    if (!userId) {
      this.formGroup.controls.userRightsDTO.patchValue(null);
      return;
    }
    this.selectedUserId = userId;
    this.isUserRightsLoading = true;
    this.apiService.getUserRights(userId).subscribe(
      (userRights: UserRights) => {
        const { paymentAccountRights, refObjectRights, roles } = userRights;
        this.formGroup.controls.userRightsDTO.patchValue({
          paymentAccountRights,
          refObjectRights,
          roles,
        });
        this.isUserRightsLoading = false;
      },
      () => (this.isUserRightsLoading = false),
    );
  }

  resetForm() {
    this.formGroup.reset();
    this.onResetForm.emit();
    this._user = null;
    this.filteredUsers = this._users;
    this.selectedUserId = null;
  }
}
