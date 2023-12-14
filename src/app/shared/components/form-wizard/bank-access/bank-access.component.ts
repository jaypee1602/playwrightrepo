import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import { getPaymentsAll } from '@app/store/entities/payments';
import { BankAccount, State, User, UserRights, UserRole } from '@app/shared/models';
import { UserService } from '@app/shared/services/local';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import { getUsersRights } from '@app/store/entities/users';
import { combineLatest } from 'rxjs';

interface UserBankAccount {
  userId: number;
  accountIds: number[];
}
@UntilDestroy()
@Component({
  selector: 'do-bank-access',
  templateUrl: './bank-access.component.html',
  styleUrls: ['./bank-access.component.scss'],
})
export class BankAccessComponent implements OnInit {
  public userBankAccounts: UserBankAccount[] = [];

  public listedData: BankAccount[][] = [];

  public form: FormGroup;

  public paymentAccounts$ = this.store.select(getPaymentsAll);

  private paymentAccounts: BankAccount[] = [];

  public filteredPaymentAccounts: BankAccount[] = [];

  public filteredUsersList: User[] = [];

  public usersAndBanks: Record<string, BankAccount[]> = {};

  public savePreviousUsersAndBanks: Record<string, BankAccount[]> = {};

  constructor(
    public formWizardService: FormWizardService,
    public userService: UserService,
    private store: Store<State>,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.cdr.detectChanges();

    combineLatest([this.store.select(getUsersRights), this.userService.user$, this.paymentAccounts$])
      .pipe(untilDestroyed(this))
      .subscribe(([usersRights, users, paymentAccounts]) => {
        this.filteredUsersList = this.getFilteredUsersList(users, usersRights);

        this.paymentAccounts = paymentAccounts;
        this.filteredPaymentAccounts = paymentAccounts.filter(
          (paymentAccount) => paymentAccount.refObjectId === this.formWizardService.getRefObjectId(),
        );
        if (usersRights?.length && users?.length && paymentAccounts?.length) {
          this.fillListedData(usersRights, this.filteredUsersList);
        }
      });
  }

  private fillListedData(rights, filteredUsers): void {
    filteredUsers.forEach((user, index) => {
      this.listedData[index] = [];
      const findUserRights = rights.find((right) => right.userId === user.id);

      if (findUserRights?.paymentAccountRights?.length) {
        findUserRights?.paymentAccountRights.forEach((paymentRight) => {
          const filteredAccountsElement = this.filteredPaymentAccounts.find(
            (paymentAccount) => paymentRight.paymentAccountId === paymentAccount.id,
          );
          if (filteredAccountsElement) {
            this.listedData[index] = [...this.listedData[index], filteredAccountsElement];
            if (!this.usersAndBanks[user.id]) {
              this.usersAndBanks[user.id] = [];
            }
            this.usersAndBanks[user.id].push(filteredAccountsElement);
          } else {
            const generalAccountsElement = this.paymentAccounts.find(
              (paymentAccount) => paymentRight.paymentAccountId === paymentAccount.id,
            );
            if (generalAccountsElement) {
              if (!this.savePreviousUsersAndBanks[user.id]) {
                this.savePreviousUsersAndBanks[user.id] = [];
              }
              this.savePreviousUsersAndBanks[user.id].push(generalAccountsElement);
            }
          }
        });
      }
    });
  }

  private getFilteredUsersList(users: User[] = [], userRights: UserRights[] = []): User[] {
    const refObjectId = this.formWizardService.getRefObjectId();

    return users.filter((user) => {
      const getUserRights = userRights.find((right) => right.userId === user.id);

      return (
        !getUserRights?.roles.includes(UserRole.ADMIN) &&
        getUserRights?.refObjectRights.some((right) => right.refObjectId === refObjectId)
      );
    });
  }

  public removeSelectedValue(i: number, index: number) {
    this.listedData[i].splice(index, 1);
    this.listedData[i] = [...this.listedData[i]];
  }

  public removePaymentAccount(userId: number, accountId: number): void {
    this.usersAndBanks[userId] = this.usersAndBanks[userId]?.filter(
      (bankAccount) => bankAccount.id !== accountId,
    );

    this.checkAndRemoveBankAccount(userId);
  }

  public setPaymentAccountsToUser(bankAccounts: BankAccount[], userId: number): void {
    this.usersAndBanks[userId] = bankAccounts;

    this.checkAndRemoveBankAccount(userId);
  }

  private checkAndRemoveBankAccount(userId: number): void {
    if (!this.usersAndBanks[userId]?.length) {
      delete this.usersAndBanks[userId];
    }
  }
}
