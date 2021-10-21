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
import {
  Account,
  TaxAccountPositionsDescriptor,
  TaxAccountGroup,
  NodeTypeIds,
  TaxAccountGroupType,
} from '@app/core/models';
import {
  REF_OBJ_TO_ACCOUNT_GROUP_MAP,
  REF_OBJ_TO_ACCOUNT_GROUP_CAPTION_MAP,
  STANDARD_TAX_ACCOUNT_NUMBERS,
  REVERSE_CHARGE_TAX_ACCOUNT_NUMBERS,
  STANDARD_TAX_ACCOUNT_GROUPS,
  REVERSE_CHARGE_TAX_ACCOUNT_GROUPS,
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
    this.isLoadingBookingAccounts$ = this.store.select(getRefObjectsAccountsLoading);

    const commonAccountsSubscription = this.store.select(getCommonAccounts).subscribe((accounts) => {
      this.commonAccounts = accounts;
      if (accounts?.length) {
        this.mergeAccountsToDictionary(accounts);
        setTimeout(() => {
          commonAccountsSubscription.unsubscribe();
        });
      }
    });
    const taxAccountsSubscription = this.store
      .select(getTaxAccounts)
      .pipe(filter((x) => x !== null))
      .subscribe((accounts) => {
        this.taxAccounts = accounts;
        this.mergeAccountsToDictionary(accounts);
        if (accounts?.length) {
          setTimeout(() => {
            taxAccountsSubscription.unsubscribe();
          });
        }
      });
  }

  async getTaxAccounts(): Promise<Account[]> {
    return this.taxAccounts || this.store.select(getTaxAccounts).toPromise();
  }

  isIdBelongToTaxAccount(accountId: number): boolean {
    return this.taxAccounts.some((account) => account.id === accountId);
  }

  getTaxAccountById(accountId: number): Account {
    return this.taxAccounts.find((account) => account.id === accountId);
  }

  getTaxAccountNumberById(accountId: number): number {
    const account = this.getTaxAccountById(accountId);
    return account ? account.accountNumber : null;
  }

  getTaxAccountIdByNumber(accountNumber: number): number {
    return this.taxAccounts.find((account) => account.accountNumber === accountNumber)?.id;
  }

  getTaxAccountGroupsByType(refObjectType: NodeTypeIds, groupType: string): TaxAccountGroup[] {
    if (groupType === TaxAccountGroupType.STANDARD) {
      return STANDARD_TAX_ACCOUNT_GROUPS;
    }
    if (groupType === TaxAccountGroupType.REVERSE_CHARGE) {
      return this.getReverseChargeTaxes(refObjectType);
    }
    if (groupType === TaxAccountGroupType.ALL) {
      return [...STANDARD_TAX_ACCOUNT_GROUPS, ...this.getReverseChargeTaxes(refObjectType)];
    }
    return STANDARD_TAX_ACCOUNT_GROUPS;
  }

  getReverseChargeTaxes(refObjectType: NodeTypeIds): TaxAccountGroup[] {
    return [
      ...REVERSE_CHARGE_TAX_ACCOUNT_GROUPS.map((taxAccountGroup) => {
        return { ...taxAccountGroup, id: `${refObjectType}@${taxAccountGroup.id}` };
      }),
    ];
  }

  getTaxAccountGroupById(groupId: string | number): TaxAccountGroup {
    if (!groupId) {
      return null;
    }
    if (typeof groupId === 'number') {
      return STANDARD_TAX_ACCOUNT_GROUPS.find((grp) => grp.id === groupId);
    }

    const [refObjectType, accountGroupType] = groupId.split('@');
    const taxAccountGroup = REVERSE_CHARGE_TAX_ACCOUNT_GROUPS.find(
      (taxGroup) => taxGroup.type === accountGroupType,
    );
    return taxAccountGroup ? { ...taxAccountGroup, id: `${refObjectType}@${taxAccountGroup.id}` } : null;
  }

  getTaxAccountPositionsByGroupId(groupId: string | number): TaxAccountPositionsDescriptor {
    if (!groupId) return null;

    if (typeof groupId === 'number') {
      return { debitAccountNumber: this.getTaxAccountIdByNumber(groupId) };
    }

    const rcTaxAccount = REVERSE_CHARGE_TAX_ACCOUNT_NUMBERS[groupId];
    if (!rcTaxAccount) return null;

    return {
      debitAccountNumber: this.getTaxAccountIdByNumber(rcTaxAccount.debitAccountNumber),
      creditAccountNumber: this.getTaxAccountIdByNumber(rcTaxAccount.creditAccountNumber),
    };
  }

  isIdOfReverseChargeTaxAccountGroup(groupId: string | number): boolean {
    if (!groupId) {
      return false;
    }
    if (typeof groupId === 'number') {
      return false;
    }
    return groupId.includes('@');
  }

  getTaxAccountGroupIdByPositionAccountIds(debitAccountId: number, creditAccountId: number): string | number {
    if (!this.isIdBelongToTaxAccount(debitAccountId) && !this.isIdBelongToTaxAccount(creditAccountId)) {
      return null;
    }
    const debitAccountNumber = this.getTaxAccountNumberById(debitAccountId);
    const creditAccountNumber = this.getTaxAccountNumberById(creditAccountId);

    if (STANDARD_TAX_ACCOUNT_NUMBERS.includes(debitAccountNumber)) {
      return debitAccountNumber;
    }
    if (STANDARD_TAX_ACCOUNT_NUMBERS.includes(creditAccountNumber)) {
      return creditAccountNumber;
    }
    let id: string | number = null;
    Object.keys(REVERSE_CHARGE_TAX_ACCOUNT_NUMBERS).forEach((key) => {
      const current = REVERSE_CHARGE_TAX_ACCOUNT_NUMBERS[key];
      if (
        (current.creditAccountNumber === creditAccountNumber &&
          current.debitAccountNumber === debitAccountNumber) ||
        // also supporting case when debit and credit positions are swapped
        (current.debitAccountNumber === creditAccountNumber &&
          current.creditAccountNumber === debitAccountNumber)
      ) {
        id = key;
      }
    });

    return id;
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
    return this.getAccountById(id).pipe(map((account) => account.accountNumber));
  }

  getAccountNameById(id: number): Observable<string> {
    return this.getAccountById(id).pipe(map((account) => account.name));
  }

  getAccountNameString(id: number): string {
    return this.accountsDict[id] ? this.accountsDict[id].name : '';
  }

  getAllAccountsNameById(refId: number, id: number): Observable<string> {
    return this.getBookingAccounts(refId).pipe(map(() => this.getAccountNameString(id)));
  }

  private mergeAccountsToDictionary(accounts: Account[] = []) {
    accounts.forEach((account) => {
      this.accountsDict[account.id] = account;
    });
    this.accountsDict$.next(this.accountsDict);
  }

  groupAccounts(
    refObjectType: string,
    accounts: Account[],
  ): { category: string; accounts: Account[]; $collapsed: boolean }[] {
    const targetAccountGroup = REF_OBJ_TO_ACCOUNT_GROUP_MAP[refObjectType];
    const targetAccountGroupCaption = REF_OBJ_TO_ACCOUNT_GROUP_CAPTION_MAP[refObjectType];
    const filteredAndSortedAccounts = accounts
      .filter((account) => targetAccountGroupCaption && account[targetAccountGroupCaption])
      .sort((a, b) => a[targetAccountGroup] - b[targetAccountGroup]);

    // object with category name as keys
    const groups = filteredAndSortedAccounts.reduce((result, curr) => {
      // eslint-disable-next-line no-param-reassign
      (result[curr[targetAccountGroupCaption]] = result[curr[targetAccountGroupCaption]] || []).push(curr);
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
