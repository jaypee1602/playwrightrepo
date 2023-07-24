import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import { WizardStep } from '@app/shared/constants/wizard.constants';
import { getUsersRights } from '@app/store/entities';
import { UsersState } from '@app/store/entities/users';
import { NodeTypeIds, User, UserRights } from '@app/shared/models';
import { Actions } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import cloneDeep from 'lodash/cloneDeep';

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

  constructor(
    public formWizardService: FormWizardService,
    private store: Store<UsersState>,
    private actions$: Actions,
    private fb: FormBuilder,
  ) {
    this.form = fb.group({
      users: fb.array([]),
    });
  }

  ngOnInit() {
    this.store.select(getUsersRights).subscribe((usersRights: UserRights[]) => {
      if (usersRights && usersRights.length) {
        this.originalUsersRights = usersRights.map((right) => cloneDeep(right));
      }
    });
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

  showRemove() {
    return true || this.form.get('users').value.length > 1;
  }

  onSelectUser(users: User[]) {
    this.selectedUsers = users;
    this.selectedUserIds = users.map((user) => user.id);
  }

  removeUsers(userId: number) {
    this.selectedUsers = this.selectedUsers.filter((user) => user.id !== userId);
    this.selectedUserIds = this.selectedUserIds.filter((id) => id !== userId);
  }
}
