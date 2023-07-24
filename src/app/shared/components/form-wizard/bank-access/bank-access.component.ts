import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormWizardService } from '@app/shared/components/form-wizard/form-wizard.service';
import { getPaymentsAll } from '@app/store/entities';
import { BankAccount } from '@app/shared/models';
import { UserService } from '@app/shared/services/local';
import { State } from '@app/store';
import { UntilDestroy } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';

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
export class BankAccessComponent {
  public userBankAccounts: UserBankAccount[] = [];

  public listedData: BankAccount[][] = [];

  public form: FormGroup;

  public paymentAccounts$ = this.store.select(getPaymentsAll);

  constructor(
    public formWizardService: FormWizardService,
    public userService: UserService,
    private store: Store<State>,
  ) {}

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
