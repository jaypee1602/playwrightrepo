import { Component, Inject, Optional } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { UsersSelectModule } from '@app/shared/components/users-select/users-select.module';
import { State, User, UserRights, UserRole } from '@app/shared/models';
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

  private userPermissionsForm: FormGroup;

  public isEmailExist = false;

  public selectedUserId: number = null;

  public editableUserRights: UserRights = {};

  public saveEditableUserRights: UserRights = {};

  public editableUserIsAdmin = false;

  public selectedUserIsAdmin = false;

  public userRightsLoadingState$ = this.userService.selectRightsLoadingState();

  get adminRoleNotChanged(): boolean {
    return JSON.stringify(this.saveEditableUserRights) === JSON.stringify(this.editableUserRights);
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
  ) {
    this.userForm = this.fb.group({
      id: [''],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });

    this.userPermissionsForm = this.fb.group({
      paymentAccountRights: [[]],
      refObjectRights: [[]],
      roles: [[UserRole.READ]],
      userId: [null],
    });

    this.processUserEdit();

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
    this.fetchSingleUserRights(userId);

    this.userService
      .selectUserRightsById(userId)
      .pipe(
        untilDestroyed(this),
        filter((right: UserRights) => Boolean(right)),
      )
      .subscribe((userRights: UserRights) => {
        this.userPermissionsForm.patchValue(userRights);
        this.selectedUserIsAdmin = userRights?.roles?.includes(UserRole.ADMIN);
      });
  }

  private processUserRights(userRights: UserRights): void {
    Object.assign(this.saveEditableUserRights, userRights);
    Object.assign(this.editableUserRights, userRights);

    this.editableUserIsAdmin = this.editableUserRights?.roles?.includes(UserRole.ADMIN);
  }

  private fetchSingleUserRights(userId: number): void {
    this.userService.fetchSingleUserRightsWithId(userId);
  }

  public toggleAdminRole(): void {
    const isForCloningRights = !this.saveEditableUserRights?.roles?.length;
    const rolesSet = new Set<UserRole.ADMIN | UserRole.READ>(
      isForCloningRights ? this.userPermissionsForm.value?.roles : this.editableUserRights?.roles,
    );

    if (rolesSet.has(UserRole.ADMIN)) {
      rolesSet.delete(UserRole.ADMIN);
      if (isForCloningRights && this.selectedUserIsAdmin) {
        this.selectedUserId = null;
      }
    } else {
      rolesSet.add(UserRole.ADMIN);
    }

    if (isForCloningRights) {
      this.userPermissionsForm.get('roles').setValue(Array.from(rolesSet));
    } else {
      this.editableUserRights.roles = Array.from(rolesSet);
    }
  }

  selectUser(userId: number): void {
    this.selectedUserId = userId;
    this.userPermissionsForm.reset();
    this.selectedUserIsAdmin = false;

    if (userId) {
      this.processCloningRights(userId);
    }
  }

  onResetForm(): void {
    this.userForm.reset();
    this.selectedUserId = null;
  }

  confirmSave(): void {
    if (!this.adminRoleNotChanged && !this.editableUserRights?.roles?.includes(UserRole.ADMIN)) {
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
          this.save();
        });
    } else {
      this.save();
    }
  }

  save(): void {
    this.userService.update({ ...this.userForm.value, userRightsDTO: this.userPermissionsForm.value });

    if (this.userInfo) {
      this.userService.updateUserRights(this.editableUserRights);
    }
  }
}
