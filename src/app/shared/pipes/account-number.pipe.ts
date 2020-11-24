import {Pipe, PipeTransform} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {getCommonAccounts} from '@app/core/entities';
import {Observable} from 'rxjs';
import {distinctUntilChanged, map} from 'rxjs/operators';


@Pipe({
  name: 'accountNumber',
})

export class AccountNumberPipe implements PipeTransform {

  constructor(
    private store: Store<State>
  ) {
  }

  transform(id: number): Observable<number> {
    if (!id) {
      return null;
    }
    return this.store.select(getCommonAccounts).pipe(
      distinctUntilChanged((prev, curr) => prev.length === curr.length), // compare with distinctUntilChanged to avoid double calls
      map(accounts => {
        const account = accounts && accounts.find(item => item.id === id);
        return account ? account.accountNumber : null;
      })
    );
  }
}
