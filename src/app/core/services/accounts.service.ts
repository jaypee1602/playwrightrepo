import { filter, map } from 'rxjs/operators';
import { Dictionary } from '@ngrx/entity';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {
  getBookingAccounts,
  getRefObjectsAccountsLoading,
  getCommonAccounts,
  getCommonAccountsLoading,
  getTaxAccounts,
} from '@app/core/entities';
import { Account } from '@app/core/models';
import {
  REF_OBJ_TO_ACCOUNT_GROUP_MAP,
  REF_OBJ_TO_ACCOUNT_GROUP_CAPTION_MAP,
} from '@app/constants';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  isLoading$: Observable<boolean> = null;

  isLoadingCommonAccounts$: Observable<boolean> = null;

  isLoadingBookingAccounts$: Observable<boolean> = null;

  accountsDict: Dictionary<Account> = {};

  accountsDict$: BehaviorSubject<Dictionary<Account>> = new BehaviorSubject({});

  bookingAccounts: Dictionary<BehaviorSubject<Account[]>> = {};

  commonAccounts: Account[] = [];

  taxAccounts: Account[] = null;

  constructor(private store: Store<State>) {
    this.isLoadingCommonAccounts$ = this.store.select(getCommonAccountsLoading);
    this.isLoadingBookingAccounts$ = this.store.select(
      getRefObjectsAccountsLoading,
    );

    const commonAccountsSubscription = this.store
      .select(getCommonAccounts)
      .subscribe((accounts) => {
        this.commonAccounts = accounts;
        if (accounts && accounts.length) {
          this.mergeAccountsToDictionary(accounts);
          setTimeout(() => {
            commonAccountsSubscription.unsubscribe();
          });
        }
      });
    const taxAccountsSubscription = this.store
      .select(getTaxAccounts)
      .subscribe((accounts) => {
        this.taxAccounts = accounts;
        this.mergeAccountsToDictionary(accounts);
        if (accounts && accounts.length) {
          setTimeout(() => {
            taxAccountsSubscription.unsubscribe();
          });
        }
      });
  }

  async getTaxAccounts(): Promise<Account[]> {
    return this.taxAccounts || this.store.select(getCommonAccounts).toPromise();
  }

  getBookingAccounts(id: number): Observable<Account[]> {
    if (!this.bookingAccounts[id]) {
      const subject: BehaviorSubject<Account[]> = new BehaviorSubject(null);
      this.store
        .select(getBookingAccounts, { id })
        .pipe(filter((x) => !!x))
        .subscribe((accounts) => {
          subject.next(accounts);
          this.mergeAccountsToDictionary(accounts);
        });
      this.bookingAccounts[id] = subject;
    }
    return this.bookingAccounts[id];
  }

  getAccountById(id: number): Observable<Account> {
    return this.accountsDict$.pipe(
      map((dict) => dict[id]),
      filter((x) => !!x),
    );
  }

  getAccountNumberById(id: number): Observable<number> {
    return this.getAccountById(id).pipe(
      map((account) => account.accountNumber),
    );
  }

  getAccountNameById(id: number): Observable<string> {
    return this.getAccountById(id).pipe(map((account) => account.name));
  }

  getAccountNameString(id: number): string {
    return this.accountsDict[id] ? this.accountsDict[id].name : '';
  }

  private mergeAccountsToDictionary(accounts: Account[] = []) {
    accounts.forEach((account) => {
      this.accountsDict[account.id] = account;
    });
    this.accountsDict$.next(this.accountsDict);
  }

  groupAccounts(refObjectType: string, accounts: Account[]) {
    const targetAccountGroup = REF_OBJ_TO_ACCOUNT_GROUP_MAP[refObjectType];
    const targetAccountGroupCaption =
      REF_OBJ_TO_ACCOUNT_GROUP_CAPTION_MAP[refObjectType];
    const filteredAndSortedAccounts = accounts
      .filter((account) => targetAccountGroup && account[targetAccountGroup])
      .sort((a, b) => a[targetAccountGroup] - b[targetAccountGroup]);

    // object with category name as keys
    const groups = filteredAndSortedAccounts.reduce((result, curr) => {
      // eslint-disable-next-line no-param-reassign
      (result[curr[targetAccountGroupCaption]] =
        result[curr[targetAccountGroupCaption]] || []).push(curr);
      return result;
    }, {});

    // add array format
    return Object.keys(groups).map((category) => ({
      category,
      accounts: groups[category],
      $collapsed: true,
    }));
  }
}
