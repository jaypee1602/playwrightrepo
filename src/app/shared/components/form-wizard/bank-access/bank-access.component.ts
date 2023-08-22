import { Component, OnInit } from '@angular/core';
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

  public filteredUsersList: User[] = [];

  constructor(
    public formWizardService: FormWizardService,
    public userService: UserService,
    private store: Store<State>,
  ) {}

  ngOnInit(): void {
    combineLatest([this.store.select(getUsersRights), this.userService.user$])
      .pipe(untilDestroyed(this))
      .subscribe(([usersRights, users]) => {
        this.filteredUsersList = this.getFilteredUsersList(users, usersRights);
      });
  }

  private getFilteredUsersList(users: User[] = [], userRights: UserRights[] = []): User[] {
    return users.filter((user) => {
      const getUserRights = userRights.find((right) => right.userId === user.id);
      return !getUserRights?.roles.includes(UserRole.ADMIN);
    });
  }

  public removeSelectedValue(i: number, index: number) {
    this.listedData[i].splice(index, 1);
    this.listedData[i] = [...this.listedData[i]];
  }

  onSelectPaymentAccount(bankAccount: BankAccount, id: number, i: number) {
    if (bankAccount) {
      const existingItem = this.userBankAccounts.find((item) => item.userId === id);
      const newData = { userId: id, accountIds: [bankAccount.id] };
      if (existingItem) {
        existingItem.accountIds.push(bankAccount.id);
      } else {
        this.userBankAccounts.push(newData);
      }
    }
  }
}
