import { filter, map } from 'rxjs/operators';
import { Dictionary } from '@ngrx/entity';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

import { Store } from '@ngrx/store';
import {
  getBookingAccounts,
  getRefObjectsAccountsLoading,
  getCommonAccounts,
  getCommonAccountsLoading,
  getTaxAccounts,
} from '@app/store/entities/refObjects';
import {
  Account,
  TaxAccountPositionsDescriptor,
  TaxAccountGroup,
  TaxAccountGroupType,
  Categories,
  TaxAccountConditionKey,
  NodeTypeIds,
  TaxAccountType,
  TaxTypes,
  State,
  AccountsObject,
  AccountsGroup,
} from '@app/shared/models';
import {
  REF_OBJ_TO_ACCOUNT_GROUP_MAP,
  REF_OBJ_TO_ACCOUNT_GROUP_CAPTION_MAP,
  STANDARD_TAX_ACCOUNT_NUMBERS,
  REVERSE_CHARGE_TAX_ACCOUNT_GROUPS_NUMBERS_MAP,
  INCOMING_TAX_ACCOUNT_GROUPS,
  REVERSE_CHARGE_TAX_ACCOUNT_GROUPS,
  REVERSE_CHARGE_TAX_ACCOUNT_TYPES,
  STANDARD_TAX_ACCOUNT_GROUPS_NUMBERS_MAP,
  IG_TAX_ACCOUNT_TYPES,
  OUTGOING_TAX_ACCOUNT_GROUPS,
  TAX_TYPES,
} from '@app/shared/constants';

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
    return this.taxAccounts.some((account) => account.id === accountId.toString());
  }

  getTaxAccountById(accountId: number): Account {
    return this.taxAccounts.find((account) => account.id === accountId.toString());
  }

  getTaxAccountNumberById(accountId: number): number {
    const account = this.getTaxAccountById(accountId);
    return account ? account.accountNumber : null;
  }

  getTaxAccountIdByNumber(accountNumber: number): number {
    const account = this.taxAccounts.find((acc) => acc.accountNumber === accountNumber);
    return account ? Number(account.id) : null;
  }

  getTaxAccountGroupsByType(groupType: string): TaxAccountGroup[] {
    if (groupType === TaxAccountGroupType.INCOMING) {
      return [...INCOMING_TAX_ACCOUNT_GROUPS];
    }
    if (groupType === TaxAccountGroupType.OUTGOING) {
      return OUTGOING_TAX_ACCOUNT_GROUPS;
    }
    if (groupType === TaxAccountGroupType.ALL) {
      return [...INCOMING_TAX_ACCOUNT_GROUPS, ...REVERSE_CHARGE_TAX_ACCOUNT_GROUPS];
    }
    return OUTGOING_TAX_ACCOUNT_GROUPS;
  }

  getTaxAccountPositionsByGroupId(
    taxAccountType: TaxAccountType,
    isQuota?: boolean,
    category?: string,
    refObjectType?: NodeTypeIds,
  ): TaxAccountPositionsDescriptor {
    if (!taxAccountType) return null;

    const conditionKey: TaxAccountConditionKey = {
      isIncomingInvoice: this.isIncomingInvoiceOrCostContract(category),
      isQuota: !this.isIncomingInvoiceOrCostContract(category) ? false : isQuota,
      refObjectType,
      taxAccountType,
    };

    if (REVERSE_CHARGE_TAX_ACCOUNT_TYPES.includes(taxAccountType)) {
      const rcTaxAccount = REVERSE_CHARGE_TAX_ACCOUNT_GROUPS_NUMBERS_MAP.get(JSON.stringify(conditionKey));

      if (!rcTaxAccount) return null;
      return {
        debitAccountNumber: this.getTaxAccountIdByNumber(rcTaxAccount.debitAccountNumber),
        creditAccountNumber: this.getTaxAccountIdByNumber(rcTaxAccount.creditAccountNumber),
      };
    }
    const standardTaxAccountNumber = STANDARD_TAX_ACCOUNT_GROUPS_NUMBERS_MAP.get(
      JSON.stringify(conditionKey),
    );

    return { debitAccountNumber: this.getTaxAccountIdByNumber(standardTaxAccountNumber) };
  }

  getTaxTypeById(taxId: string | number): TaxTypes {
    if (!taxId) return null;

    const tax = TAX_TYPES.find((item) => item.id === taxId);
    return tax || null;
  }

  getTaxAccountGroupById(groupId: string | number): TaxAccountGroup {
    if (!groupId) return null;

    const groups = [
      ...INCOMING_TAX_ACCOUNT_GROUPS,
      ...OUTGOING_TAX_ACCOUNT_GROUPS,
      ...REVERSE_CHARGE_TAX_ACCOUNT_GROUPS,
    ];
    const group = groups.find((item) => item.id === groupId);
    return group || null;
  }

  isIdOfReverseChargeTaxAccountGroup(groupId: string | number): boolean {
    if (!groupId || typeof groupId === 'number') {
      return false;
    }
    return REVERSE_CHARGE_TAX_ACCOUNT_TYPES.includes(groupId);
  }

  isIdOfIGTaxAccountGroup(groupId: string | number): boolean {
    if (!groupId || typeof groupId === 'number') {
      return false;
    }
    return IG_TAX_ACCOUNT_TYPES.includes(groupId);
  }

  getTaxAccountGroupIdByPositionAccountIds(debitAccountId: number, creditAccountId: number): string | number {
    if (!this.isIdBelongToTaxAccount(debitAccountId) && !this.isIdBelongToTaxAccount(creditAccountId)) {
      return null;
    }
    const debitAccountNumber = this.getTaxAccountNumberById(debitAccountId);
    const creditAccountNumber = this.getTaxAccountNumberById(creditAccountId);

    let conditionKey: string = null;
    if (
      STANDARD_TAX_ACCOUNT_NUMBERS.includes(creditAccountNumber) ||
      STANDARD_TAX_ACCOUNT_NUMBERS.includes(debitAccountNumber)
    ) {
      const accountNumber = creditAccountNumber || debitAccountNumber;
      STANDARD_TAX_ACCOUNT_GROUPS_NUMBERS_MAP.forEach((value, key) => {
        if (value === accountNumber) {
          conditionKey = key;
        }
      });
      return JSON.parse(conditionKey)?.taxAccountType;
    }
    REVERSE_CHARGE_TAX_ACCOUNT_GROUPS_NUMBERS_MAP.forEach((value, key) => {
      if (
        (value.creditAccountNumber === creditAccountNumber &&
          value.debitAccountNumber === debitAccountNumber) ||
        // also supporting case when debit and credit positions are swapped
        (value.debitAccountNumber === creditAccountNumber && value.creditAccountNumber === debitAccountNumber)
      ) {
        conditionKey = key;
      }
    });
    return JSON.parse(conditionKey)?.taxAccountType;
  }

  getBookingAccounts(id: number): Observable<Account[]> {
    if (!this.bookingAccounts[id]) {
      const subject: BehaviorSubject<Account[]> = new BehaviorSubject(null);
      this.store
        .select(getBookingAccounts({ id }))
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

  isIncomingInvoiceOrCostContract(category: string): boolean {
    if (!category) {
      return true;
    }
    return category === Categories.INCOMING_INVOICE || category === Categories.COST_CONTRACT;
  }

  private mergeAccountsToDictionary(accounts: Account[] = []) {
    accounts.forEach((account) => {
      this.accountsDict[account.id] = account;
    });
    this.accountsDict$.next(this.accountsDict);
  }

  groupAccounts(refObjectType: string, accounts: Account[]): AccountsGroup[] {
    const targetAccountGroup = REF_OBJ_TO_ACCOUNT_GROUP_MAP[refObjectType];
    const targetAccountGroupCaption = REF_OBJ_TO_ACCOUNT_GROUP_CAPTION_MAP[refObjectType];

    const filteredAndSortedAccounts: Account[] = accounts
      .filter(
        (account: Account) =>
          account[targetAccountGroup] !== undefined && account[targetAccountGroup] !== null,
      )
      .sort((a: Account, b: Account) => a[targetAccountGroup] - b[targetAccountGroup]);

    const groups = filteredAndSortedAccounts.reduce((result: AccountsObject, curr: Account) => {
      const accountGroupID = curr[targetAccountGroup];
      const groupCaption = targetAccountGroupCaption[accountGroupID];

      return {
        ...result,
        [groupCaption]: [...(result[groupCaption] || []), curr],
      };
    }, {} as AccountsObject);

    return Object.keys(groups).map((category: string) => ({
      category,
      accounts: groups[category],
      $collapsed: true,
    }));
  }
}
