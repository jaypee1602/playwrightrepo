import { Component, Inject, Optional } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { State, User, UserRights, UserRole } from '@app/shared/models';
import { UsersApiService } from '@app/shared/services/api';
import { ConfirmDialogService, UserService } from '@app/shared/services/local';
import { SharedModule } from '@app/shared/shared.module';
import { getUserEmailExists } from '@app/store/entities/users';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
import { combineLatest, filter, startWith, switchMap } from 'rxjs';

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

  private userRightsForm: FormGroup;

  public emailExists = false;

  public selectedUserIdForRightsClone: number = null;

  public saveEditableUserRights: UserRights = {};

  public editableUserIsAdmin = false;

  public userRightsLoadingState$ = this.userService.selectRightsLoadingState();

  get adminRoleNotChanged(): boolean {
    return JSON.stringify(this.saveEditableUserRights) === JSON.stringify(this.userRightsForm.value);
  }

  get email(): AbstractControl {
    return this.userForm.get('email');
  }

  constructor(
    @Optional() @Inject(MAT_DIALOG_DATA) public userInfo: User,
    private fb: FormBuilder,
    private store: Store<State>,
    public userService: UserService,
    private confirmDialogService: ConfirmDialogService,
    private translateService: TranslateService,
    private userApiService: UsersApiService,
  ) {
    this.userForm = this.fb.group({
      id: [''],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });

    this.userRightsForm = this.fb.group({
      refObjectRights: [[], { nonNullable: true }],
      paymentAccountRights: [[], { nonNullable: true }],
      roles: [[UserRole.READ], { nonNullable: true }],
      owner: [false, { nonNullable: true }],
      userId: [null, { nonNullable: true }],
    });

    Object.assign(this.saveEditableUserRights, this.userRightsForm.value);

    this.processUserEdit();

    combineLatest([
      this.userForm.get('email').valueChanges,
      this.userForm.get('id').valueChanges.pipe(startWith(this.userForm.get('id').value as number)),
    ])
      .pipe(switchMap(([email, id]) => this.store.select(getUserEmailExists({ email, id }))))
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        this.emailExists = result;
      });
  }

  private processUserEdit(): void {
    if (this.userInfo) {
      this.userForm.patchValue(this.userInfo);
      this.fetchSingleUserRights(this.userInfo?.id);

      this.userService
        .selectUserRightsById(this.userInfo.id)
        .pipe(
          untilDestroyed(this),
          filter((right: UserRights) => Boolean(right)),
        )
        .subscribe((userRights: UserRights) => {
          this.processUserRights(userRights);
        });
    }
  }

  private processCloningRights(userId: number): void {
    this.userApiService.getUserRights(userId).subscribe((userRights) => {
      this.processUserRights(userRights);
    });
  }

  private processUserRights(userRights: UserRights): void {
    Object.assign(this.saveEditableUserRights, userRights);
    this.userRightsForm.patchValue(userRights);

    this.editableUserIsAdmin = this.saveEditableUserRights?.roles?.includes(UserRole.ADMIN);
  }

  private fetchSingleUserRights(userId: number): void {
    this.userService.fetchSingleUserRightsWithId(userId);
  }

  public toggleAdminRole(): void {
    const rolesSet = new Set<UserRole.ADMIN | UserRole.READ>(this.userRightsForm.get('roles').value);

    if (rolesSet.has(UserRole.ADMIN)) {
      rolesSet.delete(UserRole.ADMIN);

      if (this.editableUserIsAdmin) {
        this.selectedUserIdForRightsClone = null;
      }
    } else {
      rolesSet.add(UserRole.ADMIN);
    }

    this.userRightsForm.get('roles').setValue(Array.from(rolesSet));
    this.userRightsForm.markAsDirty();
  }

  selectUser(userId: number): void {
    this.selectedUserIdForRightsClone = userId;
    this.userRightsForm.reset();
    this.editableUserIsAdmin = false;

    if (userId) {
      this.processCloningRights(userId);
    }
  }

  confirmSave(): void {
    if (
      this.editableUserIsAdmin &&
      !this.adminRoleNotChanged &&
      !this.userRightsForm.get('roles')?.value.includes(UserRole.ADMIN)
    ) {
      this.confirmDialogService
        .open(
          this.translateService.instant('views.user.removeAdminPermissionTitle'),
          this.translateService.instant('actions.save'),
          undefined,
          'dialog-danger',
          this.translateService.instant('views.user.removeAdminPermissionDescription'),
        )
        .pipe(
          untilDestroyed(this),
          filter((confirm: boolean) => confirm),
        )
        .subscribe(() => {
          this.userRightsForm.reset({ userId: this.saveEditableUserRights.userId });
          this.userRightsForm.markAsDirty();
          this.save();
        });
    } else {
      this.save();
    }
  }

  save(): void {
    if (this.userForm.dirty) {
      this.userService.update({ ...this.userForm.value, userRightsDTO: this.userRightsForm.value });
    }

    if (this.userInfo && this.userRightsForm.dirty) {
      this.userService.updateUserRights(this.userRightsForm.value);
    }
  }
}
