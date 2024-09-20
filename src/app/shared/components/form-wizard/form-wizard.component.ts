import { StepperSelectionEvent } from '@angular/cdk/stepper';
import { AfterViewInit, ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { BankAccessComponent } from '@app/shared/components/form-wizard/bank-access/bank-access.component';
import { CreateRefObjectComponent } from '@app/shared/components/form-wizard/create-ref-object/create-ref-object.component';
import { CreateUserComponent } from '@app/shared/components/form-wizard/create-user/create-user.component';
import { ProgressbarComponent } from '@app/shared/components/progressbar/progressbar.component';
import { STORED_WIZARD_BANKS_AMOUNT, STORED_WIZARD_OPEN_STATE } from '@app/shared/constants/store.constants';
import { WizardStep, WizardStepperSteps } from '@app/shared/constants/wizard.constants';
import { BankAccount, RefObject, User } from '@app/shared/models';
import { RefObjectsApiService } from '@app/shared/services/api';
import { RefObjectService, UserService } from '@app/shared/services/local';
import { EntityActions } from '@app/store/entities';
import { getPaymentsAll } from '@app/store/entities/payments';
import { UsersActions, UsersState, getRightsIsLoading } from '@app/store/entities/users';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Actions, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { Observable, combineLatest } from 'rxjs';
import { first, take } from 'rxjs/operators';
import { BankAssignComponent } from './bank-assign/bank-assign.component';
import { BankImportComponent } from './bank-import/bank-import.component';
import { FormWizardService } from './form-wizard.service'; // eslint-disable-line

@UntilDestroy()
@Component({
  selector: 'do-form-wizard',
  templateUrl: './form-wizard.component.html',
  styleUrls: ['./form-wizard.component.scss'],
})
export class FormWizardComponent implements OnInit, AfterViewInit {
  @ViewChild('stepper') stepper: ProgressbarComponent;

  @ViewChild('createRefObjectComponent') createRefObjectComponent: CreateRefObjectComponent;

  @ViewChild('bankAssignComponent') bankAssignComponent: BankAssignComponent;

  @ViewChild('bankImportComponent') bankImportComponent: BankImportComponent;

  @ViewChild('createUser') createUser: CreateUserComponent;

  @ViewChild('bankAccessComponent') bankAccessComponent: BankAccessComponent;

  public wizardStep = WizardStep;

  public showActionButtonsOnBankImport = true;

  private paymentAccounts$ = this.store.select(getPaymentsAll);

  public paymentAccounts = [];

  public getRightsIsLoading$: Observable<boolean> = this.store.select(getRightsIsLoading);

  private users: User[] = [];

  get bankImportButtonIsTriggered(): boolean {
    return this.bankImportComponent?.bankImportButtonIsTriggered;
  }

  constructor(
    public formWizardService: FormWizardService, // eslint-disable-line
    private refObjectService: RefObjectService,
    private userService: UserService,
    private store: Store<UsersState>,
    private actions$: Actions,
    private refObjectsApiService: RefObjectsApiService,
    private cdr: ChangeDetectorRef,
  ) {
    this.formWizardService.updateWizardDataInStorage(STORED_WIZARD_OPEN_STATE, true);

    this.actions$
      .pipe(untilDestroyed(this), ofType(UsersActions.BatchUsersRightsUpdateSuccess))
      .subscribe(() => {
        if (this.stepper?.selectedIndex === WizardStepperSteps.bankAccess) {
          this.formWizardService.setStep(this.wizardStep.end);
        } else {
          if (this.createUser) {
            this.createUser.removedUserIds = [];
            this.createUser.resetForm();
          }
          this.stepper?.next();
        }
      });
  }

  ngOnInit(): void {
    this.cdr.detectChanges();
    this.userService.getUserRights();

    this.paymentAccounts$.pipe(untilDestroyed(this)).subscribe((paymentAccounts) => {
      this.paymentAccounts = paymentAccounts;
      if (!this.formWizardService.getBanksSavedAmount()) {
        this.formWizardService.updateWizardDataInStorage(
          STORED_WIZARD_BANKS_AMOUNT,
          this.paymentAccounts.length,
        );
      }
    });
  }

  ngAfterViewInit(): void {
    let skipOnInitialLoad = false;
    combineLatest([this.userService.user$, this.userService.myUser$])
      .pipe(untilDestroyed(this))
      .subscribe(([users, myUser]) => {
        if (
          users?.length &&
          myUser?.id &&
          this.createUser?.originalUsersRights?.length &&
          skipOnInitialLoad
        ) {
          const filteredUserIds = users
            .filter(
              (newUsers) => !this.users.some((user) => user.id === newUsers.id) && newUsers.id !== myUser?.id,
            )
            .map((user) => user.id);

          const filteredUsers = users.filter(
            (user) =>
              !this.users.some((existingUser) => existingUser.id === user.id) && user.id !== myUser?.id,
          );

          this.createUser.selectedUsers = [...this.createUser.selectedUsers, ...filteredUsers];
          this.createUser.selectedUserIds = [...this.createUser.selectedUserIds, ...filteredUserIds];
          this.createUser.setSelectedUsersInStorage();

          this.userService.getUserRightsWithIds(filteredUserIds);
        } else {
          skipOnInitialLoad = true;
        }
        this.users = users;

        this.cdr.detectChanges();
      });
  }

  public closeFormWizard(removeState = true): void {
    this.formWizardService.closeWizardComponent(removeState);
  }

  public onSaveRefObject() {
    this.refObjectsApiService
      .createRefObject(this.createRefObjectComponent.form.value)
      .pipe(untilDestroyed(this))
      .subscribe({
        next: (refObject: RefObject) => {
          this.refObjectService.load();
          this.formWizardService.saveWizardRefObject(refObject);
          const timeoutRef = setTimeout(() => {
            this.userService.getUserRights();
            clearTimeout(timeoutRef);
          }, 1000);
          this.stepper?.next();
        },
      });
  }

  public onChangeProgress($event: StepperSelectionEvent) {
    this.formWizardService.setProgress($event.selectedIndex);
  }

  public createUsersRights() {
    if (this.createUser?.form?.value?.users?.length) {
      this.userService.updateBatch(this.createUser?.form?.value?.users || []);

      this.actions$
        .pipe(untilDestroyed(this), ofType(UsersActions.FetchUsersRightsWithIdsSuccess), take(1))
        .subscribe(() => {
          this.giveAllPermissionsToRefObject();
        });
    } else if (this.createUser?.selectedUserIds?.length || this.createUser?.removedUserIds?.length) {
      this.listenCreatedUsers();
      if (this.createUser) {
        this.userService.getUserRightsWithIds(
          this.getUniqueItemsForSelectedUsersIds([
            ...this.createUser.selectedUserIds,
            ...this.createUser.removedUserIds,
          ]),
        );
      }

      this.actions$
        .pipe(
          untilDestroyed(this),
          ofType(UsersActions.BatchUsersRightsLoadSuccess, UsersActions.FetchUsersRightsWithIdsSuccess),
          take(1),
        )
        .subscribe(() => {
          this.giveAllPermissionsToRefObject();
        });
    } else {
      this.stepper.next();
    }
  }

  public giveAllPermissionsToRefObject() {
    this.store.dispatch(
      UsersActions.BatchUsersRightsUpdate({
        rightsForUsers: this.userService.userRightsRefObject(
          this.createUser?.originalUsersRights,
          this.createUser?.selectedUserIds,
          this.formWizardService.getRefObjectId(),
          this.createUser?.removedUserIds,
        ),
      }),
    );
  }

  private getUniqueItemsForSelectedUsers(selectedUsers: User[]): User[] {
    const uniqueUserIds = new Set<number>();
    return selectedUsers.filter((user) => {
      if (!uniqueUserIds.has(user.id)) {
        uniqueUserIds.add(user.id);
        return true;
      }
      return false;
    });
  }

  private getUniqueItemsForSelectedUsersIds(selectedUserIds: number[]): number[] {
    return Array.from(new Set(selectedUserIds));
  }

  public listenCreatedUsers() {
    this.actions$
      .pipe(untilDestroyed(this), ofType(UsersActions.UpsertBatchUserSuccess), first())
      .subscribe((data) => {
        this.createUser.selectedUsers = this.getUniqueItemsForSelectedUsers([
          ...this.createUser.selectedUsers,
          ...data.users,
        ]);
        this.createUser.selectedUserIds = this.getUniqueItemsForSelectedUsersIds([
          ...this.createUser.selectedUserIds,
          ...data.users.map((user) => user.id),
        ]);
        this.createUser.setSelectedUsersInStorage();

        this.actions$
          .pipe(untilDestroyed(this), ofType(UsersActions.BatchUsersRightsLoadSuccess))
          .subscribe(() => {
            this.giveAllPermissionsToRefObject();
          });
        this.createUser.resetForm();
      });
  }

  public formatPaymentsData(): void {
    const getWizardRefObjetId = this.formWizardService.getRefObjectId();
    const payments: BankAccount[] = this.bankAssignComponent.getSelectedAccounts.map((account) => {
      return {
        aliasName: account.aliasName,
        refObjectId: getWizardRefObjetId,
        customOverdraftLimit: account.customOverdraftLimit
          ? +account.customOverdraftLimit.toFixed(2)
          : account.customOverdraftLimit,
        id: account.id,
      };
    });
    this.bankAssignComponent.saveBankAccounts = true;
    this.store.dispatch(EntityActions.PaymentsActions.BatchPaymentsUpdate({ payments }));
  }

  public onBankImportDone(value: boolean): void {
    if (value && this.stepper?.selectedIndex === WizardStepperSteps.importBanks) {
      this.stepper?.next();
    }
  }

  private mergeObjects(obj, obj2): Record<string | number, BankAccount[]> {
    const result: Record<string | number, BankAccount[]> = { ...obj };

    Object.keys(obj2).forEach((key) => {
      if (result[key]) {
        result[key] = [...result[key], ...obj2[key]];
      } else {
        result[key] = obj2[key];
      }
    });

    return result;
  }

  onBankAccessForUser() {
    const selectedUsers = Object.keys(this.bankAccessComponent.usersAndBanks).map((userId) => Number(userId));

    const previousPermissions = Object.keys(this.bankAccessComponent.savePreviousUsersAndBanks).map(
      (userId) => Number(userId),
    );

    const rightsForUsers = this.userService.userRightsBank(
      this.createUser?.originalUsersRights,
      [...selectedUsers, ...previousPermissions],
      this.mergeObjects(
        this.bankAccessComponent.usersAndBanks,
        this.bankAccessComponent.savePreviousUsersAndBanks,
      ),
    );
    this.store.dispatch(UsersActions.BatchUsersRightsUpdate({ rightsForUsers }));
  }
}
