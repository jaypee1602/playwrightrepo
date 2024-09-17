import { Component } from '@angular/core';
import { combineLatest, map } from 'rxjs';
import { routesList } from '@app/shared/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getPaymentsAll } from '@app/store/entities/payments';
import { Store } from '@ngrx/store';
import { State, BankAccount, BankAccountType } from '@app/shared/models';
import { ActivatedRoute } from '@angular/router';

interface BankAccountPagination extends BankAccount {
  display: boolean;
}

@UntilDestroy()
@Component({
  selector: 'do-bank-account-widget',
  templateUrl: './bank-account-widget.component.html',
  styleUrls: ['./bank-account-widget.component.scss'],
})
export class BankAccountWidgetComponent {
  routesList = routesList;

  bankData: BankAccountPagination[] = [];

  totalBalance: number;

  protected readonly BankAccountType = BankAccountType;

  constructor(
    private store: Store<State>,
    private route: ActivatedRoute,
  ) {
    combineLatest([this.route.params.pipe(map((params) => params?.id)), this.store.select(getPaymentsAll)])
      .pipe(untilDestroyed(this))
      .subscribe(([refId, payments]) => {
        this.bankData = [];
        const banks = payments.filter((paymentAccount) => paymentAccount.refObjectId === Number(refId));
        banks.forEach((item, index) => {
          this.bankData.push({ ...item, ...{ display: index < 2 } });
        });
        this.totalBalance = this.bankData.reduce((accumulator, object) => {
          return accumulator + object.balance;
        }, 0);
      });
  }

  public nextPage() {
    const displayedBanks = this.bankData.filter((item) => item.display);
    const lastDisplayedIndex = this.bankData.indexOf(displayedBanks[displayedBanks.length - 1]);
    this.bankData = this.bankData.map((item) => ({
      ...item,
      display: false,
    }));
    for (let i = 1; i <= 2; i += 1) {
      const nextIndex = lastDisplayedIndex + i;
      if (this.bankData[nextIndex]) {
        this.bankData[nextIndex].display = true;
      }
    }
  }

  public previousPage() {
    const displayedBanks = this.bankData.filter((item) => item.display);
    const firstDisplayedIndex = this.bankData.indexOf(displayedBanks[0]);
    this.bankData = this.bankData.map((item) => ({
      ...item,
      display: false,
    }));
    for (let i = 1; i <= 2; i += 1) {
      const nextIndex = firstDisplayedIndex - i;
      if (this.bankData[nextIndex]) {
        this.bankData[nextIndex].display = true;
      }
    }
  }
}
