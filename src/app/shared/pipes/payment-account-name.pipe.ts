import { Pipe, PipeTransform } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';
import { getCashBooksAll, getPaymentsAll } from '@app/core/entities';
import { BankAccount, CashBook, PaymentAccountObj, PaymentAccountType } from '@app/shared/models';

@Pipe({
  name: 'paymentAccountName',
})
export class PaymentAccountNamePipe implements PipeTransform {
  constructor(private store: Store<State>) {}

  transform(paymentAccountObj: PaymentAccountObj): Observable<string> {
    if (!paymentAccountObj) {
      return null;
    }

    if (paymentAccountObj.type === PaymentAccountType.BANK_ACCOUNT) {
      return this.store.select(getPaymentsAll).pipe(
        distinctUntilChanged((prev, curr) => prev.length === curr.length), // compare with distinctUntilChanged to avoid double calls
        map((accounts) => this.handleAccount(paymentAccountObj, accounts)),
      );
    }
    if (paymentAccountObj.type === PaymentAccountType.CASH_BOOK) {
      return this.store.select(getCashBooksAll).pipe(
        distinctUntilChanged((prev, curr) => prev.length === curr.length), // compare with distinctUntilChanged to avoid double calls
        map((accounts) => this.handleAccount(paymentAccountObj, accounts)),
      );
    }
    return null;
  }

  handleAccount(paymentAccountObj: PaymentAccountObj, accounts: (BankAccount | CashBook)[]): string | null {
    const account = accounts && accounts.find((item) => item.id === paymentAccountObj.id);
    return account ? account.aliasName || account.name : null;
  }
}
