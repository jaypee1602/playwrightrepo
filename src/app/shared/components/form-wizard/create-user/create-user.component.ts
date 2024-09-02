import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import {
  STORED_WIZARD_REMOVED_USER_IDS,
  STORED_WIZARD_SELECTED_USER_IDS,
} from '@app/shared/constants/store.constants';
import { WizardStep } from '@app/shared/constants/wizard.constants';
import { NodeTypeIds, User, UserRights, UserRole } from '@app/shared/models';
import { UserService } from '@app/shared/services/local';
import { UsersState, getUsersRights } from '@app/store/entities/users';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Actions } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import cloneDeep from 'lodash/cloneDeep';

@UntilDestroy()
@Component({
  selector: 'do-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.scss'],
})
export class CreateUserComponent implements OnInit {
  public wizardStep = WizardStep;

  public refObjectType = NodeTypeIds;

  public selectedType: string = NodeTypeIds.RefPerson;

  public form: FormGroup;

  public selectedUsers: User[] = [];

  public selectedUserIds: number[] = [];

  public originalUsersRights: UserRights[] = [];

  public removedUserIds: number[] = [];

  constructor(
    public formWizardService: FormWizardService,
    private store: Store<UsersState>,
    private actions$: Actions,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private userService: UserService,
  ) {
    this.form = fb.group({
      users: fb.array([]),
    });
  }

  ngOnInit() {
    this.cdr.detectChanges();

    this.setSelectedUserIdsFromStorage();
    this.setRemovedUserIdsFromStorage();
    this.watchUserRightsChanges();
  }

  private setSelectedUserIdsFromStorage(): void {
    if (this.formWizardService.getWizardSelectedUserIds()?.length) {
      this.selectedUserIds = this.formWizardService.getWizardSelectedUserIds();
    }
  }

  private setRemovedUserIdsFromStorage(): void {
    if (this.formWizardService.getWizardRemovedUserIds()?.length) {
      this.removedUserIds = this.formWizardService.getWizardRemovedUserIds();
    }
  }

  private watchUserRightsChanges(): void {
    this.store
      .select(getUsersRights)
      .pipe(untilDestroyed(this))
      .subscribe((usersRights: UserRights[]) => {
        if (usersRights?.length) {
          this.originalUsersRights = usersRights.map((right) => cloneDeep(right));

          this.setFilteredSelectedUsers();
          this.cdr.detectChanges();
        }
      });
  }

  private setFilteredSelectedUsers(): void {
    const nonAdminUsers = this.userService.users?.filter((user) => {
      const userRights = this.originalUsersRights.find((right) => right.userId === user.id);
      return !userRights?.roles.includes(UserRole.ADMIN);
    });

    this.selectedUsers = nonAdminUsers?.filter((user) => this.selectedUserIds?.includes(user?.id));
  }

  resetForm() {
    this.form = this.fb.group({
      users: this.fb.array([]),
    });
  }

  addNewAddressGroup() {
    const add = this.form.get('users') as FormArray;
    add.push(
      this.fb.group({
        id: [null],
        firstName: [null, Validators.required],
        lastName: [null, Validators.required],
        email: [null, [Validators.required, Validators.email]],
      }),
    );
  }

  removeUser(index: number) {
    const add = this.form.get('users') as FormArray;
    add.removeAt(index);
  }

  public next() {
    this.formWizardService.setStep(this.wizardStep.progressbar);
  }

  public selectForm(refObjectType: string) {
    this.selectedType = refObjectType;
  }

  public setSelectedUsersInStorage(): void {
    this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_SELECTED_USER_IDS, this.selectedUserIds);
  }

  public setRemovedUsersInStorage(): void {
    this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_REMOVED_USER_IDS, this.removedUserIds);
  }

  onSelectUser(users: User[]) {
    this.checkAndRemoveUnselectedUser(users);

    this.selectedUsers = users;
    this.selectedUserIds = users.map((user) => user.id);

    this.setSelectedUsersInStorage();
    this.checkAndRemoveItemFromRemovedUserIds();
  }

  private checkAndRemoveUnselectedUser(users: User[]): void {
    const currentUserIdsSet = new Set(users.map((user) => user.id));
    const findRemovedUserId = this.selectedUserIds.find((id) => !currentUserIdsSet.has(id));
    if (findRemovedUserId) {
      this.removeUsers(findRemovedUserId);
    }
  }

  private checkAndRemoveItemFromRemovedUserIds(): void {
    this.selectedUserIds.forEach((id: number) => {
      if (this.removedUserIds.includes(id)) {
        this.removedUserIds = this.removedUserIds.filter((userId: number) => userId !== id);
      }
    });
  }

  removeUsers(userId: number) {
    if (!this.removedUserIds.includes(userId)) {
      this.removedUserIds.push(userId);
      this.setRemovedUsersInStorage();
    }

    this.selectedUsers = this.selectedUsers.filter((user) => user.id !== userId);
    this.selectedUserIds = this.selectedUserIds.filter((id) => id !== userId);
    this.setSelectedUsersInStorage();
  }
}
