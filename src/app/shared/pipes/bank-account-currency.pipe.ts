import { Pipe, PipeTransform } from '@angular/core';
import { Observable } from 'rxjs';
import { distinctUntilChanged, map } from 'rxjs/operators';
import { getPaymentsAll } from '@app/store/entities/payments';
import { Store } from '@ngrx/store';
import { State } from '@app/shared/models';

@Pipe({
  name: 'bankAccountCurrency',
})
export class BankAccountCurrencyPipe implements PipeTransform {
  constructor(private store: Store<State>) {}

  transform(id: number): Observable<string> {
    if (!id) {
      return null;
    }
    return this.store.select(getPaymentsAll).pipe(
      distinctUntilChanged((prev, curr) => prev.length === curr.length), // compare with distinctUntilChanged to avoid double calls
      map((bankAccounts) => {
        const bankAccount = bankAccounts.find((account) => account.id === id);
        return bankAccount ? bankAccount.currency : null;
      }),
    );
  }
}
