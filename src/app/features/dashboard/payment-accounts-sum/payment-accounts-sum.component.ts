import { RefObjectService } from '@app/shared/services/local';
import { Component } from '@angular/core';
import { combineLatest } from 'rxjs';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { getPaymentsAll } from '@app/core/entities';
import { BankAccount } from '@app/shared/models';
import { routesList } from '@app/shared/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

interface PaymentAccountsSum {
  refObjectName: string;
  paymentAccounts: BankAccount[];
}

@UntilDestroy()
@Component({
  selector: 'do-payment-accounts-sum',
  templateUrl: './payment-accounts-sum.component.html',
  styleUrls: ['./payment-accounts-sum.component.scss'],
})
export class PaymentAccountsSumComponent {
  paymentAccountsSumArray: PaymentAccountsSum[];

  routesList = routesList;

  constructor(private store: Store<State>, private refObjectService: RefObjectService) {
    combineLatest([this.refObjectService.refObjects$, this.store.select(getPaymentsAll)])
      .pipe(untilDestroyed(this))
      .subscribe(([refList, payments]) => {
        this.paymentAccountsSumArray = [];
        refList.forEach((refObject) => {
          const refObjName =
            refObject.name || `${refObject.firstName}${refObject.lastName ? ` ${refObject.lastName}` : ''}`;
          const accounts = payments.filter((paymentAccount) => paymentAccount.refObjectId === refObject.id);
          if (accounts?.length) {
            this.paymentAccountsSumArray.push({
              refObjectName: refObjName,
              paymentAccounts: accounts,
            });
          }
        });
      });
  }
}
