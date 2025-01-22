import { Pipe, PipeTransform } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';
import { getPaymentsAll } from '@app/store/entities/payments';
import { getCashBooksAll } from '@app/store/entities/cashBooks';
import { BankAccount, CashBook, PaymentAccountObj, PaymentAccountType, State } from '@app/shared/models';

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
    const account = accounts?.find((item) => item.id === Number(paymentAccountObj.id));
    return account ? account.aliasName || account.name : null;
  }
}
